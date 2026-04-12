import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/app/lib/data";
import { FadeIn } from "../fade-in";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-10 lg:py-24">
      <FadeIn>
        <h2 className="mb-8 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
          Projects
        </h2>
      </FadeIn>
      <ul className="space-y-2">
        {projects.map((p, i) => {
          const href = p.href ?? p.repo;
          const Body = (
            <div className="grid gap-3 rounded-lg border border-transparent px-2 py-5 transition-colors hover:border-[color:var(--border)] hover:bg-[color:var(--surface)] sm:px-4 sm:py-6 md:grid-cols-[80px_1fr] md:gap-6">
              <span className="pt-1 font-mono text-xs text-[color:var(--muted)]">
                {p.year}
              </span>
              <div className="min-w-0">
                <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 font-serif text-[22px] sm:text-2xl">
                  {p.title}
                  {href && (
                    <ArrowUpRight
                      className="h-4 w-4 text-[color:var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--accent)]"
                      strokeWidth={1.5}
                    />
                  )}
                </h3>
                <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-[color:var(--muted)]">
                  {p.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-[color:var(--border)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[color:var(--muted)]"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
          return (
            <li key={p.title}>
              <FadeIn delay={i * 0.05}>
                {href ? (
                  <Link
                    href={href}
                    target="_blank"
                    className="group block"
                  >
                    {Body}
                  </Link>
                ) : (
                  <div className="group">{Body}</div>
                )}
              </FadeIn>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
