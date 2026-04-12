import { FadeIn } from "../fade-in";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-10 first:pt-0 lg:py-24">
      <FadeIn>
        <h2 className="mb-6 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
          About
        </h2>
        <div className="space-y-5 text-[15px] sm:text-[17px] leading-relaxed text-foreground/85">
          <p>
            I spent the last year at{" "}
            <span className="text-foreground">Skylark</span>, an Amsterdam MVP
            studio, shipping production web apps end-to-end for clients. The
            work taught me to move fast, cut scope honestly, and deliver
            something that runs in the real world.
          </p>
          <p>
            On the side I study C and C++ systems programming at{" "}
            <span className="text-foreground">Codam Coding College</span> (42
            Network) &mdash; a deliberate counterweight to the frontend
            ecosystem, so I stay close to how things actually work beneath the
            abstractions I use every day.
          </p>
          <p>
            I like tools that are small, sharp, and genuinely useful. Most of
            what I build is for myself first.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
