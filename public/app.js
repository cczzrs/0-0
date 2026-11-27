const avatars = [
  { id: "wave", name: "蓝鲸", nickname: "波波鲸" },
  { id: "spark", name: "狐狸", nickname: "星星狐" },
  { id: "orbit", name: "猫头鹰", nickname: "圆圆鸮" },
  { id: "sprout", name: "兔子", nickname: "芽芽兔" },
  { id: "moon", name: "猫咪", nickname: "月月猫" },
];
const greetings = ["你好，很高兴来到这里！", "路过留个言，祝你今天愉快！", "这些项目很有意思，来打个招呼！", "你好，期待看到更多新作品！", "来这里逛逛，向大家问好！"];
const faces = {
  wave: '<path d="M7 25c0-8 7-12 15-10 5 1 9 5 9 10l4-3 3 6-7 2c-3 6-18 7-22 1Z" fill="#8fb3bf"/><path d="m15 14 1-5m-1 2-4-2m5 2 4-2" fill="none" stroke="#4d7788" stroke-width="2" stroke-linecap="round"/><circle cx="25" cy="23" r="1.5" fill="#243e49"/><path d="M18 30q4 3 8-1" fill="none" stroke="#4d7788" stroke-width="1.5"/>',
  spark: '<path d="m9 8 10 6h6l10-6-2 19-11 10L11 27Z" fill="#c7885e"/><path d="m10 10 2 9 5-4m17-5-2 9-5-4" fill="#5b4239"/><path d="m11 24 11 5 11-5-11 12Z" fill="#fff7e9"/><circle cx="16" cy="23" r="1.5"/><circle cx="28" cy="23" r="1.5"/>',
  orbit: '<path d="m10 10 8 5h8l8-5v17c0 12-24 12-24 0Z" fill="#a9a5b7"/><ellipse cx="16" cy="24" rx="7" ry="8" fill="#f7f5f0"/><ellipse cx="28" cy="24" rx="7" ry="8" fill="#f7f5f0"/><circle cx="17" cy="24" r="2" fill="#373440"/><circle cx="27" cy="24" r="2" fill="#373440"/><path d="m19 29 3 5 3-5" fill="#c4a263"/>',
  sprout: '<ellipse cx="15" cy="14" rx="5" ry="11" transform="rotate(-14 15 14)" fill="#c6bcb6"/><ellipse cx="28" cy="14" rx="5" ry="11" transform="rotate(14 28 14)" fill="#c6bcb6"/><ellipse cx="15" cy="13" rx="2" ry="7" transform="rotate(-14 15 13)" fill="#ecd0cf"/><ellipse cx="28" cy="13" rx="2" ry="7" transform="rotate(14 28 13)" fill="#ecd0cf"/><ellipse cx="22" cy="29" rx="14" ry="11" fill="#d7cec8"/><circle cx="16" cy="28" r="1.5"/><circle cx="28" cy="28" r="1.5"/><path d="m20 32 2 2 2-2" fill="#9c7775"/>',
  moon: '<path d="m9 9 12 7h2l12-7-1 21c-4 10-20 10-24 0Z" fill="#8d939b"/><path d="m11 13 2 8 5-4m15-4-2 8-5-4" fill="#d9bdc0"/><circle cx="16" cy="26" r="1.5"/><circle cx="28" cy="26" r="1.5"/><path d="m20 31 2 2 2-2m-2 2v2m-8-4-7-2m7 6-7 1m23-5 7-2m-7 6 7 1" fill="none" stroke="#41464c" stroke-width="1.3" stroke-linecap="round"/>',
};
const state = { items: [], next: null, name: "", avatar: "wave", image: null, location: "", greeting: "", detail: "", draftId: null, deleteTarget: null, deleteKey: "", loading: false, sending: false, locationRemoved: false, nameCustomized: false };
const $ = (selector) => document.querySelector(selector);
const feed = $("#guest-feed"), form = $("#guest-form"), messageInput = $("#guest-message"), popover = $("#composer-popover"), avatarToggle = $("#avatar-toggle"), nameToggle = $("#name-toggle"), locationBox = $("#profile-location"), sendButton = $("#send-button"), errorBox = $("#form-error"), liveStatus = $("#live-status"), themeToggle = $("#ico-time");

