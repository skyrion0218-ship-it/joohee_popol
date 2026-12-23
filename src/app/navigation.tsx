"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { projects } from "./content";

const pages = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/info", label: "Resume" },
  { href: "/contact", label: "Contact" },
];
const details = projects.map(p => ({ href: "/projects/" + p.slug, label: p.name }));

export default function Navigation({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const detail = details.some(p => p.href === path);
  const items = detail ? details : pages;
  const i = Math.max(0, items.findIndex(p => p.href === path));
  const prev = items[(i + items.length - 1) % items.length];
  const next = items[(i + 1) % items.length];

  useEffect(() => {
    let start: Touch | undefined;
    function key(e: KeyboardEvent) {
      if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
      if (e.key === "ArrowRight") router.push(next.href);
      if (e.key === "ArrowLeft") router.push(prev.href);
    }
    function begin(e: TouchEvent) {
      start = e.touches.length === 1 ? e.touches[0] : undefined;
    }
    function end(e: TouchEvent) {
      if (!start) return;
      const touch = e.changedTouches[0];
      const dx = touch.clientX - start.clientX;
      const dy = touch.clientY - start.clientY;
      start = undefined;
      if (Math.abs(dx) > Math.max(75, Math.abs(dy) * 2)) {
        router.push(dx < 0 ? next.href : prev.href);
      }
    }
    window.addEventListener("keydown", key);
    window.addEventListener("touchstart", begin);
    window.addEventListener("touchend", end);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("touchstart", begin);
      window.removeEventListener("touchend", end);
    };
  }, [prev, next, router]);

  return (
    <>
      <header>
        <nav className="wrap" aria-label="주요 메뉴">
          {pages.map(p => (
            <Link key={p.href} href={p.href} aria-current={p.href === (detail ? "/projects" : path) ? "page" : undefined}>
              {p.label}{p.href === "/contact" && " ↗"}
            </Link>
          ))}
        </nav>
      </header>
      <main>{children}</main>
      <footer className="wrap">
        <Link href={prev.href}>← {detail ? "이전 프로젝트" : prev.label}</Link>
        <span>0{i + 1} / 0{items.length}</span>
        <Link href={next.href}>{detail ? "다음 프로젝트" : next.label} →</Link>
      </footer>
    </>
  );
}
