import Image from "next/image";
import type { Project } from "@/content/projects";
import { projectImages } from "@/lib/images";
import { ThemedImage } from "./themed-image";

/**
 * A project's picture on the home page: a real screen, straight, rising from the bottom of the same quiet board.
 * An app shows two phones instead.
 */
export function Thumb({ project, sizes }: { project: Project; sizes: string }) {
  const { thumb, thumbNight, thumbPhones } = projectImages(project.slug, project.name);
  return (
    <div className="board">
      {thumbPhones ? (
        <div className="shot shot-phones" style={{ aspectRatio: `${thumbPhones.width} / ${thumbPhones.height}` }}>
          <Image fill sizes={sizes} src={thumbPhones.src} alt={thumbPhones.alt} />
        </div>
      ) : thumb ? (
        <div className="shot"><ThemedImage day={thumb} night={thumbNight} sizes={sizes} /></div>
      ) : null}
    </div>
  );
}
