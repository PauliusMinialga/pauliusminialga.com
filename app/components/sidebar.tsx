import Link from "next/link";
import { socials } from "@/app/lib/data";

const nav = [
  { href: "#about", label: "About" },
  { href: "#currently", label: "Currently" },
  { href: "#projects", label: "Projects" },
  { href: "#github", label: "GitHub" },
  { href: "#writing", label: "Writing" },
];

export function Sidebar() {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:py-24 py-16">
      <div>
        <h1 className="font-serif text-5xl leading-[1.05] tracking-tight lg:text-6xl">
          Paulius
          <br />
          Minialga
        </h1>
        <p className="mt-4 text-lg text-foreground/80">
          Junior full-stack engineer.
        </p>
        <p className="mt-2 max-w-xs text-base text-[color:var(--muted)]">
          Building small, useful things in Amsterdam. Studying C/C++ at Codam
          (42 Network) on the side.
        </p>

        <nav className="mt-16 hidden lg:block" aria-label="Sections">
          <ul className="space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group inline-flex items-center gap-4 text-sm uppercase tracking-[0.18em] text-[color:var(--muted)] hover:text-foreground"
                >
                  <span className="h-px w-8 bg-[color:var(--muted)] transition-all group-hover:w-16 group-hover:bg-foreground" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul className="mt-12 flex items-center gap-6 text-sm lg:mt-0">
        <li>
          <Link
            href={socials.github}
            target="_blank"
            className="text-[color:var(--muted)] hover:text-foreground"
          >
            GitHub
          </Link>
        </li>
        <li>
          <Link
            href={socials.linkedin}
            target="_blank"
            className="text-[color:var(--muted)] hover:text-foreground"
          >
            LinkedIn
          </Link>
        </li>
        <li>
          <Link
            href={`mailto:${socials.email}`}
            className="text-[color:var(--muted)] hover:text-foreground"
          >
            Email
          </Link>
        </li>
      </ul>
    </header>
  );
}
