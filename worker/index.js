const KEY = "portal/data.json";
const PAGE_SIZE = 12;
const AVATARS = new Set(["wave", "spark", "orbit", "sprout", "moon", "panda", "frog", "robot", "ghost", "bear", "mushroom", "alien", "shiba"]);
const PROJECTS = new Set(["jkrd7", "ov9281", "fabric", "modelshow"]);
const LIMITS = { message: 600, name: 32, location: 80, avatarBytes: 112 * 1024 };
const PRIVATE_HEADERS = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const emptyData = () => ({ schemaVersion: 1, nextId: 1, messages: [], releases: [] });

function json(value, status = 200) { return Response.json(value, { status, headers: PRIVATE_HEADERS }); }
function fail(message, status) { return json({ error: message }, status); }
function idFrom(value) { return /^[1-9][0-9]{0,14}$/.test(value || "") ? Number(value) : null; }
function clean(value, max) {
  if (typeof value !== "string") return null;
  const text = value.normalize("NFC").trim();
  return text.length <= max && !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/u.test(text) ? text : null;
}
async function readData(env) {
  if (!env.BUCKET) throw new Error("R2 binding unavailable");
  const object = await env.BUCKET.get(KEY);
  if (!object) return { data: emptyData(), etag: null };
  const data = await object.json();
  if (data.schemaVersion !== 1 || !Array.isArray(data.messages) || !Array.isArray(data.releases)) throw new Error("Invalid portal JSON");
  return { data, etag: object.etag };
}
async function changeData(env, change) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const { data, etag } = await readData(env);
    const result = await change(data);
    const stored = await env.BUCKET.put(KEY, JSON.stringify(data), {
      httpMetadata: { contentType: "application/json; charset=utf-8" },
      onlyIf: etag ? { etagMatches: etag } : { etagDoesNotMatch: "*" },
    });
    if (stored) return result;
  }
  throw new Error("Concurrent write retry limit exceeded");
}
async function ipHash(request, env) {
  const ip = request.headers.get("cf-connecting-ip");
  if (!ip) return null;
  if (!env.PORTAL_IP_SECRET) throw new Error("IP secret unavailable");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.PORTAL_IP_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const result = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
  return [...new Uint8Array(result)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
async function matchesSecret(actual, expected) {
  if (!expected) return false;
  const encoder = new TextEncoder();
  const [a, b] = await Promise.all([crypto.subtle.digest("SHA-256", encoder.encode(actual)), crypto.subtle.digest("SHA-256", encoder.encode(expected))]);
  const x = new Uint8Array(a), y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}
function clientMessage(row, owner) {
  return { id: row.id, message: row.message, name: row.name, location: row.location, avatar: row.avatarImage ? `/api/avatar/${row.id}` : row.avatar, createdAt: row.createdAt, isOwn: Boolean(owner && row.ownerIpHash === owner) };
}
function sameOrigin(request) { return request.headers.get("origin") === new URL(request.url).origin; }
async function readBody(request, maxBytes) {
  const type = request.headers.get("content-type")?.split(";")[0].trim();
  if (type !== "application/json") return null;
  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > maxBytes) return null;
  try { const body = JSON.parse(text); return body && typeof body === "object" && !Array.isArray(body) ? body : null; } catch { return null; }
}
function pngAvatar(value) {
  if (typeof value !== "string" || value.length > Math.ceil(LIMITS.avatarBytes / 3) * 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) return false;
  let decoded; try { decoded = atob(value); } catch { return false; }
  if (decoded.length < 45 || decoded.length > LIMITS.avatarBytes) return false;
  const bytes = Uint8Array.from(decoded, (character) => character.charCodeAt(0));
  const view = new DataView(bytes.buffer);
  return view.getUint32(0) === 0x89504e47 && view.getUint32(4) === 0x0d0a1a0a && view.getUint32(12) === 0x49484452 && view.getUint32(16) === 128 && view.getUint32(20) === 128;
}
function geolocation(request) {
  const edge = request.cf || {};
  const country = edge.country || request.headers.get("cf-ipcountry");
  const regionNames = new Intl.DisplayNames(["en"], { type: "region", fallback: "none" });
  const countryName = country && /^[A-Z]{2}$/.test(country) ? regionNames.of(country) : "";
  return [countryName, typeof edge.city === "string" ? edge.city.trim() : ""].filter(Boolean).join(" · ").slice(0, LIMITS.location);
}
async function listMessages(request, env) {
  const before = idFrom(new URL(request.url).searchParams.get("before"));
  const [{ data }, owner] = await Promise.all([readData(env), ipHash(request, env)]);
  const anchor = before ? data.messages.find((row) => row.id === before) : null;
  const rows = data.messages.filter((row) => !row.deleted && (!anchor || row.createdAt < anchor.createdAt || (row.createdAt === anchor.createdAt && row.id < anchor.id)))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id).slice(0, PAGE_SIZE + 1);
  return json({ items: rows.slice(0, PAGE_SIZE).map((row) => clientMessage(row, owner)), next: rows.length > PAGE_SIZE ? rows[PAGE_SIZE - 1].id : null });
}
async function addMessage(request, env) {
  if (!sameOrigin(request)) return fail("请从本站留言。", 403);
  const input = await readBody(request, 160 * 1024), submissionId = input?.submissionId;
  if (typeof submissionId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submissionId)) return fail("留言格式无效。", 400);
  const message = clean(input?.message, LIMITS.message), name = clean(input?.name ?? "", LIMITS.name), location = clean(input?.location ?? "", LIMITS.location), avatar = input?.avatar ?? null, upload = input?.avatarImage;
  if (!message || name === null || location === null || (avatar !== null && !AVATARS.has(avatar))) return fail("请检查留言和其他字段的长度。", 400);
  if (upload != null && !pngAvatar(upload)) return fail("请重新选择有效的头像图片。", 400);
  const owner = await ipHash(request, env);
  if (!owner) return fail("暂时无法确认发送者 IP，请稍后再试。", 503);
  const result = await changeData(env, (data) => {
    const existing = data.messages.find((row) => row.submissionId === submissionId);
    if (existing) return { row: existing, created: false };
    const row = { id: data.nextId++, submissionId, message, name: name || null, location: location || null, avatar: upload ? null : avatar, avatarImage: upload || null, createdAt: new Date().toISOString(), ownerIpHash: owner, deleted: false };
    data.messages.push(row); return { row, created: true };
  });
  if (result.row.deleted) return fail("该留言已删除。", 409);
  return json({ item: clientMessage(result.row, owner) }, result.created ? 201 : 200);
}
async function getAvatar(env, id) {
  const { data } = await readData(env), row = data.messages.find((entry) => entry.id === id && !entry.deleted);
  if (!row?.avatarImage || !pngAvatar(row.avatarImage)) return fail("头像不存在。", 404);
  const bytes = Uint8Array.from(atob(row.avatarImage), (character) => character.charCodeAt(0));
  return new Response(bytes, { headers: { ...PRIVATE_HEADERS, "Content-Type": "image/png" } });
}
async function deleteMessage(request, env, id) {
  if (!sameOrigin(request)) return fail("请从本站删除留言。", 403);
  const [owner, allowed] = await Promise.all([ipHash(request, env), matchesSecret(request.headers.get("x-delete-key") || "", env.PORTAL_DELETE_KEY)]);
  const result = await changeData(env, (data) => {
    const row = data.messages.find((entry) => entry.id === id);
    if (!row) return "missing";
    if (!row.deleted && !(owner && row.ownerIpHash === owner) && !allowed) return "key_required";
    row.deleted = true; row.message = ""; row.name = null; row.location = null; row.avatar = null; row.avatarImage = null;
    return "deleted";
  });
  if (result === "missing") return fail("留言不存在。", 404);
  if (result === "key_required") return json({ error: "删除其他 IP 发送的留言需要密钥。", requiresKey: true }, 403);
  return json({ deleted: true, id });
}
async function notifyRelease(request, env, projectId) {
  if (!PROJECTS.has(projectId)) return fail("项目不存在。", 404);
  const envKey = `PORTAL_NOTIFY_${projectId.toUpperCase()}`;
  const auth = request.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ") || !(await matchesSecret(auth.slice(7), env[envKey]))) return fail("无发布通知权限。", 403);
  const input = await readBody(request, 4096), timestamp = typeof input?.releasedAt === "string" ? Date.parse(input.releasedAt) : NaN;
  if (input?.type !== "publish" || input.status !== "succeeded" || typeof input.deploymentId !== "string" || !/^[A-Za-z0-9_-]{1,160}$/.test(input.deploymentId) || !Number.isFinite(timestamp) || timestamp > Date.now() + 60_000) return fail("需要有效的生产发布成功记录。", 400);
  const releasedAt = new Date(timestamp).toISOString();
  const { data } = await readData(env), current = data.releases.find((row) => row.projectId === projectId);
  if (current && timestamp <= Date.parse(current.releasedAt)) return json({ recorded: false });
  const recorded = await changeData(env, (next) => {
    const existing = next.releases.find((row) => row.projectId === projectId);
    if (existing && existing.releasedAt >= releasedAt) return false;
    next.releases = next.releases.filter((row) => row.projectId !== projectId);
    next.releases.push({ projectId, deploymentId: input.deploymentId, releasedAt }); return true;
  });
  return json({ recorded });
}
async function api(request, env) {
  const url = new URL(request.url), path = url.pathname;
  if (request.method === "GET" && path === "/api/geo") return json({ suggestion: geolocation(request) });
  if (request.method === "GET" && path === "/api/messages") return listMessages(request, env);
  if (request.method === "POST" && path === "/api/messages") return addMessage(request, env);
  if (request.method === "GET" && path === "/api/releases") return json({ releases: (await readData(env)).data.releases });
  const avatar = path.match(/^\/api\/avatar\/([1-9][0-9]{0,14})$/);
  if (request.method === "GET" && avatar) return getAvatar(env, Number(avatar[1]));
  const deletion = path.match(/^\/api\/messages\/([1-9][0-9]{0,14})$/);
  if (request.method === "DELETE" && deletion) return deleteMessage(request, env, Number(deletion[1]));
  const release = path.match(/^\/api\/releases\/([a-z0-9-]+)$/);
  if (request.method === "POST" && release) return notifyRelease(request, env, release[1]);
  return fail("找不到页面。", 404);
}

export default {
  async fetch(request, env) {
    try {
      if (new URL(request.url).pathname.startsWith("/api/")) return await api(request, env);
      if (!env.ASSETS) return new Response("Site assets are unavailable.", { status: 503 });
      return await env.ASSETS.fetch(request);
    } catch (error) {
      console.error("Portal request failed", error instanceof Error ? error.name : "Unknown error");
      return fail("服务暂时不可用，请稍后再试。", 503);
    }
  },
};
