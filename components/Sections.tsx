import Link from "next/link";
import { flagship, ventures } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";

export function Venture() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="max-w-3xl font-serif text-4xl leading-tight sm:text-5xl italic">
        i Labs — <em className="italic">practical systems</em> for real businesses
      </h2>
      <p className="mt-5 max-w-2xl leading-relaxed muted">
        Co-founded i Labs to turn messy manual workflows into reliable commercial software and operational platforms for local businesses and industrial clients.
      </p>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ventures.map((v) => <ProjectCard key={v.title} item={v} />)}
      </div>
    </section>
  );
}

export function Flagship() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
          Selected work — <em className="italic">flagship systems</em> built
        </h2>
        <Link
          href="/projects"
          className="inline-flex shrink-0 items-center justify-center rounded-full border-border px-5 py-2.5 text-sm transition hover:border-muted"
        >
          View All Projects →
        </Link>
      </div>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {flagship.map((p) => <ProjectCard key={p.title} item={p} />)}
      </div>
    </section>
  );
}