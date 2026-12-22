import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../content";
import { Tags } from "../../cards";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="wrap page">
      <Link className="blue" href="/projects">← 전체 프로젝트</Link>
      <div className="split">
        <div>
          <div className={"thumb " + project.art} />
          <Tags stack={project.stack} />
        </div>
        <div>
          <small>BACKEND　/　예시 프로젝트</small>
          <h1>{project.name}</h1>
          <p>{project.description}</p>
          <div className="line"><b>문제</b>{project.problem}</div>
          <h3>해결 방법</h3>
          <p>{project.solution}</p>
          <div className="line"><b>API</b><code>{project.api}</code></div>
        </div>
      </div>
    </article>
  );
}
