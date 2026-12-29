"use client";

import type { MouseEvent } from "react";

/** Switches between day and dark mode and remembers the choice in this browser. */
export function ThemeToggle() {
  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const change = () => {
      root.dataset.theme = next;
    };

    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      change();
    } else {
      const box = event.currentTarget.getBoundingClientRect();
      root.style.setProperty("--x", `${box.left + box.width / 2}px`);
      root.style.setProperty("--y", `${box.top + box.height / 2}px`);
      root.classList.add("theme-change");
      document.startViewTransition(change).finished.finally(() => root.classList.remove("theme-change"));
    }

    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between day and dark mode"
      className="grid size-11 place-items-center rounded-full border border-line hover:border-accent hover:text-accent"
    >
      <svg viewBox="0 0 24 24" className="size-5 dark-hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="size-5 light-hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}
