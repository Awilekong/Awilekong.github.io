import type { Metadata } from "next";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import LockedResume from "./LockedResume";
import "./resume.css";

const title = "中文简历 | 张鹏伟";
const description = "请输入访问密码查看中文简历。";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false, noarchive: true },
  formatDetection: { email: false, telephone: false, address: false },
  alternates: { canonical: "/cv/zh/" },
  openGraph: { title, description, url: "/cv/zh/", type: "profile", locale: "zh_CN", images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function ChineseResume() {
  return <LockedResume />;
}
