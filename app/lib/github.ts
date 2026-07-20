import { Octokit } from "@octokit/rest";
import { githubUsername } from "./data";

export type ActivityItem = {
  repo: string;
  message: string;
  when: string;
  url: string;
  kind: "push" | "create" | "public" | "pr" | "release";
};

export type GitHubSignals = {
  publicRepos: number;
  followers: number;
  recent: ActivityItem[];
};

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

type EventLike = {
  type?: string | null;
  repo: { name: string };
  created_at?: string | null;
  payload: unknown;
};

function toActivity(e: EventLike): ActivityItem | null {
  const repo = e.repo.name;
  const when = e.created_at ?? "";
  const repoUrl = `https://github.com/${repo}`;

  if (e.type === "PushEvent") {
    const p = e.payload as {
      commits?: Array<{ message: string; sha: string }>;
    };
    const commit = p.commits?.[p.commits.length - 1];
    if (!commit) return null;
    return {
      repo,
      message: commit.message.split("\n")[0],
      when,
      url: `${repoUrl}/commit/${commit.sha}`,
      kind: "push",
    };
  }

  if (e.type === "CreateEvent") {
    const p = e.payload as { ref_type?: string; description?: string };
    const what =
      p.ref_type === "repository"
        ? `created repository`
        : `created ${p.ref_type ?? "ref"}`;
    return { repo, message: what, when, url: repoUrl, kind: "create" };
  }

  if (e.type === "PublicEvent") {
    return { repo, message: "made repository public", when, url: repoUrl, kind: "public" };
  }

  if (e.type === "PullRequestEvent") {
    const p = e.payload as {
      action?: string;
      pull_request?: { title?: string; html_url?: string };
    };
    return {
      repo,
      message: `${p.action ?? "updated"} PR: ${p.pull_request?.title ?? ""}`,
      when,
      url: p.pull_request?.html_url ?? repoUrl,
      kind: "pr",
    };
  }

  if (e.type === "ReleaseEvent") {
    const p = e.payload as {
      release?: { name?: string; tag_name?: string; html_url?: string };
    };
    return {
      repo,
      message: `released ${p.release?.name ?? p.release?.tag_name ?? ""}`,
      when,
      url: p.release?.html_url ?? repoUrl,
      kind: "release",
    };
  }

  return null;
}

export async function getGitHubSignals(): Promise<GitHubSignals | null> {
  try {
    const [user, events] = await Promise.all([
      octokit.users.getByUsername({ username: githubUsername }),
      octokit.activity.listPublicEventsForUser({
        username: githubUsername,
        per_page: 30,
      }),
    ]);

    const recent = events.data
      .map((e) => toActivity(e as EventLike))
      .filter((x): x is ActivityItem => x !== null)
      .slice(0, 5);

    return {
      publicRepos: user.data.public_repos,
      followers: user.data.followers,
      recent,
    };
  } catch (err) {
    const status = (err as { status?: number })?.status;
    if (status === 403 || status === 429) {
      console.warn(
        "GitHub rate limit hit - set GITHUB_TOKEN for authenticated requests.",
      );
    } else {
      console.warn("GitHub fetch failed:", err);
    }
    return null;
  }
}
