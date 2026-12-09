"use client";
import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";
const field =
  "w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-fg placeholder:text-muted/70 transition focus:border-muted focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) {
      setStatus("error");
      setError("The form isn't connected yet. Add NEXT_PUBLIC_WEB3FORMS_KEY to .env.local.");
      return;
    }
    setStatus("sending");
    const data = new FormData(form);
    data.append("access_key", key);
    data.append("subject", "New message from your portfolio");
    data.append("from_name", "Portfolio contact form");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
        setError(json.message || "Message couldn't be sent. Try again.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Check your connection and try again.");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-line bg-card p-8">
        <p className="font-serif text-2xl">Message sent.</p>
        <p className="mt-2 text-sm text-muted">Thanks for reaching out. I&apos;ll reply by email soon.</p>
        <button onClick={() => setStatus("idle")} className="mt-6 text-sm underline underline-offset-4">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* spam honeypot */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div>
        <label htmlFor="name" className="mb-2 block text-sm text-muted">Name</label>
        <input id="name" name="name" required className={field} placeholder="Your name" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm text-muted">Email</label>
        <input id="email" name="email" type="email" required className={field} placeholder="you@company.com" autoComplete="email" />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-muted">Message</label>
        <textarea id="message" name="message" required rows={6} className={field} placeholder="What are you working on?" />
      </div>
      {status === "error" && <p role="alert" className="text-sm text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center justify-center rounded-full bg-cta px-6 py-3 text-sm font-medium text-ctafg transition hover:opacity-85 disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Send message →"}
      </button>
    </form>
  );
}
