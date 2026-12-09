"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function CtaLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full bg-cta px-5 py-2.5 text-sm font-medium text-ctafg transition hover:opacity-85 ${className}`}
    >
      {children}
    </Link>
  );
}

export function ResumeLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full bg-border px-4 py-2.5 text-sm font-medium text-fg transition hover:opacity-85 ${className}`}
    >
      Resume
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur navbar-light"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="font-serif text-xl italic">
          Girish.
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className="text-sm text-muted transition hover:text-fg"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <ResumeLink />
          <CtaLink href="/contact">Let's Talk →</CtaLink>
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full border border-muted md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-border bg-card px-5 pb-6 pt-4 md:hidden navbar-dark"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {nav.map((n) => (
              <li key={n.label}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-lg text-fg"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <CtaLink href="/contact" className="mt-4 w-full">
            Let's Talk →
          </CtaLink>
        </nav>
      )}
    </header>
  );
}