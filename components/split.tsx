"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

/**
 * Two versions of the same thing with a line between them: the design on the left, the build on the right.
 * Drag anywhere, use the arrow keys on the handle, or press one of the two tags.
 */
export function Split({
  design,
  children,
  designLabel = "Design",
  buildLabel = "Build",
  intro,
  className = "",
}: {
  design: ReactNode;
  /** The finished build. */
  children: ReactNode;
  designLabel?: string;
  buildLabel?: string;
  /** How the line first moves into place. */
  intro: "load" | "scroll";
  className?: string;
}) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const active = useRef(false);
  const [at, setAt] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);

  const move = (percent: number) => setAt(Math.round(Math.min(100, Math.max(0, percent)) * 10) / 10);
  const follow = (e: PointerEvent) => {
    const rect = box.current!.getBoundingClientRect();
    move(((e.clientX - rect.left) / rect.width) * 100);
  };

  function down(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0 || !(e.target instanceof Element) || e.target.closest("a, [data-tag]")) return;
    active.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    // On a touch screen, wait for a sideways move, so scrolling the page never moves the line.
    if (e.pointerType === "mouse") follow(e);
  }
  function drag(e: PointerEvent<HTMLDivElement>) {
    if (!active.current) return;
    setDragging(true);
    follow(e);
  }
  function stop() {
    active.current = false;
    setDragging(false);
  }
  function key(e: KeyboardEvent) {
    const now = at ?? 50;
    const to = { ArrowLeft: now - 5, ArrowDown: now - 5, ArrowRight: now + 5, ArrowUp: now + 5, Home: 0, End: 100 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    move(to);
  }

  return (
    <div
      ref={box}
      id={id}
      className={`split ${className}`}
      data-intro={at === null ? intro : undefined}
      data-dragging={dragging || undefined}
      data-cursor="Drag the line"
      style={at === null ? undefined : ({ "--split": `${at}%` } as CSSProperties)}
      onPointerDown={down}
      onPointerMove={drag}
      onPointerUp={stop}
      onPointerCancel={stop}
      onDragStart={(e) => e.preventDefault()}
    >
      {children}
      <div className="split-design" aria-hidden inert>{design}</div>
      <button type="button" data-tag data-cursor="" className="split-tag split-tag-design left-0" onClick={() => move(100)}>
        {designLabel}
      </button>
      <button type="button" data-tag data-cursor="" className="split-tag split-tag-build right-0" onClick={() => move(0)}>
        {buildLabel}
      </button>
      <div className="split-line">
        <button
          type="button"
          role="slider"
          aria-label={`Line between ${designLabel} and ${buildLabel}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(at ?? 50)}
          aria-valuetext={`${Math.round(at ?? 50)}% ${designLabel}`}
          className="split-handle"
          onKeyDown={key}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
