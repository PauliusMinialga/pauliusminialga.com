import Link from "next/link";
import { socials } from "@/app/lib/data";
import { FadeIn } from "./fade-in";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 py-10 lg:py-24">
      <FadeIn>
        <p className="mb-6 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
          Get in touch
        </p>
        <Link
          href={`mailto:${socials.email}`}
          className="group inline-block max-w-full whitespace-nowrap font-serif text-[18px] leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
        >
          <span className="bg-gradient-to-r from-foreground to-foreground bg-[length:100%_1px] bg-[position:0_100%] bg-no-repeat transition-all group-hover:text-[color:var(--accent)]">
            {socials.email}
          </span>
        </Link>
        <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-[color:var(--muted)]">
          Currently open to junior and full-stack roles in Amsterdam. The
          fastest way to reach me is email &mdash; I reply within a day.
        </p>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[color:var(--muted)]">
          Prefer a call?{" "}
          <Link
            href={socials.cal}
            target="_blank"
            className="underline underline-offset-4 decoration-[color:var(--muted)] transition-colors hover:text-foreground hover:decoration-foreground"
          >
            Book a slot
          </Link>
          .
        </p>
        <p className="mt-16 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--muted)]">
          Built with Next.js, Tailwind, and a lot of coffee. Amsterdam, 2026.
        </p>
      </FadeIn>
    </footer>
  );
}
