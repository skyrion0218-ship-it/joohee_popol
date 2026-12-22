import Link from "next/link";
import { Tags } from "../cards";
import { intro, projects } from "../content";

export default function Info() {
  return (
    <section className="wrap page">
      <small>INFO</small>
      <h1>김주희<span className="blue">.</span></h1>
      <p>{intro}</p>
      <div className="split">
        <div>
          <h3>기술 스택 <small>예시</small></h3>
          <Tags stack={["Java", "Spring Boot", "JPA", "MySQL", "Redis", "Git"]} />
        </div>
        <div>
          <h3>연도별 경험 <small>예시</small></h3>
          {[...projects].sort((a,b) => b.year - a.year).map(p => (
            <div className="line" key={p.slug}>
              <b>{p.year}</b>
              <Link href={"/projects/" + p.slug}>{p.name} · {p.role} ↗</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
