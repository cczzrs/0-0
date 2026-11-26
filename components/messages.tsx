"use client";

import { useEffect, useState } from "react";
import { AvatarBadge } from "./avatar-badge";
import type { GuestMessage } from "@/lib/guestbook";

const formatDate = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
});

type EntryProps = { entry: GuestMessage; onModerate?: (entry: GuestMessage) => void; isPending?: boolean };

export function MessageEntry({ entry, onModerate, isPending }: EntryProps) {
  const [date, setDate] = useState("");
  useEffect(() => setDate(formatDate.format(new Date(entry.createdAt))), [entry.createdAt]);
  return (
    <li className="message-entry">
      <AvatarBadge avatar={entry.avatar} />
      <div className="message-main">
        <div className="message-meta">
          <strong>{entry.name || "匿名访客"}</strong>
          {entry.hidden && <span className="message-hidden">已隐藏</span>}
          {onModerate && <button type="button" className="text-button moderate-button" disabled={isPending} onClick={() => onModerate(entry)}>{entry.hidden ? "恢复" : "隐藏"}</button>}
        </div>
        <div className="message-secondary">
          <time dateTime={entry.createdAt}>{date || entry.createdAt.slice(0, 10)}</time>
          {entry.location && <span>{entry.location}</span>}
        </div>
        <p>{entry.message}</p>
      </div>
    </li>
  );
}

export async function loadMessages(path: string, before?: number | null) {
  const response = await fetch(before ? path + "?before=" + before : path, { cache: "no-store" });
  if (!response.ok) throw new Error("留言加载失败，请重试。");
  return response.json() as Promise<{ items: GuestMessage[]; next: number | null }>;
}
