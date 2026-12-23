import { useEffect, useRef, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { SITE_PROFILE } from "../data/portfolio";
import type { ThemeId } from "../data/themes";
import { ThemeSwitcher } from "./ThemeSwitcher";

const NAV_ITEMS = [
  { id: "projects", label: "Projects" },
  { id: "churn-demo", label: "Churn Demo" },
  { id: "skills-education", label: "Skills" },
  { id: "ask-projects", label: "Ask AI" },
  { id: "contact", label: "Contact" },
];

interface HeaderProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onDownloadSummary: () => void;
  theme: ThemeId;
  onThemeChange: (next: ThemeId) => void;
}

export function Header({
  activeSection,
  onNavigate,
  onDownloadSummary,
  theme,
  onThemeChange,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleJump = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="site-header no-print">
      <div className="container header-inner">
        <a
          href="#top"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            handleJump("top");
          }}
        >
          <span className="brand-name">{SITE_PROFILE.shortName}</span>
          <span className="brand-sub">{SITE_PROFILE.tagline}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeSection === item.id ? "nav-link--active" : ""}`}
              onClick={() => handleJump(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeSwitcher theme={theme} onChange={onThemeChange} variant="dropdown" />

          <button
            type="button"
            className="btn btn--sm btn--accent"
            onClick={onDownloadSummary}
          >
            <FileDown size={14} aria-hidden="true" />
            <span>PDF Summary</span>
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="mobile-drawer-list">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mobile-drawer-link"
                onClick={() => handleJump(item.id)}
              >
                <span>{item.label}</span>
                <span className="small-meta">{activeSection === item.id ? "Active" : "↗"}</span>
              </button>
            ))}
          </div>
          <ThemeSwitcher theme={theme} onChange={onThemeChange} variant="inline" />
        </div>
      )}
    </header>
  );
}
