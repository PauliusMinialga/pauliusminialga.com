# pauliusminialga.com

Personal site. Junior full-stack engineer based in Amsterdam.

Live at [pauliusminialga.com](https://pauliusminialga.com).

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion (restrained scroll-in animations)
- `@octokit/rest` for live GitHub activity
- Deployed on Vercel

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Optional:

- `GITHUB_TOKEN` — a read-only personal access token. Not required, but raises
  the unauthenticated GitHub API rate limit for the live activity section.

## Structure

```
app/
  layout.tsx          # fonts, metadata, theme bootstrap
  page.tsx            # composition
  globals.css         # design tokens + dark theme via [data-theme]
  lib/
    data.ts           # projects, socials, "currently" items
    github.ts         # server-side GitHub API fetch
  components/
    sidebar.tsx
    theme-toggle.tsx
    fade-in.tsx
    footer.tsx
    sections/
      about.tsx
      currently.tsx
      projects.tsx
      github-stats.tsx
      writing.tsx
```

## License

MIT.
