import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, X } from "lucide-react";
import {
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  type CaseStudy,
  isSafeHttpOrMailtoUrl,
} from "../data/portfolio";

export function CaseStudyExplorer() {
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const openStudy = (study: CaseStudy, trigger: HTMLButtonElement | null) => {
    lastTriggerRef.current = trigger;
    setActiveStudy(study);
  };

  const closeStudy = () => {
    setActiveStudy(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!activeStudy) return;
    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeStudy();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeStudy]);

  return (
    <section id="projects" className="section-band">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">01 · Featured Projects</p>
            <h2 className="section-h2">Selected Systems &amp; Analytics Work</h2>
          </div>
          <p className="lede">
            Four flagship builds spanning predictive analytics, geospatial verification, real-time
            fraud inference, and commercial operations software.
          </p>
        </div>

        <div className="case-grid">
          {FEATURED_PROJECTS.map((study) => (
            <article key={study.id} className="case-card">
              <div className="case-card-media">
                <img src={study.image} alt={study.imageAlt} loading="lazy" />
              </div>

              <div className="case-card-body">
                <div className="case-meta-row">
                  <h3 className="section-h3">{study.title}</h3>
                  {study.year && <span className="small-meta">{study.year}</span>}
                </div>

                <div className="case-metric-highlight">{study.headlineMetric}</div>

                <p className="case-summary-line">{study.summary}</p>

                <div className="tag-row">
                  {study.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="case-card-footer">
                  <button
                    type="button"
                    className="btn btn--sm btn--primary"
                    onClick={(e) => openStudy(study, e.currentTarget)}
                  >
                    <span>View Details</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>

                  {study.repoUrl && isSafeHttpOrMailtoUrl(study.repoUrl) && (
                    <a
                      href={study.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                      style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
                    >
                      <span>GitHub Repo</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="more-projects-wrap no-print">
          <button
            type="button"
            className="accordion-trigger more-projects-toggle"
            aria-expanded={moreOpen}
            aria-controls="more-projects-panel"
            onClick={() => setMoreOpen((prev) => !prev)}
          >
            <div>
              <span className="mono" style={{ fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                More Projects ({MORE_PROJECTS.length})
              </span>
              <div className="small-meta" style={{ marginTop: "2px" }}>
                ilabs · CreatorHub · MockInterviewer · Digital Complaint Box
              </div>
            </div>
            {moreOpen ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
          </button>

          {moreOpen && (
            <div id="more-projects-panel" className="more-projects-list">
              {MORE_PROJECTS.map((project) => (
                <div key={project.id} className="more-project-row">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "10px" }}>
                      <strong style={{ fontSize: "1.08rem" }}>{project.title}</strong>
                      {project.year && <span className="small-meta">{project.year}</span>}
                    </div>
                    <p style={{ margin: "4px 0 8px", color: "var(--ink-2)", fontSize: "0.94rem" }}>
                      {project.summary}
                    </p>
                    <div className="tag-row">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn--sm"
                    style={{ flexShrink: 0 }}
                    onClick={(e) => openStudy(project, e.currentTarget)}
                  >
                    <span>View Details</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {activeStudy && (
        <div
          className="modal-backdrop no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="study-drawer-title"
          onClick={closeStudy}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "12px",
                paddingBottom: "16px",
                borderBottom: "var(--rule)",
                marginBottom: "20px",
              }}
            >
              <div>
                <p className="eyebrow" style={{ marginBottom: "6px" }}>
                  {activeStudy.track}
                  {activeStudy.year ? ` · ${activeStudy.year}` : ""}
                </p>
                <h2 id="study-drawer-title" className="section-h2" style={{ fontSize: "1.95rem" }}>
                  {activeStudy.title}
                </h2>
                <div className="case-metric-highlight" style={{ marginTop: "6px" }}>
                  {activeStudy.headlineMetric}
                </div>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="btn btn--sm"
                aria-label="Close project details"
                onClick={closeStudy}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <img
              src={activeStudy.image}
              alt={activeStudy.imageAlt}
              style={{
                width: "100%",
                aspectRatio: "16 / 9",
                objectFit: "cover",
                border: "var(--rule)",
                marginBottom: "20px",
              }}
            />

            <div className="drawer-pmpa-list">
              <div className="drawer-pmpa-item">
                <div className="pmpa-label">Problem</div>
                <p className="pmpa-text">{activeStudy.pmpa.problem}</p>
              </div>
              <div className="drawer-pmpa-item">
                <div className="pmpa-label">Method</div>
                <p className="pmpa-text">{activeStudy.pmpa.method}</p>
              </div>
              <div className="drawer-pmpa-item">
                <div className="pmpa-label">Proof</div>
                <p className="pmpa-text">{activeStudy.pmpa.proof}</p>
              </div>
              <div className="drawer-pmpa-item">
                <div className="pmpa-label">Action</div>
                <p className="pmpa-text">{activeStudy.pmpa.action}</p>
              </div>
            </div>

            <div style={{ margin: "20px 0" }}>
              <div className="pmpa-label" style={{ marginBottom: "8px" }}>
                Core Stack
              </div>
              <div className="tag-row">
                {activeStudy.stack.map((tech) => (
                  <span key={tech} className="tag-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "space-between", alignItems: "center", paddingTop: "14px", borderTop: "var(--rule-soft-line)" }}>
              {activeStudy.repoUrl && isSafeHttpOrMailtoUrl(activeStudy.repoUrl) ? (
                <a
                  href={activeStudy.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <span />
              )}

              <button type="button" className="btn" onClick={closeStudy}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
