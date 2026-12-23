import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE_LINKS, SITE_PROFILE, isSafeHttpOrMailtoUrl } from "../data/portfolio";

export function ContactSection() {
  return (
    <section id="contact" className="section-band no-print">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">05 · Contact</p>
            <h2 className="section-h2">Let&apos;s Talk About 2027 Roles</h2>
          </div>
          <p className="lede">
            {SITE_PROFILE.status} · {SITE_PROFILE.location}.
          </p>
        </div>

        <div className="contact-direct-grid">
          <div className="panel-box" style={{ background: "var(--white)" }}>
            <div className="eyebrow" style={{ marginBottom: "8px" }}>
              Direct Email
            </div>
            <p style={{ margin: "0 0 18px", fontSize: "1.15rem" }}>
              {SITE_PROFILE.email}
            </p>
            <a
              href={`mailto:${SITE_PROFILE.email}`}
              className="btn btn--primary"
            >
              <Mail size={15} aria-hidden="true" />
              <span>Email Me</span>
            </a>
          </div>

          <div className="panel-box" style={{ background: "var(--paper-2)" }}>
            <div className="eyebrow" style={{ marginBottom: "8px" }}>
              Profiles
            </div>
            <div style={{ borderTop: "var(--rule-soft-line)" }}>
              {PROFILE_LINKS.filter((l) => isSafeHttpOrMailtoUrl(l.url)).map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-row"
                >
                  <div>
                    <div style={{ fontWeight: 500 }}>{link.label}</div>
                    <div className="small-meta">{link.handle}</div>
                  </div>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
