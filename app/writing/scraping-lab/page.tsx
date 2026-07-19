import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "A fullstack dev takes a serious look at web scraping",
  description:
    "What I learned in two days of building scrapers, hitting fingerprint walls, and wiring web data into LLM pipelines.",
};

export default function ScrapingLabPost() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-16 sm:px-6 sm:py-24">
      <Link
        href="/"
        className="text-sm text-[color:var(--muted)] hover:text-foreground"
      >
        &larr; pauliusminialga.com
      </Link>

      <article className="mt-10">
        <p className="font-mono text-xs uppercase tracking-wider text-[color:var(--muted)]">
          July 2026
        </p>
        <h1 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
          A fullstack dev takes a serious look at web scraping
        </h1>

        <div className="mt-8 space-y-5 text-[15px] sm:text-[17px] leading-relaxed text-foreground/85">
          <p>
            I&apos;d never scraped a website before last week. I knew it was a
            thing people did — I vaguely filed it next to &ldquo;parsing HTML
            with regex&rdquo; in the drawer of things you&apos;re not supposed
            to admit to. Then a role came up that lives at the intersection of
            web data and AI, and instead of just reading about the field, I gave
            myself two days to build my way through it. This is what surprised
            me.
          </p>

          <h2 className="pt-4 font-serif text-2xl">
            Scraping is reverse-engineering someone else&apos;s CSS
          </h2>
          <p>
            My first scraper was almost boring: fetch a page, load it into
            cheerio, walk the selectors, collect 1,000 books into JSON. The
            surprise wasn&apos;t that it worked — it&apos;s{" "}
            <em>what the work actually is</em>. You&apos;re reverse-engineering
            the structure of a page that nobody promised you. The CSS classes
            you hook into are an internal implementation detail of someone
            else&apos;s frontend, and they can change without notice. Every
            selector is a small bet that a stranger&apos;s codebase stays still.
          </p>

          <h2 className="pt-4 font-serif text-2xl">
            The server is judging you
          </h2>
          <p>
            Here&apos;s where it got personal. My capstone at Codam was
            building an HTTP/1.1 server from scratch in C++ — I wrote the
            request parser myself, hundreds of lines of header handling,
            chunked encoding, multipart uploads. I thought I knew HTTP. But
            I&apos;d only ever stood on the server side, parsing whatever
            arrived. Scraping put me on the client side, and the first thing
            you learn there is that the server isn&apos;t just parsing your
            request — it&apos;s <em>judging</em> it. Bare Node fetch announces
            itself with <code>User-Agent: node</code>. Every header you
            don&apos;t think about is a tell.
          </p>
          <p>
            And the judging happens twice. Once at the edge, before your
            request ever reaches the site — IP reputation, TLS fingerprint —
            and again inside the browser, where the page&apos;s own JavaScript
            examines you. I pointed a headless browser at a fingerprinting test
            page and got back a wall of red: <code>navigator.webdriver:
            true</code>, &ldquo;HeadlessChrome&rdquo; in the user agent, zero
            plugins. The browser confesses.
          </p>
          <p>
            The insight that reframed the whole field for me: anti-bot systems
            can&apos;t read intent, only fingerprints. A completely legitimate
            scraper has to clear exactly the same walls as a malicious one.
            There is no &ldquo;good bot&rdquo; lane. That&apos;s why proxies
            aren&apos;t a hack — they&apos;re infrastructure. I had never once
            thought about IP addresses having <em>reputations</em>, that one IP
            makes you credible and another gets you blocked before anyone reads
            a byte of your request. An entire industry exists in that gap.
          </p>

          <h2 className="pt-4 font-serif text-2xl">
            Where it meets AI
          </h2>
          <p>
            The part that hooked me most: I fed the same product page to my
            cheerio selectors and to an LLM with a structured output schema,
            then changed the page layout. The selectors returned{" "}
            <code>null</code>. The LLM read the page like a human would and
            extracted every field anyway. Selectors are the cheap, fast happy
            path; LLM extraction is the fallback that survives structural
            change — at a real cost per page. The honest architecture uses
            both, and realizing that was the moment &ldquo;AI needs web
            data&rdquo; stopped being a slogan for me.
          </p>
          <p>
            Then I went two steps further: a small RAG pipeline over pages
            I&apos;d scraped — like talking to a PDF, except the corpus is live
            web data you gathered yourself — and finally an MCP server wrapping
            my scraper as a tool, so an AI assistant can decide on its own when
            to go fetch a page. That last one is the clearest picture I&apos;ve
            seen of where this is heading: not people running scrapers to feed
            models, but models reaching for the web themselves.
          </p>

          <h2 className="pt-4 font-serif text-2xl">
            What I&apos;d tell past-me
          </h2>
          <p>
            Web scraping isn&apos;t a trick, it&apos;s a discipline — equal
            parts HTTP archaeology, adversarial thinking, and infrastructure.
            Two days wasn&apos;t enough to master any of it, but it was enough
            to replace a caricature with a map. The code is public:{" "}
            <a
              href="https://github.com/PauliusMinialga/scraping-lab"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[color:var(--muted)] underline-offset-4 hover:text-foreground"
            >
              github.com/PauliusMinialga/scraping-lab
            </a>{" "}
            — four small projects, one lesson each, scraped politely from
            practice sites built for exactly this.
          </p>
        </div>
      </article>
    </main>
  );
}
