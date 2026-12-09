import Image from "next/image";
import Link from "next/link";
import { Pill } from "./Pill";
import type { Item } from "@/lib/data";

const flowDiagrams: Record<string, string> = {
  "SATQuery AI": `
    <svg className="w-full h-24 mx-auto mb-4" viewBox="0 0 200 50" fill="none" stroke="currentColor" stroke-width="1">
      <rect width="200" height="50" rx="5" fill="white/5"/>
      <circle cx="40" cy="25" r="6" fill="currentColor"/>
      <circle cx="80" cy="25" r="6" fill="currentColor"/>
      <circle cx="140" cy="25" r="6" fill="currentColor"/>
      <circle cx="180" cy="25" r="6" fill="currentColor"/>
      <line x1="40" y1="25" x2="80" y2="25" stroke="currentColor"/>
      <line x1="80" y1="25" x2="140" y2="25" stroke="currentColor"/>
      <line x1="140" y1="25" x2="180" y2="25" stroke="currentColor"/>
      <text x="50" y="35" font-family="monospace" font-size="10" fill="current">Sentinel-1/2</text>
      <text x="90" y="35" font-family="monospace" font-size="10" fill="current">Agentic VLM</text>
      <text x="150" y="35" font-family="monospace" font-size="10" fill="current">NDWI & GIS</text>
    </svg>
  `,
  "GraphGuard AI": `
    <svg className="w-full h-24 mx-auto mb-4" viewBox="0 0 200 50" fill="none" stroke="currentColor" stroke-width="1">
      <rect width="200" height="50" rx="5" fill="white/5"/>
      <circle cx="40" cy="25" r="6" fill="currentColor"/>
      <circle cx="80" cy="25" r="6" fill="currentColor"/>
      <circle cx="120" cy="25" r="6" fill="currentColor"/>
      <circle cx="160" cy="25" r="6" fill="currentColor"/>
      <line x1="40" y1="25" x2="80" y2="25" stroke="currentColor"/>
      <line x1="80" y1="25" x2="120" y2="25" stroke="currentColor"/>
      <line x1="120" y1="25" x2="160" y2="25" stroke="currentColor"/>
      <text x="50" y="35" font-family="monospace" font-size="10" flowText="true" fill="current">Stream</text>
      <text x="90" y="35" font-family="monospace" font-size="10" flowText="true" fill="current">GAT+LSTM</text>
      <text x="130" y="35" font-family="monospace" font-size="10" flowText="true" fill="current">Memgraph</text>
      <text x="170" y="35" font-family="monospace" font-size="10" fill="current">50-100 TPS</text>
    </svg>
  `,
  "Customer Churn": `
    <svg className="w-full h-24 mx-auto mb-4" viewBox="0 0 200 50" fill="none" stroke="currentColor" stroke-width="1">
      <rect width="200" height="50" rx="5" fill="white/5"/>
      <circle cx="40" cy="25" r="6" fill="currentColor"/>
      <circle cx="80" cy="25" r="6" fill="currentColor"/>
      <circle cx="120" cy="25" r="6" fill="currentColor"/>
      <circle cx="160" cy="25" r="6" fill="currentColor"/>
      <line x1="40" y1="25" x2="80" y2="25" stroke="currentColor"/>
      <line x1="80" y1="25" x2="120" y2="25" stroke="currentColor"/>
      <line x1="120" y1="25" x2="160" y2="25" stroke="currentColor"/>
      <text x="50" y="35" font-family="monospace" font-size="10" fill="current">1.8M+ Events</text>
      <text x="90" y="35" font-family="monospace" font-size="10" fill="current">XGBoost + SHAP</text>
      <text x="130" y="35" font-family="monospace" font-size="10" fill="current">FastAPI & Streamlit</text>
      <text x="170" y="35" font-family="monospace" font-size="10" fill="current">0.86 ROC-AUC</text>
    </svg>
  `,
};

export function ProjectCard({ item }: { item: Item }) {
  const diagram = flowDiagrams[item.title] || "";

  return (
    <article
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-card p-6 transition-all duration-200 hover:-translate-y-2 hover:border-white/25 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 bg-gradient-to-br from-black/30 to-transparent p-4 rounded-tl-2xl rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {diagram}
      </div>

      <div className="flex flex-col h-full relative z-10">
        <div className="flex items-center justify-between mb-3">
          <Pill tone="category">{item.category}</Pill>
          {item.meta && (
            <span className="text-xs monospace text-muted/60">
              {item.meta}
            </span>
          )}
        </div>

        <h3 className="mt-2 font-serif text-xl leading-snug">{item.title}</h3>

        <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-1">
          {item.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <li key={t}>
              <span className="monospace rounded-full border border-white/10 px-2 py-0.5 text-xs font-mono text-fg/70">
                {t}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex gap-2">
          <Link
            href={`/project/${item.title.toLowerCase().replace(/\s+/g, "-")}`}
            className="flex-1 text-sm monospace text-fg/80 transition hover:text-fg"
          >
            GitHub
          </Link>
          <Link
            href={`/project/${item.title.toLowerCase().replace(/\s+/g, "-")}`}
            className="flex-1 text-sm monospace text-fg/80 border border-white/10 rounded px-2 py-1 transition hover:border-white/25"
          >
            Architecture
          </Link>
        </div>
      </div>
    </article>
  );
}
