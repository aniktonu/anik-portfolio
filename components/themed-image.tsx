import Image from "next/image";
import type { SiteImage } from "@/lib/images";

/** A project screen. If the project has a night version, the screen changes with the site's mode. */
export function ThemedImage({ day, night, sizes, preload = false }: { day: SiteImage; night: SiteImage | null; sizes: string; preload?: boolean }) {
  const shared = { fill: true, sizes, className: "object-cover object-top" };
  if (!night) return <Image {...shared} src={day.src} alt={day.alt} preload={preload} />;
  return (
    <>
      <Image {...shared} src={day.src} alt={day.alt} className={`${shared.className} only-day`} />
      <Image {...shared} src={night.src} alt={night.alt} className={`${shared.className} only-night`} />
    </>
  );
}
