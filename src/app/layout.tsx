import type { Metadata } from "next";
import Navigation from "./navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "김주희 · Backend Developer",
  description: "백엔드 개발자 김주희의 프로젝트와 API 설계, 문제 해결 과정을 소개합니다.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Navigation>{children}</Navigation>
      </body>
    </html>
  );
}
