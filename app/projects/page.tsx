import type { Metadata } from "next";
import { extraProjects, flagship, ventures } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = { title: "Projects — Girish Mahajan" };

export default function ProjectsPage() {
  const all = [...flagship, ...extraProjects, ...ventures];
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h1 className="font-serif text-5xl sm:text-6xl">All <em className="italic">projects</em></h1>
      <p className="mt-5 max-w-2xl text-muted">
        Research systems, analytics pipelines and commercial platforms I&apos;ve designed and shipped.
      </p>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {all.map((p) => <ProjectCard key={p.title} item={p} />)}
      </div>
    </section>
  );
}
