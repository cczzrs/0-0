"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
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

export function Guestbook() {
  const [items, setItems] = useState<GuestMessage[]>([]);
  const [next, setNext] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [location, setLocation] = useState("");
  const [suggested, setSuggested] = useState("");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [formError, setFormError] = useState("");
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
      setItems((previous) => before ? [...previous, ...data.items.filter((item) => !previous.some((entry) => item.id === entry.id))] : data.items);
      setNext(data.next);
    } catch (error) {
      if (attempt === listStarted.current) setListError((error as Error).message);
    } finally {
      if (attempt === listStarted.current) setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
    const abort = new AbortController();
    fetch("/api/geo", { cache: "no-store", signal: abort.signal })
      .then((response) => response.ok ? response.json<{ suggestion?: string }>() : null)
      .then((body) => { if (body?.suggestion) setSuggested(body.suggestion); })
      .catch(() => {});
    return () => abort.abort();
  }, []);

  function chooseAvatar(value: string | null) {
    uploadAttempt.current += 1;
    if (fileInput.current) fileInput.current.value = "";
    setImage(null);
    setImageLoading(false);
    setAvatar(value);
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
    if (!message.trim() || sending || imageLoading) return;
    setSending(true);
    setStatus("");
    setFormError("");
    draftId.current ??= crypto.randomUUID();
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId: draftId.current, name, message, location, avatar, avatarImage: image }),
      });
      const result = await response.json<{ error?: string; item?: GuestMessage }>();
      if (!response.ok || !result.item) throw new Error(result.error ?? "发布失败，请重试。");
      const entry: GuestMessage = result.item;
      ++listStarted.current;
      setLoading(false);
      setItems((previous) => [entry, ...previous.filter((item) => item.id !== entry.id)]);
      setMessage("");
      draftId.current = null;
      setStatus("留言已公开。");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "发布失败，请重试。");
    } finally {
      setSending(false);
    }
  }

  return (
    <aside id="guestbook" className="guestbook" aria-labelledby="guestbook-title">
      <div className="guestbook-heading">
        <div className="section-header"><h2 id="guestbook-title">留言板</h2><span className="open-label"><i></i> 公开留言</span></div>
        <p>说点什么吧。免登录，提交后立即公开。</p>
      </div>
      <form className="guest-form" onSubmit={send}>
        <fieldset disabled={sending}>
          <div className="field">
            <label htmlFor="guest-message">留言</label>
            <textarea id="guest-message" value={message} onChange={(event) => setMessage(event.target.value)} required maxLength={limits.message} rows={4} placeholder="写下你的留言…" />
            <span className="counter">{message.length}/{limits.message}</span>
          </div>
          <div className="field">
            <label htmlFor="guest-name">昵称 <span>选填</span></label>
            <input id="guest-name" value={name} onChange={(event) => setName(event.target.value)} maxLength={limits.name} placeholder="匿名访客" />
          </div>
          <div className="field">
            <label htmlFor="guest-location">地点 <span>选填</span></label>
            <div className="location-input">
              <input id="guest-location" value={location} onChange={(event) => setLocation(event.target.value)} maxLength={limits.location} placeholder="城市或地区" />
              {location && <button type="button" className="text-button" onClick={() => setLocation("")}>清除</button>}
            </div>
            {suggested && !location && <button type="button" className="location-suggestion" onClick={() => setLocation(suggested)}>采用建议地点 · {suggested}</button>}
          </div>
          <div className="field">
            <div className="avatar-label"><span>头像 <span className="optional">选填</span></span>{image && <button type="button" className="text-button" onClick={() => chooseAvatar(null)}>移除图片</button>}</div>
            <div className="avatar-options" aria-label="头像选项" role="group">
              {avatars.map((option) => <button key={option.id} type="button" aria-label={option.name} aria-pressed={avatar === option.id} onClick={() => chooseAvatar(avatar === option.id ? null : option.id)}><AvatarBadge avatar={option.id} /></button>)}
              {image && <AvatarBadge avatar={"data:image/png;base64," + image} />}
              <label className="upload-label" htmlFor="guest-avatar">{imageLoading ? "处理中" : image ? "更换" : "上传图片"}</label>
              <input ref={fileInput} id="guest-avatar" className="file-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} />
            </div>
          </div>
          <button className="primary-button" type="submit" disabled={!message.trim() || imageLoading || sending}>{sending ? "发布中…" : "发布留言"}</button>
        </fieldset>
        {formError && <p className="form-error" role="alert">{formError}</p>}
        {status && <p className="form-success" role="status">{status}</p>}
      </form>
      <section className="public-messages" aria-labelledby="history-title">
        <div className="history-heading"><h3 id="history-title">最新留言</h3><button type="button" className="text-button" onClick={() => void refresh()} disabled={loading}>刷新</button></div>
        {items.length > 0 && <ul className="message-list">{items.map((entry) => <MessageEntry key={entry.id} entry={entry} />)}</ul>}
        {loading && <p className="empty-state" role="status">加载中…</p>}
        {listError && <p className="form-error" role="alert">{listError} <button type="button" className="text-button" onClick={() => void refresh(next ?? undefined)}>重试</button></p>}
        {!loading && !listError && items.length === 0 && <p className="empty-state">还没有留言，欢迎写下第一条。</p>}
        {next && !loading && !listError && <button type="button" className="secondary-button" onClick={() => void refresh(next)}>加载更早的留言</button>}
      </section>
    </aside>
  );
}
