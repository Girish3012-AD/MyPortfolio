import { PROFILE_LINKS, SITE_PROFILE, isSafeHttpOrMailtoUrl } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer no-print">
      <div className="container">
        <div className="footer-row">
          <div>
            <div style={{ fontWeight: 500, fontSize: "1.05rem" }}>{SITE_PROFILE.name}</div>
            <div className="small-meta">
              {SITE_PROFILE.degree} · {SITE_PROFILE.institution} ({SITE_PROFILE.gradYears})
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            {PROFILE_LINKS.filter((l) => isSafeHttpOrMailtoUrl(l.url)).map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                {link.label}
              </a>
            ))}
            <a href={`mailto:${SITE_PROFILE.email}`} className="text-link">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
