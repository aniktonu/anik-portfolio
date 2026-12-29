"use client";

import { useEffect, useRef } from "react";

/** A design-tool frame around its parent. The numbers are measured from the page, so they are always true. */
export function Measure({ name, show = "size" }: { name: string; show?: "size" | "font" }) {
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = label.current;
    const parent = el?.parentElement?.parentElement;
    if (!el || !parent) return;
    const write = () => {
      const value =
        show === "font"
          ? `${Math.round(parseFloat(getComputedStyle(parent).fontSize))} px`
          : `${parent.offsetWidth} × ${parent.offsetHeight}`;
      el.textContent = `${name}  ${value}`;
    };
    const observer = new ResizeObserver(write);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [name, show]);

  return (
    <span className="hero-frame">
      <span ref={label}>{name}</span>
    </span>
  );
}
