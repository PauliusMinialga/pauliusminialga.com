import { FadeIn } from "../fade-in";

export function Writing() {
  return (
    <section id="writing" className="scroll-mt-24 py-10 lg:py-24">
      <FadeIn>
        <h2 className="mb-8 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
          Writing
        </h2>
        <div className="rounded-lg border border-dashed border-[color:var(--border)] bg-[color:var(--surface)] p-6 sm:p-8">
          <p className="font-serif text-2xl">Soon.</p>
          <p className="mt-3 max-w-md text-[14px] sm:text-[15px] leading-relaxed text-[color:var(--muted)]">
            First post lands shortly &mdash; short notes on the small tools I
            build, what broke, and what I learned.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
