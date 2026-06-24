import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "毛孩子浴室 | 宠物洗护预约",
  description: "温和洗护、透明护理、当日可约的宠物洗护预约页面。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
