"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = (localStorage.getItem("theme") as Theme | null) ?? null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial: Theme = stored ?? (prefersDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      onClick={toggle}
      suppressHydrationWarning
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 50,
        width: "44px",
        height: "24px",
        padding: 0,
        borderRadius: "9999px",
        border: "1px solid var(--border)",
        background: isDark ? "var(--accent)" : "var(--surface)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        cursor: "pointer",
        transition: "background-color 200ms ease, border-color 200ms ease",
        display: "inline-flex",
        alignItems: "center",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: "inline-block",
          width: "18px",
          height: "18px",
          borderRadius: "9999px",
          background: isDark ? "#ffffff" : "var(--foreground)",
          transform: `translateX(${mounted && isDark ? "22px" : "3px"})`,
          transition: "transform 200ms ease, background-color 200ms ease",
          boxShadow: "0 1px 2px rgba(0,0,0,0.15)",
        }}
      />
    </button>
  );
}
