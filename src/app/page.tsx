import Link from "next/link";
import Cards from "./cards";
import { email, intro } from "./content";

export default function Home() {
  return (
    <>
      <div className="sky">
        <div className="wrap hero">
          <div>
            <small>BACKEND DEVELOPER</small>
            <h1>안녕하세요,<br /><span className="blue">김주희</span>입니다.</h1>
            <p>{intro}</p>
            <div className="actions">
              <Link className="pill primary" href="/projects">프로젝트 보기 →</Link>
              {email ? <a href={"mailto:" + email}>✉　{email}</a> : <Link href="/contact">Contact ↗</Link>}
            </div>
          </div>
          <div className="cloud" aria-hidden="true" />
        </div>
      </div>
      <section className="wrap">
        <div className="row">
          <h2><span className="blue">✱</span> Selected Projects</h2>
          <Link href="/projects">전체 보기 ↗</Link>
        </div>
        <Cards />
      </section>
    </>
  );
}
