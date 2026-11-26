"use client";

import { useEffect, useState } from "react";
import { loadMessages, MessageEntry } from "./messages";
import type { GuestMessage } from "@/lib/guestbook";

export function Moderator() {
  const [items, setItems] = useState<GuestMessage[]>([]);
  const [next, setNext] = useState<number | null>(null);
  const [pending, setPending] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function refresh(before?: number) {
    setLoading(true);
    setError("");
    try {
      const result = await loadMessages("/api/moderation", before);
      setItems((current) => before ? [...current, ...result.items] : result.items);
      setNext(result.next);
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void refresh(); }, []);

  async function moderate(entry: GuestMessage) {
    if (pending !== null) return;
    setPending(entry.id);
    setError("");
    try {
      const response = await fetch("/api/moderation/" + entry.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hidden: !entry.hidden }),
      });
      const outcome = await response.json<{ error?: string; item?: GuestMessage }>();
      if (!response.ok || !outcome.item) throw new Error(outcome.error ?? "操作失败，请重试。");
      const updated = outcome.item;
      setItems((current) => current.map((item) => item.id === entry.id ? updated : item));
    } catch (failure) {
      setError((failure as Error).message);
    } finally {
      setPending(null);
    }
  }

  return <section className="moderator" aria-label="留言列表">
    <div className="history-heading"><h2>全部留言</h2><button className="text-button" onClick={() => void refresh()} disabled={loading}>刷新</button></div>
    {items.length > 0 && <ul className="message-list">{items.map((entry) => <MessageEntry key={entry.id} entry={entry} onModerate={moderate} isPending={pending !== null} />)}</ul>}
    {loading && <p className="empty-state" role="status">加载中…</p>}
    {error && <p className="form-error" role="alert">{error}</p>}
    {!loading && !error && items.length === 0 && <p className="empty-state">还没有留言。</p>}
    {next !== null && !loading && <button className="secondary-button" onClick={() => void refresh(next)}>加载更早的留言</button>}
  </section>;
}
