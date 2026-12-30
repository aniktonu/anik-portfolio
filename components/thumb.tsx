import Image from "next/image";
import type { Project } from "@/content/projects";
import { projectImages } from "@/lib/images";

/** A project's picture on the home page: its real screen on a laptop or phone. */
export function Thumb({ project, sizes }: { project: Project; sizes: string }) {
  const { thumb } = projectImages(project.slug, project.name);
  if (!thumb) return null;
  return <div className="shot"><Image fill quality={90} sizes={sizes} src={thumb.src} alt={thumb.alt} className="object-cover" /></div>;
}
