import Link from "next/link";
import { socials } from "@/app/lib/data";
import { SidebarNav } from "./sidebar-nav";

export function Sidebar() {
  return (
    <header className="lg:sticky lg:top-0 lg:self-start lg:w-[42%] lg:py-24 lg:pb-0 pt-16 pb-[72px] sm:pt-20">
      <div>
        <h1 className="font-serif text-[40px] leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          Paulius
          <br />
          Minialga
        </h1>
        <p className="mt-4 text-base sm:text-lg text-foreground/80">
          Junior full-stack engineer.
        </p>
        <p className="mt-2 max-w-xs text-[15px] sm:text-base text-[color:var(--muted)]">
          Building small, useful things in Amsterdam. Studying C/C++ at Codam
          (42 Network) on the side.
        </p>

        <SidebarNav />
      </div>

      <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm lg:mt-12">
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
        <li>
          <Link
            href={socials.cal}
            target="_blank"
            className="text-[color:var(--muted)] hover:text-foreground"
          >
            Book a call
          </Link>
        </li>
      </ul>
    </header>
  );
}
