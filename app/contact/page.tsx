import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/data";

export const metadata: Metadata = { title: "Contact — Girish Mahajan" };

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-14 px-5 py-20 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <h1 className="font-serif text-5xl leading-tight sm:text-6xl">Let&apos;s <em className="italic">talk</em>.</h1>
        <p className="mt-5 max-w-md leading-relaxed text-muted">
          Internships, full-time roles, or a project for your business. Send a note and I&apos;ll get back to you.
        </p>
        <a href={`mailto:${site.email}`} className="mt-8 inline-block text-lg underline underline-offset-4">
          {site.email}
        </a>
      </div>
      <ContactForm />
    </section>
  );
}
