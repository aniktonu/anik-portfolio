import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

export type SiteImage = { src: string; width: number; height: number; alt: string; caption?: string };

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const publicDir = path.join(process.cwd(), "public");

function read(folder: string, file: string, alt: string): SiteImage {
  const data = readFileSync(path.join(publicDir, folder, file));
  const { width, height } = imageSize(data);
  // The version changes with the picture, so a replaced image never shows an old cached copy.
  const version = createHash("sha256").update(data).digest("hex").slice(0, 8);
  const src = `/${path.posix.join(folder, encodeURIComponent(file))}?v=${version}`;
  return { src, width, height, alt };
}

/** Turns "02-live-monitor.png" into "Live monitor". */
function describe(file: string) {
  const words = file.replace(IMAGE, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/**
 * Finds a project's images when the site is built.
 * page-design.*, page-live.* and page-phone.* are whole pages for the "Figma to live" section.
 * still.* is the studio picture on the home page, still-day.* its day version. The screen fades in over it on hover.
 * thumb.* is the screen on the home page, thumb-night.* its night version, thumb-phones.* cut-out phones for an app.
 * cover.* is the large picture. design.* is the same page in Figma. cover-night.* is used in night mode. Every other image goes in the gallery, in name order.
 */
export function projectImages(slug: string, name: string) {
  const folder = `projects/${slug}`;
  const dir = path.join(publicDir, folder);
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => IMAGE.test(f)).sort() : [];
  const cover = files.find((f) => /^cover\./i.test(f));
  const pages = files.filter((f) => /^page-(design|live|phone)\./i.test(f));
  const page = (kind: string, alt: string) => {
    const file = pages.find((f) => f.toLowerCase().startsWith(`page-${kind}`));
    return file ? read(folder, file, `${name}: ${alt}`) : null;
  };
  const thumbs = files.filter((f) => /^thumb(-night|-phones)?\./i.test(f));
  const thumb = (start: string, alt: string) => {
    const file = thumbs.find((f) => f.toLowerCase().startsWith(start));
    return file ? read(folder, file, alt) : null;
  };
  const stills = files.filter((f) => /^still(-day)?\./i.test(f));
  const still = (start: string) => {
    const file = stills.find((f) => f.toLowerCase().startsWith(start));
    return file ? read(folder, file, "") : null;
  };
  const night = files.find((f) => /^cover-night\./i.test(f));
  const design = files.find((f) => /^design\./i.test(f));
  return {
    still: still("still."),
    stillDay: still("still-day."),
    thumb: thumb("thumb.", `A screen from ${name}`),
    thumbNight: thumb("thumb-night.", `A screen from ${name} in night mode`),
    thumbPhones: thumb("thumb-phones.", `Two phone screens from ${name}`),
    design: design ? read(folder, design, `${name}: the Figma design`) : null,
    pages: {
      design: page("design", "the Figma design"),
      live: page("live", "the live website"),
      phone: page("phone", "the live website on a phone"),
    },
    night: night ? read(folder, night, `${name} cover in night mode`) : null,
    cover: cover ? read(folder, cover, `${name} cover`) : null,
    gallery: files
      .filter((f) => f !== cover && f !== night && f !== design && !pages.includes(f) && !thumbs.includes(f) && !stills.includes(f))
      .map((f) => ({ ...read(folder, f, `${name}: ${describe(f)}`), caption: describe(f) })),
  };
}

/**
 * Finds your photos in public/ when the site is built.
 * "portrait-cutout" (no background) or "portrait" goes at the top of the home page.
 * "portrait-about" goes in About.
 */
export function photo(name: "portrait-cutout" | "portrait-about"): SiteImage | null {
  const file = readdirSync(publicDir).find((f) => IMAGE.test(f) && f.replace(IMAGE, "") === name);
  if (!file) return null;
  return read("", file, "Anik Hasan Ahmed");
}
