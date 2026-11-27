export const avatars = [
  { id: "wave", name: "蓝鲸", nickname: "波波鲸" },
  { id: "spark", name: "狐狸", nickname: "星星狐" },
  { id: "orbit", name: "猫头鹰", nickname: "圆圆鸮" },
  { id: "sprout", name: "兔子", nickname: "芽芽兔" },
  { id: "moon", name: "猫咪", nickname: "月月猫" },
] as const;

export const limits = { message: 600, name: 32, location: 80, avatarBytes: 112 * 1024 };

export type GuestMessage = {
  id: number;
  message: string;
  name: string | null;
  location: string | null;
  avatar: string | null;
  createdAt: string;
  isOwn?: boolean;
};
