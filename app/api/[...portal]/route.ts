import { env } from "cloudflare:workers";
import { and, desc, eq, gt, lt, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { messages, rateLimits, releases } from "@/db/schema";
import { avatars, limits } from "@/lib/guestbook";
import { isOwner } from "@/lib/portal-server";
import { projects } from "@/lib/projects";

export const dynamic = "force-dynamic";

const privateHeaders = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const pageSize = 12;
type RouteContext = { params: Promise<{ portal: string[] }> };
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function json(value: unknown, status = 200) {
  return Response.json(value, { status, headers: privateHeaders });
}

function failure(message: string, status: number) {
  return json({ error: message }, status);
}

function messageForClient(row: typeof messages.$inferSelect, includeHidden = false) {
  return {
    id: row.id, message: row.message, name: row.name, location: row.location,
    avatar: row.avatarKey ? "/api/avatar/" + row.id : row.avatar,
    createdAt: row.createdAt, ...(includeHidden ? { hidden: row.hidden } : {}),
  };
}

function parseId(raw: string | undefined) {
  if (!raw || !/^[1-9][0-9]{0,14}$/.test(raw)) return null;
  return Number(raw);
}

async function listMessages(request: Request, admin: boolean) {
  if (admin && !(await isOwner())) return failure("需要站主权限。", 403);
  const before = parseId(new URL(request.url).searchParams.get("before") ?? undefined);
  const where = and(admin ? undefined : eq(messages.hidden, false), before ? lt(messages.id, before) : undefined);
  const rows = await getDb().select().from(messages).where(where).orderBy(desc(messages.id)).limit(pageSize + 1).all();
  return json({ items: rows.slice(0, pageSize).map((row) => messageForClient(row, admin)), next: rows.length > pageSize ? rows[pageSize - 1].id : null });
}

function sameOrigin(request: Request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}

async function readObject(request: Request, limit: number): Promise<Record<string, unknown> | null> {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let contents = "";
  let length = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      length += chunk.value.byteLength;
      if (length > limit) {
        await reader.cancel();
        return null;
      }
      contents += decoder.decode(chunk.value, { stream: true });
    }
    const value: unknown = JSON.parse(contents + decoder.decode());
    return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return null;
  const result = value.normalize("NFC").trim();
  return result.length <= max && !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/u.test(result) ? result : null;
}

function decodeAvatar(value: unknown) {
  if (typeof value !== "string" || value.length > Math.ceil(limits.avatarBytes / 3) * 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) return null;
  let decoded: string;
  try { decoded = atob(value); } catch { return null; }
  if (decoded.length < 45 || decoded.length > limits.avatarBytes) return null;
  const bytes = Uint8Array.from(decoded, (char) => char.charCodeAt(0));
  const view = new DataView(bytes.buffer);
  const header = view.getUint32(0) === 0x89504e47 && view.getUint32(4) === 0x0d0a1a0a;
  const validDimensions = view.getUint32(16) === 128 && view.getUint32(20) === 128;
  return header && view.getUint32(12) === 0x49484452 && validDimensions ? bytes : null;
}

async function allowSubmission(request: Request) {
  const ip = request.headers.get("cf-connecting-ip");
  const secret = env.PORTAL_RATE_SECRET;
  if (!ip || !secret) return true;
  const encoder = new TextEncoder();
  const interval = Math.floor(Date.now() / 600_000);
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = await crypto.subtle.sign("HMAC", key, encoder.encode(interval + ":" + ip));
  const fingerprint = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const db = getDb();
  const [result] = await db.batch([
    db.insert(rateLimits).values({ key: fingerprint, count: 1, expiresAt: interval + 2 })
      .onConflictDoUpdate({ target: rateLimits.key, set: { count: sql`${rateLimits.count} + 1` }, setWhere: lt(rateLimits.count, 6) })
      .returning({ count: rateLimits.count }),
    db.delete(rateLimits).where(lt(rateLimits.expiresAt, interval)),
  ]);
  return result.length > 0;
}

async function addMessage(request: Request) {
  if (!sameOrigin(request)) return failure("请从本站留言。", 403);
  const input = await readObject(request, 160 * 1024);
  const submissionId = input?.submissionId;
  if (typeof submissionId !== "string" || !uuid.test(submissionId)) return failure("留言格式无效。", 400);
  const message = clean(input?.message, limits.message);
  const name = clean(input?.name ?? "", limits.name);
  const location = clean(input?.location ?? "", limits.location);
  const avatar = input?.avatar ?? null;
  const upload = input?.avatarImage;
  if (!message || name === null || location === null || (avatar !== null && !avatars.some((item) => item.id === avatar))) {
    return failure("请检查留言和其他字段的长度。", 400);
  }
  const db = getDb();
  const [existing] = await db.select().from(messages).where(eq(messages.submissionId, submissionId)).limit(1).all();
  if (existing) return existing.hidden ? failure("该留言已隐藏。", 409) : json({ item: messageForClient(existing) });
  const image = upload == null ? null : decodeAvatar(upload);
  if (upload != null && !image) return failure("请重新选择有效的头像图片。", 400);
  if (!(await allowSubmission(request))) return failure("留言过于频繁，请稍后再试。", 429);
  const bucket = env.BUCKET;
  if (image && !bucket) return failure("头像上传暂时不可用。", 503);
  const avatarKey = image ? "avatars/" + crypto.randomUUID() + ".png" : null;
  if (avatarKey && image && bucket) {
    await bucket.put(avatarKey, image, { httpMetadata: { contentType: "image/png" } });
  }
  let stored: typeof messages.$inferSelect | undefined;
  try {
    [stored] = await db.insert(messages).values({
      submissionId, message, name: name || null, location: location || null,
      avatar: image ? null : typeof avatar === "string" ? avatar : null,
      avatarKey, createdAt: new Date().toISOString(),
    }).onConflictDoNothing({ target: messages.submissionId }).returning().all();
  } finally {
    if (!stored && avatarKey && bucket) {
      // Retain the object when a committed write could not be confirmed.
      const [row] = await db.select({ avatarKey: messages.avatarKey }).from(messages).where(eq(messages.submissionId, submissionId)).limit(1).all();
      if (row?.avatarKey !== avatarKey) await bucket.delete(avatarKey);
    }
  }
  if (stored) return json({ item: messageForClient(stored) }, 201);
  const [winner] = await db.select().from(messages).where(eq(messages.submissionId, submissionId)).limit(1).all();
  return winner && !winner.hidden ? json({ item: messageForClient(winner) }) : failure("该留言暂时无法显示。", 409);
}

