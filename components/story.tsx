"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SiteImage } from "@/lib/images";

// Measured on teampharmabd.com at 1425 px wide: [widget, x, y, width, height].
const blocks: [string, number, number, number, number][] = [
  ["Container", 134, 232, 732, 421],
  ["Heading and text", 150, 263, 600, 284],
  ["Button", 150, 587, 201, 50],
  ["Button", 383, 587, 203, 50],
];

/** One project in three steps. The picture stays in place and changes as each step is read. */
export function Story({ steps, design, live }: { steps: { title: string; text: string }[]; design: SiteImage; live: SiteImage }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(items.indexOf(e.target));
          // Above the steps, for example after a jump to the top: start again.
          else if (e.target === items[0] && e.boundingClientRect.top > 0) setActive(0);
        }),
      { rootMargin: "-55% 0px -44% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const sizes = "(min-width: 1024px) 60vw, 100vw";
  return (
    <div className="story" data-step={active + 1}>
      <div className="story-stage">
        <div className="story-screen">
          <Image src={live.src} alt="The live Team Pharmaceuticals homepage" fill sizes={sizes} className="story-live object-cover object-top" />
          <svg viewBox="0 0 1425 891" className="story-blocks" aria-hidden>
            {blocks.map(([name, x, y, w, h], i) => (
              <g key={i} style={{ transitionDelay: `${i * 0.12}s` }}>
                <rect x={x} y={y} width={w} height={h} />
                <rect className="story-label" x={x} y={y - 27} width={name.length * 10.5 + 18} height="27" />
                <text x={x + 9} y={y - 8}>{name}</text>
              </g>
            ))}
          </svg>
          <Image src={design.src} alt="The Team Pharmaceuticals homepage in Figma" fill sizes={sizes} className="story-design object-cover object-top" />
        </div>
      </div>
      <ol ref={list} className="story-steps">
        {steps.map((s, i) => (
          <li key={s.title} data-on={active === i || undefined}>
            <h3 className="heading">{s.title}</h3>
            <p className="mt-4 max-w-[42ch] text-soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
