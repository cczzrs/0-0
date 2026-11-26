import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "0-0.cc · CONG 的项目门户",
  description: "JK 节点网络、FPGA 结构和相机实验。",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
