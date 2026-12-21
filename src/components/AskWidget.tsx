import { useRef, useState, type FormEvent } from "react";
import { Loader2, RotateCcw, Send } from "lucide-react";
import { ASK_SUGGESTED_QUESTIONS } from "../data/portfolio";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  kind?: "answered" | "out_of_scope" | "error";
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  kind: "answered",
  text: "Ask anything about Girish's projects, analytics stack, deployment choices, or 2027 availability.",
};

export function AskWidget() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      if (logRef.current) {
        logRef.current.scrollTop = logRef.current.scrollHeight;
      }
    });
  };

  const submitQuestion = async (raw: string) => {
    const question = raw.trim();
    if (loading) return;
    if (!question) {
      setInputError("Please enter a question before submitting.");
      return;
    }
    if (question.length > 600) {
      setInputError("Question must be 600 characters or fewer.");
      return;
    }

    setInputError(null);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: question },
    ]);
    setInput("");
    setLoading(true);
    scrollToBottom();

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 45_000);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
        signal: controller.signal,
      });

      const payload = (await response.json().catch(() => ({}))) as {
        answer?: string;
        error?: string;
        status?: "answered" | "out_of_scope";
      };

      if (!response.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: "assistant",
            kind: "error",
            text: payload.error ?? `Unable to answer right now (HTTP ${response.status}).`,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            kind: payload.status === "out_of_scope" ? "out_of_scope" : "answered",
            text: payload.answer ?? "Empty response received.",
          },
        ]);
      }
    } catch (err: unknown) {
      const timedOut = err instanceof Error && err.name === "AbortError";
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          kind: "error",
          text: timedOut
            ? "Request timed out. Please try again in a moment."
            : "Unable to reach the Q&A service. Please verify your connection and try again.",
        },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
      scrollToBottom();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitQuestion(input);
  };

  return (
    <section id="ask-projects" className="section-band section-band--chestnut ask-section no-print">
      <div className="container">
        <div className="section-head" style={{ borderBottomColor: "rgba(244,242,236,0.35)" }}>
          <div>
            <p className="eyebrow">04 · Quick Q&amp;A</p>
            <h2 className="section-h2" style={{ color: "var(--paper)" }}>
              Ask about my projects
            </h2>
          </div>
          <p className="lede" style={{ color: "rgba(244,242,236,0.88)" }}>
            Get instant answers about architecture, results, stack, or 2027 role preferences.
          </p>
        </div>

        <div className="ask-shell" style={{ color: "var(--ink)", maxWidth: "820px" }}>
          <div className="ask-header">
            <div className="mono" style={{ fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Ask about my projects
            </div>
            <button
              type="button"
              className="btn btn--sm"
              style={{ color: "var(--paper)", borderColor: "rgba(244,242,236,0.6)" }}
              onClick={() => {
                setMessages([INITIAL_MESSAGE]);
                setInputError(null);
              }}
              disabled={loading}
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>

          <div ref={logRef} className="ask-log" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`ask-bubble ${
                  msg.role === "user"
                    ? "ask-bubble--user"
                    : msg.kind === "error"
                      ? "ask-bubble--assistant ask-bubble--error"
                      : msg.kind === "out_of_scope"
                        ? "ask-bubble--assistant ask-bubble--refusal"
                        : "ask-bubble--assistant"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="ask-bubble ask-bubble--assistant" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                <span className="small-meta">Thinking...</span>
              </div>
            )}
          </div>

          <div className="ask-chips" aria-label="Suggested questions">
            {ASK_SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                className="btn btn--sm"
                disabled={loading}
                onClick={() => void submitQuestion(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <form className="ask-form" onSubmit={handleSubmit} noValidate>
            <div style={{ flex: 1, minWidth: 0 }}>
              <label htmlFor="ask-input" className="sr-only">
                Ask a question about Girish&apos;s projects
              </label>
              <input
                id="ask-input"
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (inputError) setInputError(null);
                }}
                maxLength={600}
                aria-invalid={Boolean(inputError)}
                aria-describedby={inputError ? "ask-input-error" : undefined}
                placeholder="Ask about Churn Pipeline, GraphGuard AI, SATQuery AI, or availability..."
                className="text-input"
                disabled={loading}
              />
              {inputError && (
                <div id="ask-input-error" className="field-error" role="alert">
                  {inputError}
                </div>
              )}
            </div>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={loading}
            >
              <Send size={14} aria-hidden="true" />
              <span>Ask</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
