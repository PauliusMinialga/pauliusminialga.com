import Link from "next/link";
import { getGitHubSignals } from "@/app/lib/github";
import { githubUsername, socials } from "@/app/lib/data";
import { FadeIn } from "../fade-in";

function timeAgo(iso: string): string {
  if (!iso) return "";
  const then = new Date(iso).getTime();
  const diff = Date.now() - then;
  const m = Math.round(diff / 60_000);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  return `${d}d ago`;
}

export async function GitHubStats() {
  const signals = await getGitHubSignals();

  return (
    <section id="github" className="scroll-mt-24 py-10 lg:py-24">
      <FadeIn>
        <div className="mb-8 flex items-baseline justify-between">
          <h2 className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
            Live from GitHub
          </h2>
          <Link
            href={socials.github}
            target="_blank"
            className="font-mono text-xs text-[color:var(--muted)] hover:text-[color:var(--accent)]"
          >
            @{githubUsername}
          </Link>
        </div>

        {!signals ? (
          <p className="text-sm text-[color:var(--muted)]">
            GitHub signals are temporarily unavailable.
          </p>
        ) : (
          <>
            <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-2">
              <Stat label="Public repos" value={signals.publicRepos} />
              <Stat label="Followers" value={signals.followers} />
            </div>

            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--muted)]">
              Recent activity
            </h3>
            {signals.recent.length === 0 ? (
              <p className="text-sm text-[color:var(--muted)]">
                No recent activity.
              </p>
            ) : (
              <ul className="divide-y divide-[color:var(--border)]">
                {signals.recent.map((item, i) => (
                  <li key={`${item.url}-${i}`} className="py-4">
                    <Link
                      href={item.url}
                      target="_blank"
                      className="group flex items-start justify-between gap-3 sm:gap-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[color:var(--muted)]">
                          <span className="mr-2 text-[color:var(--accent)]">
                            {item.kind}
                          </span>
                          {item.repo}
                        </p>
                        <p className="mt-1 truncate text-[14px] sm:text-[15px] text-foreground group-hover:text-[color:var(--accent)]">
                          {item.message}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] sm:text-[11px] text-[color:var(--muted)]">
                        {timeAgo(item.when)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </FadeIn>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
      <div className="font-serif text-3xl sm:text-4xl">{value}</div>
      <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--muted)]">
        {label}
      </div>
    </div>
  );
}
