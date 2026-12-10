import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joohee Kim — Portfolio",
  description: "김주희의 포트폴리오. 생각을 경험으로 만드는 디자이너입니다.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
