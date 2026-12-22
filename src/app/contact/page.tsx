"use client";

import { useState } from "react";
import { email } from "../content";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.prompt("이메일 주소를 복사하세요", email);
    }
  }

  return (
    <div className="sky">
      <section className="wrap contact">
        <small>CONTACT</small>
        <h1>함께 이야기해요<span className="blue">.</span></h1>
        {email && <h2>{email}</h2>}
        <div className="actions">
          {email && (
            <>
              <a className="pill primary" href={"mailto:" + email}>이메일 보내기 ↗</a>
              <button className="pill" onClick={copy}>{copied ? "복사 완료" : "주소 복사"}</button>
            </>
          )}
          <a className={email ? "pill" : "pill primary"} href="https://github.com/skyrion0218-ship-it" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </section>
    </div>
  );
}
