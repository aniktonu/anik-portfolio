import Image from "next/image";
import type { SiteImage } from "@/lib/images";
import { Split } from "./split";

/** The Figma design and the live site of one project, with the line between them. */
export function Compare({ design, live }: { design: SiteImage; live: SiteImage }) {
  const sizes = "(min-width: 1312px) 1200px, 92vw";
  const fit = "object-cover object-top";
  return (
    <Split
      intro="scroll"
      designLabel="Figma design"
      buildLabel="Live site"
      className="tags-low aspect-5/4 sm:aspect-16/10"
      design={<Image src={design.src} alt="" fill sizes={sizes} className={fit} draggable={false} />}
    >
      <Image src={live.src} alt={live.alt} fill sizes={sizes} className={fit} draggable={false} />
    </Split>
  );
}
