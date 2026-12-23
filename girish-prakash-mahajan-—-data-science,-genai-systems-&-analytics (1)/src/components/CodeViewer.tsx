import { useState, type KeyboardEvent } from "react";
import { Check, Copy } from "lucide-react";
import { CODE_SNIPPETS } from "../data/portfolio";

export function CodeViewer() {
  const [activeId, setActiveId] = useState(CODE_SNIPPETS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);

  const activeSnippet = CODE_SNIPPETS.find((s) => s.id === activeId) ?? CODE_SNIPPETS[0];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const nextIdx = (idx + dir + CODE_SNIPPETS.length) % CODE_SNIPPETS.length;
    setActiveId(CODE_SNIPPETS[nextIdx].id);
    setCopyError(null);
  };

  const handleCopy = async () => {
    setCopyError(null);
    try {
      await navigator.clipboard.writeText(activeSnippet.code);
      setCopiedId(activeSnippet.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = activeSnippet.code;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        setCopiedId(activeSnippet.id);
        setTimeout(() => setCopiedId(null), 2000);
      } catch {
        setCopyError("Clipboard access was blocked by your browser.");
      }
    }
  };

  return (
    <div className="panel-box" style={{ padding: 0, background: "var(--white)" }}>
      <div className="code-tabs" role="tablist" aria-label="SQL and Python code snippets">
        {CODE_SNIPPETS.map((snippet, idx) => {
          const isSelected = snippet.id === activeSnippet.id;
          return (
            <button
              key={snippet.id}
              id={`code-tab-${snippet.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`code-panel-${snippet.id}`}
              tabIndex={isSelected ? 0 : -1}
              className={`code-tab ${isSelected ? "code-tab--active" : ""}`}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onClick={() => {
                setActiveId(snippet.id);
                setCopyError(null);
              }}
            >
              {snippet.tabLabel}
            </button>
          );
        })}
      </div>

      <div
        id={`code-panel-${activeSnippet.id}`}
        role="tabpanel"
        aria-labelledby={`code-tab-${activeSnippet.id}`}
      >
        <div className="code-meta-bar">
          <div style={{ minWidth: 0 }}>
            <span className="mono" style={{ fontSize: "0.78rem", fontWeight: 600 }}>
              {activeSnippet.filename}
            </span>
            <div className="small-meta" style={{ marginTop: "2px" }}>
              {activeSnippet.context}
            </div>
          </div>

          <button type="button" className="btn btn--sm" onClick={handleCopy}>
            {copiedId === activeSnippet.id ? (
              <>
                <Check size={13} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden="true" />
                <span>Copy {activeSnippet.language}</span>
              </>
            )}
          </button>
        </div>

        {copyError && (
          <div className="notice-banner notice-banner--error" style={{ margin: "10px 14px" }}>
            {copyError}
          </div>
        )}

        <pre className="code-pre">
          <code>{activeSnippet.code}</code>
        </pre>
      </div>
    </div>
  );
}
