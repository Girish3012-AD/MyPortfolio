import Link from "next/link";
import { Cloud, Code2, Github, Linkedin, Mail, Trophy } from "lucide-react";
import { links, site } from "@/lib/data";

const socials = [
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail },
  { label: "GitHub", href: links.github, Icon: Github },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin },
  { label: "Devpost", href: links.devpost, Icon: Trophy },
  { label: "LeetCode", href: links.leetcode, Icon: Code2 },
  { label: "AWS Builder Center", href: links.aws, Icon: Cloud },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-8 md:flex-row">
        <p className="text-sm text-muted">© 2026 {site.short}</p>

        <ul className="flex items-center gap-2">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-muted hover:text-fg"
              >
                <Icon size={16} />
              </a>
            </li>
          ))}
        </ul>

        <nav className="flex gap-6 text-sm text-muted" aria-label="Footer">
          <Link href="/#about" className="transition hover:text-fg">About</Link>
          <Link href="/projects" className="transition hover:text-fg">Projects</Link>
          <Link href="/contact" className="transition hover:text-fg">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
