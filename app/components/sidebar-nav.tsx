"use client";

import { useEffect, useState } from "react";

const nav = [
  { id: "about", label: "About" },
  { id: "currently", label: "Currently" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "writing", label: "Writing" },
];

export function SidebarNav() {
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }
        if (visible.size > 0) {
          const top = [...visible.entries()].sort((a, b) => b[1] - a[1])[0][0];
          setActive(top);
        }
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="mt-16 hidden lg:block" aria-label="Sections">
      <ul className="space-y-3">
        {nav.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`group inline-flex items-center gap-4 text-sm uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-[color:var(--muted)] hover:text-foreground"
                }`}
              >
                <span
                  className={`h-px bg-[color:var(--muted)] transition-all group-hover:w-16 group-hover:bg-foreground ${
                    isActive ? "w-16 bg-foreground" : "w-8"
                  }`}
                />
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
