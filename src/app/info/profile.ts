import { intro } from "../content";

export const name = "김주희";
export const about = intro;

type RecordItem = { date: string; title: string; detail: string };

export const education: RecordItem[] = [
  { date: "2025.03~", title: "한양대학교", detail: "정보시스템학과 재학" },
];

export const certificates: RecordItem[] = [
  { date: "2026.8", title: "SQLD", detail: "한국데이터산업진흥원" },
];

export const skills = ["Java", "MySQL", "Git"];

// 학력과 같은 형식으로 추가하면 수상 및 어학 카드가 나타납니다.
export const awards: RecordItem[] = [];
export const languages: RecordItem[] = [];

export const experience = [
  { date: "2026.12", title: "해커톤" },
];
