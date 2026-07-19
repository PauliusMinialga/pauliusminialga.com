import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "../fade-in";

export function Writing() {
  return (
    <section id="writing" className="scroll-mt-24 py-10 lg:py-24">
      <FadeIn>
        <h2 className="mb-8 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
          Writing
        </h2>
        <Link
          href="/writing/scraping-lab"
          className="group block rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6 transition-colors hover:border-[color:var(--muted)] sm:p-8"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[color:var(--muted)]">
            July 2026
          </p>
          <h3 className="mt-2 flex flex-wrap items-center gap-x-2 font-serif text-2xl">
            A fullstack dev takes a serious look at web scraping
            <ArrowUpRight
              className="h-4 w-4 text-[color:var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--accent)]"
              strokeWidth={1.5}
            />
          </h3>
          <p className="mt-3 max-w-md text-[14px] sm:text-[15px] leading-relaxed text-[color:var(--muted)]">
            What I learned in two days of building scrapers, hitting
            fingerprint walls, and wiring web data into LLM pipelines.
          </p>
        </Link>
      </FadeIn>
    </section>
  );
}
