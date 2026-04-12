import { Sidebar } from "./components/sidebar";
import { About } from "./components/sections/about";
import { Currently } from "./components/sections/currently";
import { Projects } from "./components/sections/projects";
import { GitHubStats } from "./components/sections/github-stats";
import { Writing } from "./components/sections/writing";
import { Footer } from "./components/footer";

export const revalidate = 3600;

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 sm:px-6 md:px-12 lg:px-16">
      <div className="lg:flex lg:items-start lg:gap-16">
        <Sidebar />
        <div className="lg:w-[58%] lg:py-24">
          <About />
          <Currently />
          <Projects />
          <GitHubStats />
          <Writing />
          <Footer />
        </div>
      </div>
    </main>
  );
}
