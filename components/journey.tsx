import Image from "next/image";
import type { SiteImage } from "@/lib/images";

type Props = {
  name: string;
  url: string;
  part: string;
  text: string;
  designNote: string;
  liveNote: string;
  pages: { design: SiteImage | null; live: SiteImage | null; phone: SiteImage | null };
};

function Page({ image, sizes }: { image: SiteImage; sizes: string }) {
  return (
    <div className="window-view page-move">
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} />
    </div>
  );
}

/** A Figma file, a browser and a phone. The whole page moves inside each one. Shows only the windows that have a picture. */
export function PageWindows({ file, url, designNote, liveNote, pages }: Pick<Props, "url" | "designNote" | "liveNote" | "pages"> & { file: string }) {
  const { design, live, phone } = pages;
  const wide = "(min-width: 1024px) 60vw, 92vw";
  return (
      <div className="journey-windows">
        {design && (
          <figure className="window window-figma">
            <span aria-hidden className="window-name">{file}</span>
            <div className="corners"><Page image={design} sizes={wide} /></div>
            <figcaption>{designNote}</figcaption>
          </figure>
        )}
        {live && (
          <figure className="window window-live">
            <div className="browser">
              <div className="browser-bar"><i /><i /><i /><a href={`https://${url}/`}>{url}</a></div>
              <Page image={live} sizes={wide} />
            </div>
            <figcaption>{liveNote}</figcaption>
          </figure>
        )}
        {phone && (
          <figure className="window phone">
            <div className="window-view"><Image src={phone.src} alt={phone.alt} width={phone.width} height={phone.height} sizes="(min-width: 1024px) 25vw, 46vw" /></div>
          </figure>
        )}
      </div>
  );
}

/** One project, from its Figma design to the live website. */
export function Journey({ name, url, part, text, designNote, liveNote, pages }: Props) {
  return (
    <article className="journey wrap">
      <PageWindows file={`${name}, version 1`} {...{ url, designNote, liveNote, pages }} />
      <div className="journey-text">
        <div>
          <h3 className="heading">{name}</h3>
          <p className="mt-2 font-semibold">{part}</p>
        </div>
        <p className="mt-4 max-w-[52ch] text-soft lg:mt-0">{text}</p>
      </div>
    </article>
  );
}
