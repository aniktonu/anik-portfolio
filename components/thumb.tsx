import Image from "next/image";
import type { Project } from "@/content/projects";
import { projectImages } from "@/lib/images";
import { Art, Stage } from "./art";
import { ThemedImage } from "./themed-image";

/**
 * A project's picture on the home page: a real screen, always in the same frame, at the same angle and size.
 * Without a screen it shows the project's line drawing on the same board.
 */
export function Thumb({ project, sizes }: { project: Project; sizes: string }) {
  const { thumb, thumbNight, thumbPhones } = projectImages(project.slug, project.name);
  if (thumbPhones) {
    return (
      <Stage slug={project.slug}>
        <div className="screen screen-phones" style={{ aspectRatio: `${thumbPhones.width} / ${thumbPhones.height}` }}>
          <Image fill sizes={sizes} src={thumbPhones.src} alt={thumbPhones.alt} />
        </div>
      </Stage>
    );
  }
  if (!thumb) return <Art slug={project.slug} />;
  return (
    <Stage slug={project.slug}>
      <div className="screen"><ThemedImage day={thumb} night={thumbNight} sizes={sizes} /></div>
    </Stage>
  );
}
