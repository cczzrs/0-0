export const avatars = [
  { id: "wave", symbol: "≈", name: "波纹" },
  { id: "spark", symbol: "✦", name: "星光" },
  { id: "orbit", symbol: "◉", name: "轨道" },
  { id: "sprout", symbol: "✿", name: "花芽" },
  { id: "moon", symbol: "◒", name: "月相" },
] as const;

export const limits = { message: 600, name: 32, location: 80, avatarBytes: 112 * 1024 };

export type GuestMessage = {
  id: number;
  message: string;
  name: string | null;
  location: string | null;
  avatar: string | null;
  createdAt: string;
  hidden?: boolean;
};
