import { avatars } from "@/lib/guestbook";

const faces = {
  wave: <><path d="M7 25c0-8 7-12 15-10 5 1 9 5 9 10l4-3 3 6-7 2c-3 6-18 7-22 1Z" fill="#8fb3bf" /><path d="m15 14 1-5m-1 2-4-2m5 2 4-2" fill="none" stroke="#4d7788" strokeWidth="2" strokeLinecap="round" /><circle cx="25" cy="23" r="1.5" fill="#243e49" /><path d="M18 30q4 3 8-1" fill="none" stroke="#4d7788" strokeWidth="1.5" /></>,
  spark: <><path d="m9 8 10 6h6l10-6-2 19-11 10L11 27Z" fill="#c7885e" /><path d="m10 10 2 9 5-4m17-5-2 9-5-4" fill="#5b4239" /><path d="m11 24 11 5 11-5-11 11Z" fill="#fff7e9" /><path d="m19 28 3 3 3-3" fill="#3f3532" /><circle cx="16" cy="23" r="1.5" /><circle cx="28" cy="23" r="1.5" /></>,
  orbit: <><path d="m10 10 8 5h8l8-5v17c0 12-24 12-24 0Z" fill="#a9a5b7" /><ellipse cx="16" cy="24" rx="7" ry="8" fill="#f7f5f0" /><ellipse cx="28" cy="24" rx="7" ry="8" fill="#f7f5f0" /><circle cx="17" cy="24" r="2" fill="#373440" /><circle cx="27" cy="24" r="2" fill="#373440" /><path d="m19 29 3 5 3-5" fill="#c4a263" /></>,
  sprout: <><ellipse cx="15" cy="14" rx="5" ry="11" transform="rotate(-14 15 14)" fill="#c6bcb6" /><ellipse cx="28" cy="14" rx="5" ry="11" transform="rotate(14 28 14)" fill="#c6bcb6" /><ellipse cx="15" cy="13" rx="2" ry="7" transform="rotate(-14 15 13)" fill="#ecd0cf" /><ellipse cx="28" cy="13" rx="2" ry="7" transform="rotate(14 28 13)" fill="#ecd0cf" /><ellipse cx="22" cy="29" rx="14" ry="11" fill="#d7cec8" /><circle cx="16" cy="28" r="1.5" /><circle cx="28" cy="28" r="1.5" /><path d="m20 32 2 2 2-2" fill="#9c7775" /></>,
  moon: <><path d="m9 9 12 7h2l12-7-1 21c-4 10-20 10-24 0Z" fill="#8d939b" /><path d="m11 13 2 8 5-4m15-4-2 8-5-4" fill="#d9bdc0" /><circle cx="16" cy="26" r="1.5" /><circle cx="28" cy="26" r="1.5" /><path d="m20 31 2 2 2-2m-2 2v2m-8-4-7-2m7 6-7 1m23-5 7-2m-7 6 7 1" fill="none" stroke="#41464c" strokeWidth="1.3" strokeLinecap="round" /></>,
};

export function AvatarBadge({ avatar }: { avatar?: string | null }) {
  if (avatar?.startsWith("/api/avatar/") || avatar?.startsWith("data:image/png;base64,")) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt="" className="avatar-badge" width="38" height="38" src={avatar} />;
  }
  const preset = avatars.find((item) => item.id === avatar);
  return (
    <svg className="avatar-badge" data-avatar={preset?.id} viewBox="0 0 44 44" aria-hidden="true">
      {preset ? faces[preset.id] : <circle cx="22" cy="22" r="8" fill="#a0a0a5" />}
    </svg>
  );
}
