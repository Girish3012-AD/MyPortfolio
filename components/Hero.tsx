import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/data";
import { CtaLink } from "./Navbar";
import { Pill } from "./Pill";

export function Hero() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl py-24 px-5 md:py-32 lg:py-40 bg-bg card border border-border"
    >
      <div className="max-w-6xl grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
        <div>
          <p className="text-xs tracking-wide hero-text uppercase mb-4">
            {site.eyebrow}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-tight italic hero-text">
            {site.headline.before} <em className="italic">{site.headline.italic}</em>
          </h1>
          <p className="mt-6 text-base leading-relaxed hero-text">
            {site.bio}
          </p>
          <div className="mt-8 flex gap-3">
            <CtaLink href="/contact">Let's Talk →</CtaLink>
            <Link
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-cta px-4 py-2.5 text-sm font-medium text-ctafg transition hover:opacity-85"
            >
              Download Resume
            </Link>
          </div>
        </div>

        <aside
          className="relative rounded-2xl border border-border bg-card p-6 vignette-shadow portrait-card"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl mb-6">
            <Image
              src="/headshot.jpg"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 400px, 90vw"
              className="object-cover rounded-xl transition-opacity duration-300"
            />
          </div>
          <div>
            <h2 className="font-serif text-2xl mb-2">{site.name}</h2>
            <p className="text-sm mb-1">Data Science · GenAI · Analytics</p>
            <p className="text-xs uppercase tracking-wider mb-4">
              Open to 2027 Internships & Roles
            </p>
            <p className="text-xs muted">
              Co-Founder @ ilabs
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}