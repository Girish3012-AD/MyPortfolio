import { useEffect, useRef, useState } from "react";
import { Palette } from "lucide-react";
import { PORTFOLIO_THEMES, type ThemeId } from "../data/themes";

interface ThemeSwitcherProps {
  theme: ThemeId;
  onChange: (next: ThemeId) => void;
  variant?: "dropdown" | "inline";
}

export function ThemeSwitcher({
  theme,
  onChange,
  variant = "dropdown",
}: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const activeTheme = PORTFOLIO_THEMES.find((t) => t.id === theme) ?? PORTFOLIO_THEMES[0];

  useEffect(() => {
    if (!open || variant !== "dropdown") return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, variant]);

  if (variant === "inline") {
    return (
      <div className="theme-inline-group" role="group" aria-label="Choose visual theme">
        <div className="small-meta theme-inline-label">Theme</div>
        <div className="theme-inline-grid">
          {PORTFOLIO_THEMES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`theme-option-btn ${item.id === theme ? "theme-option-btn--active" : ""}`}
              aria-pressed={item.id === theme}
              onClick={() => onChange(item.id)}
            >
              <span className="theme-swatches" aria-hidden="true">
                {item.swatch.map((color) => (
                  <span
                    key={color}
                    className="theme-swatch-dot"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </span>
              <span>{item.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="theme-switcher" ref={wrapRef}>
      <button
        ref={triggerRef}
        type="button"
        className="btn btn--sm theme-trigger-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Change theme (current: ${activeTheme.label})`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Palette size={13} aria-hidden="true" />
        <span className="theme-trigger-label">{activeTheme.shortLabel}</span>
      </button>

      {open && (
        <div className="theme-menu" role="menu" aria-label="Select portfolio theme">
          {PORTFOLIO_THEMES.map((item) => {
            const isActive = item.id === theme;
            return (
              <button
                key={item.id}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                className={`theme-menu-item ${isActive ? "theme-menu-item--active" : ""}`}
                onClick={() => {
                  onChange(item.id);
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
              >
                <span className="theme-swatches" aria-hidden="true">
                  {item.swatch.map((color) => (
                    <span
                      key={color}
                      className="theme-swatch-dot"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </span>
                <span className="theme-menu-text">
                  <span className="theme-menu-title">{item.label}</span>
                  <span className="theme-menu-mode">{item.mode}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
