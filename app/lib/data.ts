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
    title: "Scraping Lab",
    description:
      "A two-day deep dive into web scraping and where it meets the AI stack: a static scraper, a Playwright browser scraper with fingerprinting experiments, an LLM extraction + RAG pipeline, and an MCP server that lets an AI assistant scrape the web on its own.",
    stack: ["TypeScript", "Playwright", "Claude API", "MCP"],
    repo: "https://github.com/PauliusMinialga/scraping-lab",
    year: "2026",
  },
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
      "Moving back to Vilnius at the end of July after several years in Amsterdam. Open to full-stack and frontend roles in Vilnius, or remote across the EU.",
  },
  {
    label: "Learning",
    detail:
      "Web scraping and the AI stack around it - LLM extraction, RAG, MCP. Built scraping-lab in two days to see how it all fits together.",
  },
  {
    label: "Building",
    detail:
      "Small command-line tools I actually use myself. The LinkedIn poller was the first.",
  },
  {
    label: "Researching",
    detail:
      "Crypto trading strategies in Python - backtesting, data cleaning, and honest reporting of what doesn't work.",
  },
];

export const socials = {
  github: "https://github.com/PauliusMinialga",
  linkedin: "https://linkedin.com/in/paulius-minialga",
  email: "paulius.minialga@gmail.com",
  cal: "https://cal.com/paulius-minialga-hcncho",
};

export const githubUsername = "PauliusMinialga";
