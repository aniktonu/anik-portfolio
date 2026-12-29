import type { Project } from "@/content/projects";
import { projectImages } from "@/lib/images";
import { Art } from "./art";
import { ThemedImage } from "./themed-image";

/** The project's cover image, or its drawing until an image is added. */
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
  return <div className="cover relative aspect-16/10 overflow-hidden"><Art slug={project.slug} /></div>;
}
