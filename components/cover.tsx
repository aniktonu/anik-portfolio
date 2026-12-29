import Image from "next/image";
import type { Project } from "@/content/projects";
import { projectImages } from "@/lib/images";

/** The project's cover image, or its name on a color until an image is added. */
export function Cover({
  project,
  preload = false,
  sizes = "(min-width: 1024px) 60vw, 100vw",
}: {
  project: Project;
  preload?: boolean;
  sizes?: string;
}) {
  const { cover } = projectImages(project.slug, project.name);

  if (cover) {
    return (
      <div className="relative aspect-16/10 overflow-hidden bg-panel">
        <Image src={cover.src} alt={cover.alt} fill preload={preload} sizes={sizes} className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div aria-hidden className={`tone-${project.tone} @container flex aspect-16/10 items-end overflow-hidden p-[5%]`}>
      <span className="text-[11.5cqi] leading-[0.88] font-extrabold tracking-[-0.045em]">
        {project.name}
      </span>
    </div>
  );
}
