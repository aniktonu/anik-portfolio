"use client";

import { useEffect, useState } from "react";

const options = [
  { value: "design", label: "Design" },
  { value: "build", label: "Build" },
] as const;

type View = (typeof options)[number]["value"];

/** Writes the real width and height of each marked part, so the labels are always true. */
function measure() {
  document.querySelectorAll<HTMLElement>("[data-part]").forEach((el) => {
    const box = el.getBoundingClientRect();
    el.dataset.size = `${Math.round(box.width)} × ${Math.round(box.height)}`;
  });
}

/** Lets visitors see this page as a design (grid and sizes) or as the finished build. */
export function ViewSwitch() {
  const [view, setView] = useState<View>("build");

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.view = view;
    if (view === "design") {
      measure();
      window.addEventListener("resize", measure);
    }
    return () => {
      window.removeEventListener("resize", measure);
      delete root.dataset.view;
    };
  }, [view]);

  return (
    <fieldset className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <legend className="float-left mr-4 text-soft">See this page as</legend>
      <div className="flex border border-ink">
        {options.map((o) => (
          <label
            key={o.value}
            className="relative px-5 py-2.5 font-semibold has-checked:bg-ink has-checked:text-page has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent"
          >
            <input
              type="radio"
              name="view"
              value={o.value}
              checked={view === o.value}
              onChange={() => setView(o.value)}
              className="absolute inset-0 opacity-0"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
