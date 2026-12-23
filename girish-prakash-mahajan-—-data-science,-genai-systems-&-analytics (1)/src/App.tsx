import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, FileDown, Mail } from "lucide-react";
import { AnalyticsChart } from "./components/AnalyticsChart";
import { AskWidget } from "./components/AskWidget";
import { AuditLogAccordion } from "./components/AuditLogAccordion";
import { CaseStudyExplorer } from "./components/CaseStudyExplorer";
import { CodeViewer } from "./components/CodeViewer";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { downloadSummaryPdf } from "./utils/generateSummaryPdf";
import {
  DEFAULT_THEME_ID,
  isThemeId,
  type ThemeId,
} from "./data/themes";
import {
  FEATURED_PROJECTS,
  PROFILE_LINKS,
  SITE_PROFILE,
  SKILLS_GROUPS,
} from "./data/portfolio";

const OBSERVED_SECTIONS = [
  "projects",
  "churn-demo",
  "skills-education",
  "ask-projects",
  "contact",
];

const THEME_STORAGE_KEY = "portfolio-theme";

function readInitialTheme(): ThemeId {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeId(saved) ? saved : DEFAULT_THEME_ID;
  } catch {
    return DEFAULT_THEME_ID;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState("projects");
  const [deepDiveOpen, setDeepDiveOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeId>(readInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts.
    }
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  const handleDownloadSummary = () => {
    try {
      downloadSummaryPdf();
    } catch {
      window.print();
    }
  };

  return (
    <div id="top">
      {/* Crisp 1-page A4 Recruiter Summary (Print / PDF Only) */}
      <article className="print-only recruiter-pdf-sheet">
        <header className="pdf-header">
          <div>
            <h1 className="pdf-name">{SITE_PROFILE.name}</h1>
            <p className="pdf-tagline">
              {SITE_PROFILE.tagline} · {SITE_PROFILE.role}
            </p>
          </div>
          <div className="pdf-contact">
            <div>
              <a href={`mailto:${SITE_PROFILE.email}`}>{SITE_PROFILE.email}</a>
            </div>
            <div>{SITE_PROFILE.location}</div>
            <div>{SITE_PROFILE.status}</div>
          </div>
        </header>

        <section className="pdf-block">
          <h2 className="pdf-section-title">Summary</h2>
          <p className="pdf-body">{SITE_PROFILE.bio}</p>
        </section>

        <section className="pdf-block">
          <h2 className="pdf-section-title">Education</h2>
          <p className="pdf-body">
            <strong>{SITE_PROFILE.degree}</strong> — {SITE_PROFILE.institution} ({SITE_PROFILE.gradYears})
          </p>
        </section>

        <section className="pdf-block">
          <h2 className="pdf-section-title">Top 4 Featured Projects</h2>
          <table className="pdf-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Key Result</th>
                <th>Overview &amp; Stack</th>
              </tr>
            </thead>
            <tbody>
              {FEATURED_PROJECTS.map((project) => (
                <tr key={project.id}>
                  <td>
                    <strong>{project.title}</strong>
                    {project.year ? ` (${project.year})` : ""}
                  </td>
                  <td>{project.headlineMetric}</td>
                  <td>
                    {project.summary}
                    <br />
                    <span className="pdf-stack">Stack: {project.tags.join(", ")}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="pdf-block">
          <h2 className="pdf-section-title">Core Technical Skills</h2>
          <div className="pdf-skills-grid">
            {SKILLS_GROUPS.map((group) => (
              <div key={group.title}>
                <strong>{group.title}:</strong> {group.items.join(", ")}
              </div>
            ))}
          </div>
        </section>

        <section className="pdf-block pdf-block--last">
          <h2 className="pdf-section-title">Profiles</h2>
          <div className="pdf-links">
            {PROFILE_LINKS.map((link) => (
              <div key={link.id}>
                <strong>{link.label}:</strong>{" "}
                <a href={link.url}>{link.url}</a>
              </div>
            ))}
          </div>
        </section>
      </article>

      <div className="screen-app">
        <Header
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onDownloadSummary={handleDownloadSummary}
          theme={theme}
          onThemeChange={setTheme}
        />

        <main>
          {/* 1. Hero */}
          <section className="hero-band">
            <div className="container">
              <div className="hero-grid">
                <div className="hero-copy">
                  <p className="eyebrow">{SITE_PROFILE.eyebrow}</p>

                  <h1 className="display-h1">{SITE_PROFILE.name}</h1>

                  <p className="hero-tagline">{SITE_PROFILE.tagline}</p>

                  <p className="lede">{SITE_PROFILE.bio}</p>

                  <div className="hero-cta-row">
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={handleDownloadSummary}
                    >
                      <FileDown size={15} aria-hidden="true" />
                      <span>Download PDF Summary</span>
                    </button>

                    <a
                      href={`mailto:${SITE_PROFILE.email}`}
                      className="btn btn--accent"
                    >
                      <Mail size={15} aria-hidden="true" />
                      <span>Email Me</span>
                    </a>
                  </div>

                  <div className="hero-facts-strip">
                    <div className="hero-fact-cell">
                      <div className="hero-fact-num">0.86</div>
                      <div className="small-meta">ROC-AUC · Churn Pipeline</div>
                    </div>
                    <div className="hero-fact-cell">
                      <div className="hero-fact-num">50–100</div>
                      <div className="small-meta">TPS · GraphGuard ONNX</div>
                    </div>
                    <div className="hero-fact-cell">
                      <div className="hero-fact-num">439</div>
                      <div className="small-meta">Passing Tests · SATQuery AI</div>
                    </div>
                  </div>
                </div>

                <div className="hero-media-frame">
                  <img
                    src={SITE_PROFILE.heroImage}
                    alt="Minimal editorial workspace desk"
                  />
                  <div className="hero-caption">
                    <span>{SITE_PROFILE.role}</span>
                    <span>{SITE_PROFILE.status}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Featured Projects + Collapsed More Projects */}
          <CaseStudyExplorer />

          {/* 3. Interactive Churn Demo (Recharts) */}
          <section id="churn-demo" className="section-band section-band--alt">
            <div className="container">
              <div className="section-head">
                <div>
                  <p className="eyebrow">02 · Interactive Churn Demo</p>
                  <h2 className="section-h2">Retention &amp; Risk-Segment Explorer</h2>
                </div>
                <p className="lede">
                  Explore how monthly retention, churn trends, and flagged accounts shift across
                  customer segments.
                </p>
              </div>
              <AnalyticsChart themeId={theme} />
            </div>
          </section>

          {/* 4. Skills & Education Snapshot */}
          <section id="skills-education" className="section-band">
            <div className="container">
              <div className="section-head">
                <div>
                  <p className="eyebrow">03 · Skills &amp; Education</p>
                  <h2 className="section-h2">Foundation &amp; Core Stack</h2>
                </div>
                <p className="lede">
                  Focused on SQL, Python, BI storytelling, and deploying practical ML and GenAI
                  workflows.
                </p>
              </div>

              <div className="skills-edu-grid">
                <div className="panel-box" style={{ background: "var(--paper-2)" }}>
                  <div className="eyebrow" style={{ marginBottom: "10px" }}>
                    Education &amp; Role
                  </div>
                  <h3 className="section-h3" style={{ fontSize: "1.45rem", marginBottom: "6px" }}>
                    {SITE_PROFILE.degree}
                  </h3>
                  <p style={{ margin: "0 0 12px", fontSize: "1.02rem" }}>
                    {SITE_PROFILE.institution} · {SITE_PROFILE.gradYears}
                  </p>
                  <div style={{ borderTop: "var(--rule-soft-line)", paddingTop: "12px" }}>
                    <div className="small-meta" style={{ marginBottom: "4px" }}>
                      Current Venture
                    </div>
                    <div style={{ fontWeight: 500 }}>{SITE_PROFILE.role}</div>
                    <div className="small-meta" style={{ marginTop: "8px" }}>
                      {SITE_PROFILE.location}
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ background: "var(--white)" }}>
                  <div className="eyebrow" style={{ marginBottom: "14px" }}>
                    Core Technical Stack
                  </div>
                  <div className="skills-groups-grid">
                    {SKILLS_GROUPS.map((group) => (
                      <div key={group.title}>
                        <div className="pmpa-label" style={{ marginBottom: "6px" }}>
                          {group.title}
                        </div>
                        <div className="tag-row">
                          {group.items.map((skill) => (
                            <span key={skill} className="tag-chip">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Ask about my projects (Simplified AI Widget) */}
          <AskWidget />

          {/* Collapsed Technical Deep Dive */}
          <section className="section-band section-band--alt deep-dive-section">
            <div className="container">
              <div className="deep-dive-box">
                <button
                  type="button"
                  className="accordion-trigger deep-dive-trigger"
                  aria-expanded={deepDiveOpen}
                  aria-controls="technical-deep-dive-panel"
                  onClick={() => setDeepDiveOpen((prev) => !prev)}
                >
                  <div>
                    <div className="mono" style={{ fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      Technical Deep Dive (Code &amp; Quality Checks)
                    </div>
                    <div className="small-meta" style={{ marginTop: "3px" }}>
                      Expand to inspect SQL/Python snippets and data quality controls
                    </div>
                  </div>
                  {deepDiveOpen ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
                </button>

                {deepDiveOpen && (
                  <div id="technical-deep-dive-panel" className="deep-dive-panel">
                    <CodeViewer />
                    <AuditLogAccordion />
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* 6. Contact */}
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