function randomIndex(length) { const value = new Uint32Array(1); crypto.getRandomValues(value); return value[0] % length; }
function avatarMarkup(kind, customImage) {
  if (customImage) return `<img class="avatar-badge" src="data:image/png;base64,${customImage}" alt="">`;
  const face = faces[kind] || '<circle cx="22" cy="22" r="8" fill="#a0a0a5"/>';
  return `<svg class="avatar-badge" viewBox="0 0 44 44" aria-hidden="true">${face}</svg>`;
}
function currentAvatar() { return avatars.find((item) => item.id === state.avatar) || avatars[0]; }
function drawProfile() {
  avatarToggle.innerHTML = avatarMarkup(state.avatar, state.image);
  avatarToggle.title = state.image ? "上传的头像" : currentAvatar().name;
  avatarToggle.setAttribute("aria-label", `头像：${avatarToggle.title}`);
  nameToggle.textContent = state.name.trim() || "匿名访客";
  nameToggle.title = nameToggle.textContent;
  nameToggle.setAttribute("aria-label", `昵称：${nameToggle.textContent}`);
  locationBox.hidden = !state.location;
  locationBox.querySelector("span").textContent = state.location;
}
function setDetail(detail) {
  state.detail = state.detail === detail ? "" : detail;
  avatarToggle.setAttribute("aria-expanded", String(state.detail === "avatar"));
  nameToggle.setAttribute("aria-expanded", String(state.detail === "name"));
  popover.hidden = !state.detail;
  if (!state.detail) { popover.replaceChildren(); return; }
  popover.replaceChildren();
  if (state.detail === "name") {
    const input = document.createElement("input");
    input.className = "name-edit"; input.type = "text"; input.maxLength = 32; input.placeholder = "昵称（选填）"; input.setAttribute("aria-label", "昵称"); input.value = state.name;
    input.addEventListener("input", () => { state.name = input.value; state.nameCustomized = Boolean(input.value.trim()); drawProfile(); });
    popover.append(input); input.focus(); input.setSelectionRange(input.value.length, input.value.length); return;
  }
  const choices = document.createElement("div"); choices.className = "avatar-options";
  for (const option of avatars) {
    const button = document.createElement("button"); button.className = "avatar-choice"; button.type = "button"; button.setAttribute("aria-label", option.name); button.setAttribute("aria-pressed", String(state.avatar === option.id && !state.image)); button.innerHTML = avatarMarkup(option.id);
    button.addEventListener("click", () => { state.avatar = option.id; state.image = null; if (!state.nameCustomized) state.name = option.nickname; drawProfile(); setDetail("avatar"); }); choices.append(button);
  }
  const label = document.createElement("label"); label.className = "upload-label"; label.htmlFor = "avatar-file"; label.textContent = state.image ? "更换图片" : "上传图片";
  const file = document.createElement("input"); file.className = "file-input"; file.id = "avatar-file"; file.type = "file"; file.accept = "image/jpeg,image/png,image/webp";
  file.addEventListener("change", () => uploadAvatar(file.files?.[0])); choices.append(label, file);
  if (state.image) { const remove = document.createElement("button"); remove.className = "text-button"; remove.type = "button"; remove.textContent = "移除"; remove.addEventListener("click", () => { state.image = null; drawProfile(); setDetail("avatar"); }); choices.append(remove); }
  popover.append(choices);
}
function formatTime(value) { return new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value)); }
function renderMessages() {
  feed.replaceChildren();
  if (state.next) { const older = document.createElement("button"); older.className = "load-older"; older.type = "button"; older.textContent = "加载更早的留言"; older.addEventListener("click", () => loadMessages(state.next, true)); feed.append(older); }
  if (!state.items.length && !state.loading) { const empty = document.createElement("p"); empty.className = "guest-empty"; empty.textContent = "还没有留言。"; feed.append(empty); }
  if (state.loading && !state.items.length) { const loading = document.createElement("p"); loading.className = "empty-state"; loading.textContent = "加载中…"; feed.append(loading); }
  const list = document.createElement("ul"); list.className = "message-list";
  for (const entry of state.items) {
    const row = document.createElement("li"); row.className = "message-entry";
    const avatar = entry.avatar?.startsWith("/api/avatar/") ? `<img class="avatar-badge" src="${entry.avatar}" alt="">` : avatarMarkup(entry.avatar);
    row.insertAdjacentHTML("afterbegin", avatar);
    const main = document.createElement("div"); main.className = "message-main";
    const meta = document.createElement("div"); meta.className = "message-meta";
    const name = document.createElement("strong"); name.textContent = entry.name || "匿名访客"; meta.append(name);
    if (entry.location) { const location = document.createElement("span"); location.className = "message-location"; location.textContent = entry.location; meta.append(location); }
    const remove = document.createElement("button"); remove.className = "text-button message-delete"; remove.type = "button"; remove.textContent = "删除"; remove.addEventListener("click", () => deleteEntry(entry)); meta.append(remove);
    const secondary = document.createElement("div"); secondary.className = "message-secondary"; const time = document.createElement("time"); time.dateTime = entry.createdAt; time.textContent = formatTime(entry.createdAt); secondary.append(time);
    const text = document.createElement("p"); text.className = "message-text"; text.textContent = entry.message;
    main.append(meta, secondary, text); row.append(main); list.append(row);
  }
  feed.append(list);
}
async function loadMessages(before, older = false) {
  if (state.loading) return;
  state.loading = true; renderMessages();
  const oldHeight = feed.scrollHeight, oldTop = feed.scrollTop;
  try {
    const response = await fetch("/api/messages" + (before ? `?before=${before}` : ""), { cache: "no-store" });
    if (!response.ok) throw new Error("留言加载失败，请重试。");
    const result = await response.json();
    const existing = new Set(state.items.map((entry) => entry.id));
    state.items = older ? [...state.items, ...result.items.filter((entry) => !existing.has(entry.id))] : result.items;
    state.items.sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id - b.id); state.next = result.next;
    state.loading = false; renderMessages();
    if (older) feed.scrollTop = oldTop + feed.scrollHeight - oldHeight; else feed.scrollTop = feed.scrollHeight;
  } catch (error) { state.loading = false; renderMessages(); showError(error.message); }
}
async function loadReleases() {
  try {
    const response = await fetch("/api/releases", { cache: "no-store" }); if (!response.ok) return;
    const { releases } = await response.json(); const values = new Map(releases.map((item) => [item.projectId, item.releasedAt]));
    for (const node of document.querySelectorAll("[data-release]")) { const value = values.get(node.dataset.release); if (!value) continue; node.dateTime = value; node.textContent = new Intl.DateTimeFormat("zh-CN", { year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"America/Los_Angeles" }).format(new Date(value)); }
  } catch { /* Keep the project dates already displayed in the page. */ }
}
async function uploadAvatar(file) {
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) { showError("请选择 5 MB 以内的 JPG、PNG 或 WebP 图片。"); return; }
  try {
    const image = await createImageBitmap(file), canvas = document.createElement("canvas"); canvas.width = 128; canvas.height = 128;
    const size = Math.min(image.width, image.height), context = canvas.getContext("2d");
    if (!context) throw new Error("浏览器无法处理头像。");
    context.drawImage(image, (image.width - size) / 2, (image.height - size) / 2, size, size, 0, 0, 128, 128); image.close();
    state.image = canvas.toDataURL("image/png").split(",")[1]; drawProfile(); setDetail("avatar");
  } catch (error) { showError(error.message || "头像无法打开。"); }
}
function showError(message) { errorBox.textContent = message; errorBox.hidden = !message; }
function mergeNewEntry(entry) { state.items = [...state.items.filter((item) => item.id !== entry.id), entry].sort((a,b) => a.createdAt.localeCompare(b.createdAt) || a.id-b.id); renderMessages(); feed.scrollTop = feed.scrollHeight; }
async function submitMessage(event) {
  event.preventDefault(); if (state.sending) return;
  const content = messageInput.value.trim() || state.greeting; if (!content) return;
  state.sending = true; sendButton.disabled = true; showError(""); state.draftId ||= crypto.randomUUID();
  try {
    const response = await fetch("/api/messages", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({submissionId:state.draftId,message:content,name:state.name,location:state.location,avatar:state.image ? null : state.avatar,avatarImage:state.image}) });
    const result = await response.json(); if (!response.ok) throw new Error(result.error || "发布失败，请重试。");
    mergeNewEntry(result.item); messageInput.value = ""; state.draftId = null; setDetail(""); liveStatus.textContent = "留言已公开。";
  } catch (error) { showError(error.message || "发布失败，请重试。"); }
  finally { state.sending = false; sendButton.disabled = false; }
}
async function deleteEntry(entry, key) {
  if (!entry.isOwn && key === undefined) { state.deleteTarget = entry; $("#delete-error").hidden = true; $("#delete-key").value = ""; $("#delete-dialog").showModal(); return; }
  try {
    const response = await fetch(`/api/messages/${entry.id}`, { method:"DELETE", headers:key === undefined ? {} : {"X-Delete-Key":key} });
    const result = await response.json(); if (!response.ok) { if (result.requiresKey && key === undefined) { state.deleteTarget = entry; $("#delete-dialog").showModal(); return; } throw new Error(result.error || "删除失败，请重试。"); }
    state.items = state.items.filter((item) => item.id !== entry.id); renderMessages(); $("#delete-dialog").close();
  } catch (error) { const box = $("#delete-error"); box.textContent = error.message; box.hidden = false; }
}
function initLayout() {
  const section = $(".projects");
  for (const button of document.querySelectorAll("[data-layout]")) button.addEventListener("click", () => { const layout = button.dataset.layout; section.classList.toggle("projects--tiles", layout === "tiles"); section.classList.toggle("projects--list", layout === "list"); for (const other of document.querySelectorAll("[data-layout]")) other.setAttribute("aria-pressed", String(other === button)); try { localStorage.setItem("portal-project-layout", layout); } catch {} });
  try { const saved = localStorage.getItem("portal-project-layout"); if (saved === "tiles") document.querySelector('[data-layout="tiles"]').click(); } catch {}
}
const DAY_START_HOUR = 6;
const NIGHT_START_HOUR = 18;
let manualThemeUntil = 0;
let themeTimer;
function isNightAt(date) {
  const hour = date.getHours();
  return hour < DAY_START_HOUR || hour >= NIGHT_START_HOUR;
}
function nextThemeBoundary(date) {
  const next = new Date(date);
  if (date.getHours() < DAY_START_HOUR) next.setHours(DAY_START_HOUR, 0, 0, 0);
  else if (date.getHours() < NIGHT_START_HOUR) next.setHours(NIGHT_START_HOUR, 0, 0, 0);
  else {
    next.setDate(next.getDate() + 1);
    next.setHours(DAY_START_HOUR, 0, 0, 0);
  }
  return next;
}
function setNightMode(enabled) {
  if (enabled) document.documentElement.dataset.theme = "night";
  else delete document.documentElement.dataset.theme;
  themeToggle.setAttribute("aria-pressed", String(enabled));
  themeToggle.setAttribute("aria-label", enabled ? "切换日间模式" : "切换夜色模式");
  themeToggle.title = enabled ? "切换日间模式" : "切换夜色模式";
}
function syncNightModeWithLocalTime() {
  const now = new Date();
  if (now.getTime() >= manualThemeUntil) {
    manualThemeUntil = 0;
    setNightMode(isNightAt(now));
  }
  clearTimeout(themeTimer);
  themeTimer = setTimeout(syncNightModeWithLocalTime, Math.max(250, nextThemeBoundary(now).getTime() - now.getTime() + 50));
}
themeToggle.addEventListener("click", () => {
  manualThemeUntil = nextThemeBoundary(new Date()).getTime();
  setNightMode(document.documentElement.dataset.theme !== "night");
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") syncNightModeWithLocalTime();
});
syncNightModeWithLocalTime();
avatarToggle.addEventListener("click", () => setDetail("avatar")); nameToggle.addEventListener("click", () => setDetail("name"));
$("#profile-settings").addEventListener("click", (event) => { if (event.target.closest("#profile-location button")) { state.locationRemoved = true; state.location = ""; drawProfile(); } });
document.addEventListener("pointerdown", (event) => { if (!event.target.closest("#profile-settings,.composer-popover")) setDetail(""); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") setDetail(""); });
form.addEventListener("submit", submitMessage); $("#refresh-messages").addEventListener("click", () => loadMessages());
$("#cancel-delete").addEventListener("click", () => $("#delete-dialog").close());
$("#delete-form").addEventListener("submit", (event) => { event.preventDefault(); if (state.deleteTarget) deleteEntry(state.deleteTarget, $("#delete-key").value); });
$("#delete-dialog").addEventListener("close", () => { $("#delete-key").value = ""; state.deleteTarget = null; });
initLayout(); state.avatar = avatars[randomIndex(avatars.length)].id; state.name = currentAvatar().nickname; state.greeting = greetings[randomIndex(greetings.length)]; messageInput.placeholder = state.greeting; drawProfile();
fetch("/api/geo", {cache:"no-store"}).then((response) => response.ok ? response.json() : null).then((result) => { if (result?.suggestion && !state.locationRemoved) { state.location = result.suggestion; drawProfile(); } }).catch(() => {});
loadMessages(); loadReleases();
