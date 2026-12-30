import Image from "next/image";
import type { Project } from "@/content/projects";
import { projectImages } from "@/lib/images";
import { ThemedImage } from "./themed-image";

/** A project's picture on the home page: only the real screen, or two phones for an app. */
export function Thumb({ project, sizes }: { project: Project; sizes: string }) {
  const { thumb, thumbNight, thumbPhones } = projectImages(project.slug, project.name);
  if (thumbPhones) {
    return <div className="shot shot-phones"><Image fill sizes={sizes} src={thumbPhones.src} alt={thumbPhones.alt} /></div>;
  }
  if (!thumb) return null;
  return <div className="shot"><ThemedImage day={thumb} night={thumbNight} sizes={sizes} /></div>;
}
