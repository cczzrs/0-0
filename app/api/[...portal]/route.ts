import { env } from "cloudflare:workers";
import { avatars, limits } from "@/lib/guestbook";
import { changeSiteData, readSiteData, requestIpHash, matchesSecret, type StoredMessage } from "@/lib/file-store";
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

function messageForClient(row: StoredMessage, ipHash: string | null) {
  return {
    id: row.id, message: row.message, name: row.name, location: row.location,
    avatar: row.avatarImage ? "/api/avatar/" + row.id : row.avatar,
    createdAt: row.createdAt,
    isOwn: Boolean(ipHash && row.ownerIpHash === ipHash),
  };
}

function parseId(raw: string | undefined) {
  if (!raw || !/^[1-9][0-9]{0,14}$/.test(raw)) return null;
  return Number(raw);
}

async function listMessages(request: Request) {
  const before = parseId(new URL(request.url).searchParams.get("before") ?? undefined);
  const [{ data }, ipHash] = await Promise.all([readSiteData(), requestIpHash(request)]);
  const anchor = before ? data.messages.find((row) => row.id === before) : null;
  const rows = data.messages.filter((row) => !row.deleted && (!anchor ||
    row.createdAt < anchor.createdAt || (row.createdAt === anchor.createdAt && row.id < anchor.id)))
    .sort((first, second) => second.createdAt.localeCompare(first.createdAt) || second.id - first.id)
    .slice(0, pageSize + 1);
  return json({
    items: rows.slice(0, pageSize).map((row) => messageForClient(row, ipHash)),
    next: rows.length > pageSize ? rows[pageSize - 1].id : null,
  });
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
  const image = upload == null ? null : decodeAvatar(upload);
  if (upload != null && !image) return failure("请重新选择有效的头像图片。", 400);
  const ipHash = await requestIpHash(request);
  if (!ipHash) return failure("暂时无法确认发送者 IP，请稍后再试。", 503);
  const result = await changeSiteData((data) => {
    const existing = data.messages.find((row) => row.submissionId === submissionId);
    if (existing) return { row: existing, created: false };
    const row: StoredMessage = {
      id: data.nextId++, submissionId, message, name: name || null,
      location: location || null, avatar: image ? null : avatar as string | null,
      avatarImage: image ? upload as string : null, createdAt: new Date().toISOString(),
      ownerIpHash: ipHash, deleted: false,
    };
    data.messages.push(row);
    return { row, created: true };
  });
  if (result.row.deleted) return failure("该留言已删除。", 409);
  return json({ item: messageForClient(result.row, ipHash) }, result.created ? 201 : 200);
}

async function getAvatar(id: number) {
  const { data } = await readSiteData();
  const row = data.messages.find((entry) => entry.id === id && !entry.deleted);
  const bytes = row?.avatarImage ? decodeAvatar(row.avatarImage) : null;
  if (!bytes) return failure("头像不存在。", 404);
  return new Response(bytes, { headers: { ...privateHeaders, "Content-Type": "image/png" } });
}

async function deleteMessage(request: Request, id: number) {
  if (!sameOrigin(request)) return failure("请从本站删除留言。", 403);
  const ipHash = await requestIpHash(request);
  const suppliedKey = request.headers.get("x-delete-key") ?? "";
  const authorizedKey = await matchesSecret(suppliedKey, env.PORTAL_DELETE_KEY);
  const result = await changeSiteData((data) => {
    const row = data.messages.find((entry) => entry.id === id);
    if (!row) return "missing";
    const isOwn = Boolean(ipHash && row.ownerIpHash === ipHash);
    if (!isOwn && !authorizedKey) return "key_required";
    row.deleted = true;
    row.message = "";
    row.name = null;
    row.location = null;
    row.avatar = null;
    row.avatarImage = null;
    return "deleted";
  });
  if (result === "missing") return failure("留言不存在。", 404);
  if (result === "key_required") return json({ error: "删除其他 IP 发送的留言需要密钥。", requiresKey: true }, 403);
  return json({ deleted: true, id });
}

