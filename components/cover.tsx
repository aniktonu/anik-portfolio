import type { Project } from "@/content/projects";
import { projectImages } from "@/lib/images";
import { ThemedImage } from "./themed-image";

/** The project's cover image, or its name on a color until an image is added. */
export function Cover({
  project,
  preload = false,
  sizes = "(min-width: 1024px) 70vw, 100vw",
}: {
  project: Project;
  preload?: boolean;
  sizes?: string;
}) {
  const { cover, night } = projectImages(project.slug, project.name);

  if (cover) {
    return (
      <div className="cover relative aspect-16/10 overflow-hidden bg-panel">
        <ThemedImage day={cover} night={night} sizes={sizes} preload={preload} />
      </div>
    );
  }
  return (
    <div aria-hidden className={`cover tone-${project.tone} @container flex aspect-16/10 items-end overflow-hidden p-[5%]`}>
      <span className="wide text-[10cqi] leading-[0.95] font-semibold tracking-[-0.04em]">{project.name}</span>
    </div>
  );
}
