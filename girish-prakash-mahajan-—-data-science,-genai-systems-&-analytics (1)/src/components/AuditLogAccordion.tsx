import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { QUALITY_CHECKS } from "../data/portfolio";

export function AuditLogAccordion() {
  const [openIds, setOpenIds] = useState<string[]>([QUALITY_CHECKS[0].id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <div className="eyebrow" style={{ marginBottom: "10px" }}>
        Engineering &amp; Data Quality Checks
      </div>
      <div className="accordion-list">
        {QUALITY_CHECKS.map((entry) => {
          const isOpen = openIds.includes(entry.id);
          const panelId = `check-panel-${entry.id}`;
          return (
            <div key={entry.id} className="accordion-item">
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(entry.id)}
              >
                <div style={{ minWidth: 0 }}>
                  <div className="small-meta" style={{ marginBottom: "2px" }}>
                    {entry.layer} · {entry.system}
                  </div>
                  <div style={{ fontSize: "1.05rem", fontWeight: 500 }}>{entry.checkTitle}</div>
                </div>
                <span style={{ flexShrink: 0, marginTop: "4px" }} aria-hidden="true">
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
              </button>

              {isOpen && (
                <div id={panelId} className="accordion-body accordion-body--two">
                  <div>
                    <div className="pmpa-label">What It Checks</div>
                    <p className="pmpa-text">{entry.summary}</p>
                  </div>
                  <div>
                    <div className="pmpa-label">Why It Matters</div>
                    <p className="pmpa-text">{entry.control}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
