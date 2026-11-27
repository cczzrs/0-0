"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AvatarBadge } from "./avatar-badge";
import { loadMessages, MessageEntry } from "./messages";
import { avatars, limits, type GuestMessage } from "@/lib/guestbook";

async function avatarImage(file: File) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) {
    throw new Error("请选择 5 MB 以内的 JPG、PNG 或 WebP 图片。");
  }
  const image = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("浏览器无法处理头像。");
    const size = Math.min(image.width, image.height);
    context.drawImage(image, (image.width - size) / 2, (image.height - size) / 2, size, size, 0, 0, 128, 128);
    return canvas.toDataURL("image/png").split(",")[1];
  } finally {
    image.close();
  }
}

const greetings = ["你好，很高兴来到这里！", "路过留个言，祝你今天愉快！", "这些项目很有意思，来打个招呼！", "你好，期待看到更多新作品！", "来这里逛逛，向大家问好！"];

type Detail = "name" | "avatar";

export function Guestbook() {
  const [items, setItems] = useState<GuestMessage[]>([]);
  const [next, setNext] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [greeting, setGreeting] = useState("");
  const [location, setLocation] = useState("");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [formError, setFormError] = useState("");
  const [detail, setDetail] = useState<Detail | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<GuestMessage | null>(null);
  const [deleteKey, setDeleteKey] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const deleteDialog = useRef<HTMLDialogElement>(null);
  const settings = useRef<HTMLFieldSetElement>(null);
  const identityInitialized = useRef(false);
  const nameCustomized = useRef(false);
  const locationRemoved = useRef(false);
  const feed = useRef<HTMLDivElement>(null);
  const scrollUpdate = useRef<{ height: number; top: number } | "bottom" | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const draftId = useRef<string | null>(null);
  const uploadAttempt = useRef(0);
  const listStarted = useRef(0);

  async function refresh(before?: number) {
    const attempt = ++listStarted.current;
    setLoading(true);
    setListError("");
    try {
      const data = await loadMessages("/api/messages", before);
      if (attempt !== listStarted.current) return;
      scrollUpdate.current = before && feed.current
        ? { height: feed.current.scrollHeight, top: feed.current.scrollTop }
        : "bottom";
      setItems((previous) => {
        const entries = before ? [...previous, ...data.items.filter((item) => !previous.some((entry) => item.id === entry.id))] : data.items;
        return entries.sort((first, second) => first.id - second.id);
      });
      setNext(data.next);
    } catch (error) {
      if (attempt === listStarted.current) setListError((error as Error).message);
    } finally {
      if (attempt === listStarted.current) setLoading(false);
    }
  }

  useLayoutEffect(() => {
    const container = feed.current;
    const update = scrollUpdate.current;
    if (!container || update === null) return;
    container.scrollTop = update === "bottom"
      ? container.scrollHeight
      : update.top + container.scrollHeight - update.height;
    scrollUpdate.current = null;
  }, [items]);

  useEffect(() => {
    void refresh();
    if (!identityInitialized.current) {
      const random = new Uint32Array(1);
      crypto.getRandomValues(random);
      const preset = avatars[random[0] % avatars.length];
      setAvatar(preset.id);
      setName(preset.nickname);
      const greetingRandom = new Uint32Array(1);
      crypto.getRandomValues(greetingRandom);
      setGreeting(greetings[greetingRandom[0] % greetings.length]);
      identityInitialized.current = true;
    }
    const abort = new AbortController();
    fetch("/api/geo", { cache: "no-store", signal: abort.signal })
      .then((response) => response.ok ? response.json<{ suggestion?: string }>() : null)
      .then((body) => { if (body?.suggestion && !locationRemoved.current) setLocation(body.suggestion); })
      .catch(() => {});
    return () => abort.abort();
  }, []);

  useEffect(() => {
    if (detail === null) return;
    function closeOutside(event: PointerEvent) {
      const target = event.target;
      if (target instanceof Node && !settings.current?.contains(target)) setDetail(null);
      if (target instanceof Element && target.closest(".composer-line")) setDetail(null);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [detail]);

  function chooseAvatar(value: string | null) {
    uploadAttempt.current += 1;
    if (fileInput.current) fileInput.current.value = "";
    setImage(null);
    setImageLoading(false);
    setAvatar(value);
    const preset = avatars.find((option) => option.id === value);
    if (preset && !nameCustomized.current) setName(preset.nickname);
    setFormError("");
  }

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const attempt = ++uploadAttempt.current;
    setImageLoading(true);
    setFormError("");
    try {
      const data = await avatarImage(file);
      if (attempt !== uploadAttempt.current) return;
      setImage(data);
      setAvatar(null);
    } catch (error) {
      if (attempt === uploadAttempt.current) {
        event.target.value = "";
        setFormError(error instanceof Error ? error.message : "头像无法打开。");
      }
    } finally {
      if (attempt === uploadAttempt.current) setImageLoading(false);
    }
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = message.trim() || greeting;
    if (!content || sending || imageLoading) return;
    setSending(true);
    setStatus("");
    setFormError("");
    draftId.current ??= crypto.randomUUID();
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId: draftId.current, name, message: content, location, avatar, avatarImage: image }),
      });
      const result = await response.json<{ error?: string; item?: GuestMessage }>();
      if (!response.ok || !result.item) throw new Error(result.error ?? "发布失败，请重试。");
      const entry: GuestMessage = result.item;
      ++listStarted.current;
      setLoading(false);
      scrollUpdate.current = "bottom";
      setItems((previous) => [...previous.filter((item) => item.id !== entry.id), entry].sort((first, second) => first.id - second.id));
      setMessage("");
      draftId.current = null;
      setDetail(null);
      setStatus("留言已公开。");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "发布失败，请重试。");
    } finally {
      setSending(false);
    }
  }

  function askDeleteKey(entry: GuestMessage) {
    setDeleteTarget(entry);
    setDeleteKey("");
    setDeleteError("");
    if (!deleteDialog.current?.open) deleteDialog.current?.showModal();
  }

  async function removeMessage(entry: GuestMessage, key?: string) {
    if (deleting) return;
    if (!entry.isOwn && key === undefined) {
      askDeleteKey(entry);
      return;
    }
    setDeleting(true);
    setDeleteError("");
    try {
      const response = await fetch("/api/messages/" + entry.id, {
        method: "DELETE",
        headers: key === undefined ? {} : { "X-Delete-Key": key },
      });
      const result = await response.json<{ error?: string; requiresKey?: boolean }>();
      if (result.requiresKey && key === undefined) {
        askDeleteKey(entry);
        return;
      }
      if (!response.ok) throw new Error(result.error ?? "删除失败，请重试。");
      setItems((current) => current.filter((item) => item.id !== entry.id));
      deleteDialog.current?.close();
      setDeleteKey("");
      setDeleteTarget(null);
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "删除失败，请重试。");
    } finally {
      setDeleting(false);
    }
  }

  function toggleDetail(nextDetail: Detail) {
    setDetail((current) => current === nextDetail ? null : nextDetail);
  }

  const avatarLabel = image ? "上传的头像" : avatars.find((option) => option.id === avatar)?.name ?? "默认头像";
  const displayName = name.trim() || "匿名访客";

  return (
    <aside id="guestbook" className="guestbook" aria-labelledby="guestbook-title">
      <div className="guestbook-header">
        <h2 className="section-title" id="guestbook-title">留言板</h2>
        <div className="guest-tools">
          <button type="button" className="text-button" onClick={() => void refresh()} disabled={loading}>刷新</button>

        </div>
      </div>

      <div className="guest-feed" ref={feed} role="region" aria-label="公开留言" tabIndex={0}>
        {next && !loading && !listError && <button type="button" className="secondary-button" onClick={() => void refresh(next)}>加载更早的留言</button>}
        {items.length > 0 && <ul className="message-list">{items.map((entry) => <MessageEntry key={entry.id} entry={entry} onDelete={removeMessage} isPending={deleting} />)}</ul>}
        {loading && <p className="empty-state" role="status">加载中…</p>}
        {listError && <p className="form-error" role="alert">{listError}</p>}
        {!loading && !listError && items.length === 0 && <p className="guest-empty">还没有留言。</p>}
      </div>

      {deleteError && !deleteDialog.current?.open && <p className="form-error" role="alert">{deleteError}</p>}
      <dialog ref={deleteDialog} className="delete-dialog" aria-labelledby="delete-title"
        onCancel={(event) => { if (deleting) event.preventDefault(); }}
        onClose={() => { setDeleteKey(""); setDeleteError(""); }}>
        <form onSubmit={(event) => {
          event.preventDefault();
          if (deleteTarget) void removeMessage(deleteTarget, deleteKey);
        }}>
          <h3 id="delete-title">删除留言</h3>
          <p>这条留言来自其他 IP，请输入删除密钥。</p>
          <label htmlFor="delete-key">密钥</label>
          <input id="delete-key" type="password" value={deleteKey} autoComplete="off"
            onChange={(event) => setDeleteKey(event.target.value)} required disabled={deleting} />
          {deleteError && <p className="form-error" role="alert">{deleteError}</p>}
          <div className="delete-actions">
            <button type="button" className="text-button" disabled={deleting} onClick={() => deleteDialog.current?.close()}>取消</button>
            <button type="submit" className="secondary-button" disabled={!deleteKey || deleting}>{deleting ? "删除中…" : "删除"}</button>
          </div>
        </form>
      </dialog>

      <form className="guest-composer" onSubmit={send}>
        {status && <p className="visually-hidden" role="status">{status}</p>}
        {formError && <p className="form-error" role="alert">{formError}</p>}
        <fieldset
          className="composer-fieldset"
          ref={settings}
          disabled={sending}
          onBlur={(event) => {
            const next = event.relatedTarget;
            if (!(next instanceof Node) || !event.currentTarget.contains(next) ||
                (next instanceof Element && Boolean(next.closest(".composer-line")))) setDetail(null);
          }}
          onKeyDown={(event) => { if (event.key === "Escape") setDetail(null); }}
        >
          <div className="composer-options" aria-label="留言资料" role="group">
            <button
              className="option-chip profile-avatar"
              type="button"
              title={avatarLabel}
              aria-label={"头像：" + avatarLabel}
              aria-expanded={detail === "avatar"}
              aria-controls="guest-avatar-options"
              onClick={() => toggleDetail("avatar")}
            >
              <AvatarBadge avatar={image ? "data:image/png;base64," + image : avatar} />
            </button>
            <button
              className="option-chip"
              type="button"
              aria-label={"昵称：" + displayName}
              title={displayName}
              aria-expanded={detail === "name"}
              aria-controls="guest-name-options"
              onClick={() => toggleDetail("name")}
            >
              {displayName}
            </button>
            {location && (
              <span className="profile-location">
                <span>{location}</span>
                <button
                  type="button"
                  aria-label="删除地点"
                  title="删除地点"
                  onClick={() => { locationRemoved.current = true; setLocation(""); }}
                >
                  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 3 6 6m0-6-6 6" /></svg>
                </button>
              </span>
            )}
          </div>
          <div className="composer-popover" hidden={detail === null}>
            <div className="composer-option" id="guest-name-options" hidden={detail !== "name"}>
              <input aria-label="昵称" value={name} onChange={(event) => { nameCustomized.current = Boolean(event.target.value.trim()); setName(event.target.value); }} maxLength={limits.name} placeholder="昵称（选填）" />
            </div>
            <div className="composer-option" id="guest-avatar-options" hidden={detail !== "avatar"}>
              <div className="avatar-options" aria-label="头像选项" role="group">
                {avatars.map((option) => <button key={option.id} type="button" aria-label={option.name} aria-pressed={avatar === option.id} onClick={() => chooseAvatar(option.id)}><AvatarBadge avatar={option.id} /></button>)}
                {image && <AvatarBadge avatar={"data:image/png;base64," + image} />}
                <label className="upload-label" htmlFor="guest-avatar">{imageLoading ? "处理中" : image ? "更换图片" : "上传图片"}</label>
                <input ref={fileInput} id="guest-avatar" className="file-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} />
                {image && <button type="button" className="text-button" onClick={() => chooseAvatar(null)}>移除</button>}
              </div>
            </div>

          </div>
          <div className="composer-line">
            <textarea
              id="guest-message"
              aria-label="留言"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={limits.message}
              rows={1}
              placeholder={greeting || "写点什么…"}
            />
            <button className="send-button" type="submit" disabled={(!message.trim() && !greeting) || imageLoading || sending}>
              {sending ? "发送中" : "发送"}
            </button>
          </div>
        </fieldset>
      </form>
    </aside>
  );
}
