import { avatars } from "@/lib/guestbook";

export function AvatarBadge({ avatar }: { avatar?: string | null }) {
  const preset = avatars.find((item) => item.id === avatar);
  if (avatar?.startsWith("/api/avatar/") || avatar?.startsWith("data:image/png;base64,")) {
    // The server converts the message's bounded raster upload into a same-origin image response.
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt="" className="avatar-badge" width="34" height="34" src={avatar} />;
  }
  return <span aria-hidden="true" className="avatar-badge" data-avatar={preset?.id}>{preset?.symbol ?? "○"}</span>;
}
