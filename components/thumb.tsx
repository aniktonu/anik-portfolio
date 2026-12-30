import Image from "next/image";
import type { Project } from "@/content/projects";
import { projectImages } from "@/lib/images";
import { ThemedImage } from "./themed-image";

/**
 * A project's picture on the home page. Every tile has the same quiet board.
 * With a still.* image, that picture shows first and the real screen fades in on hover or keyboard focus.
 * Without one, the real screen shows, straight and uncropped.
 */
export function Thumb({ project, sizes }: { project: Project; sizes: string }) {
  const { still, stillDay, thumb, thumbNight, thumbPhones } = projectImages(project.slug, project.name);
  return (
    <div className={still ? "board has-still" : "board"}>
      {still && <div className="still"><ThemedImage day={stillDay ?? still} night={stillDay ? still : null} sizes={sizes} /></div>}
      <div className="board-screen">
        {thumbPhones ? (
          <div className="shot shot-phones" style={{ aspectRatio: `${thumbPhones.width} / ${thumbPhones.height}` }}>
            <Image fill sizes={sizes} src={thumbPhones.src} alt={thumbPhones.alt} />
          </div>
        ) : thumb ? (
          <div className="shot"><ThemedImage day={thumb} night={thumbNight} sizes={sizes} /></div>
        ) : null}
      </div>
    </div>
  );
}
