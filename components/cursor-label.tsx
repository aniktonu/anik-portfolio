"use client";

import { useEffect, useRef } from "react";

/** Shows the text of data-cursor="…" next to the mouse. Does nothing on touch screens. */
export function CursorLabel() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const label = ref.current;
    if (!label || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const show = (text: string | undefined) => {
      label.hidden = !text;
      if (text && label.textContent !== text) label.textContent = text;
    };
    const move = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-cursor]") : null;
      show(target?.dataset.cursor);
      if (!target) return;
      // Stay inside the window near its right and bottom edges.
      const x = Math.min(e.clientX + 18, innerWidth - label.offsetWidth - 8);
      const y = Math.min(e.clientY + 22, innerHeight - label.offsetHeight - 8);
      label.style.transform = `translate(${x}px, ${y}px)`;
    };
    const hide = () => show(undefined);

    document.addEventListener("pointermove", move);
    document.addEventListener("scroll", hide, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("scroll", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return <span ref={ref} aria-hidden hidden className="cursor-label" />;
}