async function notify(request: Request, projectId: string) {
  const project = projects.find((entry) => entry.id === projectId);
  if (!project) return failure("项目不存在。", 404);
  const key = ("PORTAL_NOTIFY_" + project.id.toUpperCase()) as "PORTAL_NOTIFY_JKRD7" | "PORTAL_NOTIFY_OV9281" | "PORTAL_NOTIFY_FABRIC" | "PORTAL_NOTIFY_MODELSHOW";
  const secret = env[key];
  const auth = request.headers.get("authorization") ?? "";
  if (!auth.startsWith("Bearer ") || !(await matchesSecret(auth.slice(7), secret))) {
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
  const recorded = await changeSiteData((data) => {
    const existing = data.releases.find((entry) => entry.projectId === projectId);
    if (existing && existing.releasedAt >= releasedAt) return false;
    data.releases = data.releases.filter((entry) => entry.projectId !== projectId);
    data.releases.push({ projectId, deploymentId, releasedAt });
    return true;
  });
  return json({ recorded });
}

// One-time migration of the existing Site's records into its JSON document.
async function importLegacy(request: Request) {
  if (!(await matchesSecret(request.headers.get("x-delete-key") ?? "", env.PORTAL_DELETE_KEY))) {
    return failure("迁移需要密钥。", 403);
  }
  const input = await readObject(request, 2 * 1024 * 1024);
  if (!input || !Array.isArray(input.messages) || !Array.isArray(input.releases)) {
    return failure("迁移文件格式无效。", 400);
  }
  const imported: StoredMessage[] = [];
  for (const raw of input.messages) {
    if (!raw || typeof raw !== "object") return failure("迁移留言格式无效。", 400);
    const row = raw as Record<string, unknown>;
    const message = clean(row.message, limits.message);
    const name = clean(row.name ?? "", limits.name);
    const location = clean(row.location ?? "", limits.location);
    if (!Number.isSafeInteger(row.id) || Number(row.id) < 1 || typeof row.submissionId !== "string" ||
        !uuid.test(row.submissionId) || !message || name === null || location === null ||
        typeof row.createdAt !== "string" || !Number.isFinite(Date.parse(row.createdAt)) ||
        (row.avatar !== null && !avatars.some((item) => item.id === row.avatar)) ||
        (row.avatarImage !== null && !decodeAvatar(row.avatarImage)) ||
        typeof row.deleted !== "boolean") return failure("迁移留言格式无效。", 400);
    imported.push({
      id: Number(row.id), submissionId: row.submissionId, message, name: name || null,
      location: location || null, avatar: row.avatar as string | null,
      avatarImage: row.avatarImage as string | null, createdAt: row.createdAt,
      deleted: row.deleted, ownerIpHash: null,
    });
  }
  if (new Set(imported.map((row) => row.id)).size !== imported.length ||
      new Set(imported.map((row) => row.submissionId)).size !== imported.length) {
    return failure("迁移文件包含重复留言。", 400);
  }
  const importedReleases: { projectId: string; deploymentId: string; releasedAt: string }[] = [];
  for (const raw of input.releases) {
    if (!raw || typeof raw !== "object") return failure("迁移发布记录无效。", 400);
    const row = raw as Record<string, unknown>;
    if (!projects.some((project) => project.id === row.projectId) || typeof row.deploymentId !== "string" ||
        !/^[A-Za-z0-9_-]{1,160}$/.test(row.deploymentId) ||
        typeof row.releasedAt !== "string" || !Number.isFinite(Date.parse(row.releasedAt))) {
      return failure("迁移发布记录无效。", 400);
    }
    importedReleases.push({ projectId: row.projectId as string, deploymentId: row.deploymentId,
      releasedAt: new Date(row.releasedAt).toISOString() });
  }
  const outcome = await changeSiteData((data) => {
    if (data.legacyImported) return "already_imported";
    const ids = new Set(data.messages.map((row) => row.id));
    const submissions = new Set(data.messages.map((row) => row.submissionId));
    for (const row of imported) {
      if (submissions.has(row.submissionId)) continue;
      if (ids.has(row.id)) row.id = data.nextId++;
      ids.add(row.id);
      submissions.add(row.submissionId);
      data.messages.push(row);
    }
    data.nextId = Math.max(data.nextId, ...data.messages.map((row) => row.id + 1), 1);
    for (const record of importedReleases) {
      const current = data.releases.find((entry) => entry.projectId === record.projectId);
      if (!current) data.releases.push(record);
      else if (current.releasedAt < record.releasedAt) Object.assign(current, record);
    }
    data.legacyImported = true;
    return "imported";
  });
  return json({ outcome });
}

async function handle(request: Request, context: RouteContext) {
  const { portal } = await context.params;
  const [resource, target, extra] = portal;
  if (extra) return failure("找不到页面。", 404);
  const id = parseId(target);
  if (request.method === "GET") {
    if (resource === "messages" && !target) return listMessages(request);
    if (resource === "avatar" && id) return getAvatar(id);
  }
  if (request.method === "POST") {
    if (resource === "messages" && !target) return addMessage(request);
    if (resource === "import" && !target) return importLegacy(request);
    if (resource === "releases" && target) return notify(request, target);
  }
  if (request.method === "DELETE" && resource === "messages" && id) return deleteMessage(request, id);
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

export { route as GET, route as POST, route as DELETE };
