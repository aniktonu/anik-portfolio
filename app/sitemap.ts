import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...caseStudies.map((p) => ({ url: `${site.url}/work/${p.slug}` }))];
}
