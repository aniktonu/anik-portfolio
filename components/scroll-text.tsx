import type { CSSProperties } from "react";

/** A large sentence that fills in word by word as you scroll (see globals.css). */
export function ScrollText({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <p className="scroll-text title max-w-[24ch]">
      {words.map((word, i) => (
        <span key={i} style={{ "--at": i / words.length } as CSSProperties}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
