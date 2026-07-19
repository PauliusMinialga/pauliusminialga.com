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
            Alongside that I completed the core curriculum at{" "}
            <span className="text-foreground">Codam Coding College</span> (42
            Network) &mdash; C and C++ systems programming, capped off with{" "}
            <span className="text-foreground">webserv</span>, an HTTP/1.1
            server built from scratch in C++ with a three-person team. My daily
            stack is TypeScript &mdash; Next.js, React, Node &mdash; but those
            years underneath the abstractions are why I trust myself with what
            the frameworks are hiding.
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