async function getAvatar(id: number) {
  const [row] = await getDb().select({ key: messages.avatarKey, hidden: messages.hidden }).from(messages).where(eq(messages.id, id)).limit(1).all();
  if (!row?.key || (row.hidden && !(await isOwner()))) return failure("头像不存在。", 404);
  const object = await env.BUCKET?.get(row.key);
  if (!object) return failure("头像不存在。", 404);
  return new Response(object.body, { headers: { ...privateHeaders, "Content-Type": "image/png" } });
}

async function moderate(request: Request, id: number) {
  if (!sameOrigin(request) || !(await isOwner())) return failure("需要站主权限。", 403);
  const payload = await readObject(request, 1024);
  if (typeof payload?.hidden !== "boolean") return failure("留言状态无效。", 400);
  const [row] = await getDb().update(messages).set({ hidden: payload.hidden }).where(eq(messages.id, id)).returning().all();
  return row ? json({ item: messageForClient(row, true) }) : failure("留言不存在。", 404);
}

async function notify(request: Request, projectId: string) {
  const project = projects.find((entry) => entry.id === projectId);
  if (!project) return failure("项目不存在。", 404);
  const key = ("PORTAL_NOTIFY_" + project.id.toUpperCase()) as "PORTAL_NOTIFY_JKRD7" | "PORTAL_NOTIFY_OV9281" | "PORTAL_NOTIFY_FABRIC" | "PORTAL_NOTIFY_MODELSHOW";
  const secret = env[key];
  const encoder = new TextEncoder();
  const auth = request.headers.get("authorization") ?? "";
  if (!secret || !auth.startsWith("Bearer ")) return failure("无发布通知权限。", 403);
  const [actual, expected] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(auth.slice(7))),
    crypto.subtle.digest("SHA-256", encoder.encode(secret)),
  ]);
  const expectedBytes = new Uint8Array(expected);
  if (new Uint8Array(actual).reduce((difference, byte, i) => difference | (byte ^ expectedBytes[i]), 0) !== 0) {
    return failure("无发布通知权限。", 403);
  }
  const input = await readObject(request, 4096);
  const sourceTime = input?.releasedAt;
  const deploymentId = input?.deploymentId;
  const timestamp = typeof sourceTime === "string" ? Date.parse(sourceTime) : NaN;
  if (input?.type !== "publish" || input.status !== "succeeded" || typeof deploymentId !== "string" || !/^[A-Za-z0-9_-]{1,160}$/.test(deploymentId) || !Number.isFinite(timestamp) || timestamp > Date.now() + 60_000) {
    return failure("需要有效的生产发布成功记录。", 400);
  }
  const releasedAt = new Date(timestamp).toISOString();
  if (timestamp <= Date.parse(project.releasedAt)) return json({ recorded: false });
  const [record] = await getDb().insert(releases).values({ projectId, deploymentId, releasedAt })
    .onConflictDoUpdate({ target: releases.projectId, set: { deploymentId, releasedAt }, setWhere: gt(sql`excluded.released_at`, releases.releasedAt) })
    .returning().all();
  return json({ recorded: Boolean(record) });
}

async function handle(request: Request, context: RouteContext) {
  const { portal } = await context.params;
  const [resource, target, extra] = portal;
  if (extra) return failure("找不到页面。", 404);
  const id = parseId(target);
  if (request.method === "GET") {
    if (resource === "messages" && !target) return listMessages(request, false);
    if (resource === "moderation" && !target) return listMessages(request, true);
    if (resource === "avatar" && id) return getAvatar(id);
  }
  if (request.method === "POST") {
    if (resource === "messages" && !target) return addMessage(request);
    if (resource === "releases" && target) return notify(request, target);
  }
  if (request.method === "PATCH" && resource === "moderation" && id) return moderate(request, id);
  return failure("找不到页面。", 404);
}

async function route(request: Request, context: RouteContext) {
  try {
    return await handle(request, context);
  } catch (error) {
    console.error("Portal request failed", error instanceof Error ? error.name : "Unknown error");
    return failure("服务暂时不可用，请稍后再试。", 503);
  }
}

export { route as GET, route as POST, route as PATCH };
