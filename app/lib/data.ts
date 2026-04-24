export type Project = {
  title: string;
  description: string;
  stack: string[];
  href?: string;
  repo?: string;
  year: string;
};

export const projects: Project[] = [
  {
    title: "LinkedIn Job Poller",
    description:
      "A small Python tool I built to solve my own problem: get notified the moment a matching job is posted, so I can be one of the first 25 applicants. Polls LinkedIn's public guest endpoint on a cron, dedupes, and pings me via macOS notifications.",
    stack: ["Python", "BeautifulSoup", "cron"],
    repo: "https://github.com/PauliusMinialga/linkedin-job-poller",
    year: "2026",
  },
  {
    title: "What's Next",
    description:
      "Event-planning web app delivered end-to-end at Skylark. Built a multi-tab feed, in-app messaging with Stream Chat, and Supabase row-level security for a multi-tenant schema.",
    stack: ["Next.js", "TypeScript", "Supabase", "Stream Chat", "shadcn/ui"],
    year: "2025",
  },
  {
    title: "Make Friends & Fire",
    description:
      "Social onboarding flow with a 4-step wizard and accessible components. Shipped as part of a client MVP at Skylark.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    year: "2025",
  },
  {
    title: "mini-serv",
    description:
      "A tiny HTTP server written in C as part of the 42 Network curriculum at Codam. No libraries, just sockets, syscalls, and careful memory management.",
    stack: ["C", "POSIX sockets"],
    year: "2025",
  },
];

export type CurrentlyItem = {
  label: string;
  detail: string;
};

export const currentlyItems: CurrentlyItem[] = [
  {
    label: "Job hunting",
    detail:
      "Open to junior / full-stack roles in Amsterdam. Recently left Skylark after a year of shipping production MVPs.",
  },
  {
    label: "Studying",
    detail:
      "C and C++ systems programming at Codam Coding College (42 Network), on the side.",
  },
  {
    label: "Building",
    detail:
      "Small command-line tools I actually use myself. The LinkedIn poller was the first.",
  },
  {
    label: "Researching",
    detail:
      "Crypto trading strategies in Python — backtesting, data cleaning, and honest reporting of what doesn't work.",
  },
];

export const socials = {
  github: "https://github.com/PauliusMinialga",
  linkedin: "https://linkedin.com/in/paulius-minialga",
  email: "paulius.minialga@gmail.com",
  cal: "https://cal.com/paulius-minialga-hcncho",
};

export const githubUsername = "PauliusMinialga";
