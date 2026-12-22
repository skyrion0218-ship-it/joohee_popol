import Link from "next/link";
import { projects } from "./content";

export function Tags({ stack }: { stack: string[] }) {
  return stack.map(tag => <span className="tag" key={tag}>{tag}</span>);
}

export default function Cards() {
  return (
    <div className="cards">
      {projects.map(p => (
        <Link className="card" key={p.slug} href={"/projects/" + p.slug}>
          <div className={"thumb " + p.art} />
          <h3>{p.name} ↗</h3>
          <p>{p.description}</p>
          <Tags stack={p.stack} />
        </Link>
      ))}
    </div>
  );
}
