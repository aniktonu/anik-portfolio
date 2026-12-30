import type { CSSProperties } from "react";
import Image from "next/image";
import type { Block, Project } from "@/content/projects";
import { projectImages, storyImage } from "@/lib/images";
import { PageWindows } from "./journey";

function Intro({ title, text }: { title: string; text: string | string[] }) {
  return (
    <div className="story-intro">
      <h2 className="title">{title}</h2>
      <div className="lead space-y-5 text-soft">{[text].flat().map((t) => <p key={t}>{t}</p>)}</div>
    </div>
  );
}

function StoryBlock({ block: b, project: { slug, name } }: { block: Block; project: Project }) {
  if (b.kind === "text") {
    return (
      <>
        <Intro title={b.title} text={b.text} />
        {b.pair && (
          <div className="pair">
            {b.pair.map(({ image: file, caption }) => {
              const image = storyImage(slug, file, caption);
              return (
                <figure key={file}>
                  <Image src={image.src} alt={image.alt} width={image.width} height={image.height} quality={90} sizes="(min-width: 768px) 46vw, 92vw" />
                  <figcaption>{caption}</figcaption>
                </figure>
              );
            })}
          </div>
        )}
      </>
    );
  }

  if (b.kind === "pages") {
    return (
      <div className="journey">
        <Intro {...b} />
        <PageWindows
          file={b.file}
          url={b.url}
          designNote={b.designNote}
          liveNote={b.liveNote}
          pages={{ design: storyImage(slug, b.design, `${name}: ${b.designNote}`), live: storyImage(slug, b.live, `${name}: ${b.liveNote}`), phone: null }}
        />
      </div>
    );
  }

  if (b.kind === "features") {
    return (
      <>
        <h2 className="title">{b.title}</h2>
        <div className="features">
          {b.items.map((item) => {
            const image = storyImage(slug, item.image, item.alt);
            return (
              <section key={item.title} className="feature">
                <div>
                  <h3 className="heading">{item.title}</h3>
                  <p className="mt-3 max-w-[38ch] text-soft">{item.text}</p>
                </div>
                <Image src={image.src} alt={image.alt} width={image.width} height={image.height} quality={90} sizes="(min-width: 1024px) 60vw, 92vw" />
              </section>
            );
          })}
        </div>
      </>
    );
  }

  if (b.kind === "phones") {
    return (
      <div className="phones">
        <div>
          <h2 className="title">{b.title}</h2>
          <p className="lead mt-6 max-w-[34ch] text-soft">{b.text}</p>
        </div>
        {b.images.map(({ image: file, alt }) => {
          const image = storyImage(slug, file, alt);
          return <Image key={file} src={image.src} alt={alt} width={image.width} height={image.height} quality={90} sizes="(min-width: 768px) 20rem, 44vw" />;
        })}
      </div>
    );
  }

  if (b.kind === "modes") {
    const { cover, night } = projectImages(slug, name);
    if (!cover || !night) return null;
    return (
      <>
        <Intro {...b} />
        <div className="day-night" style={{ aspectRatio: `${cover.width} / ${cover.height}` } as CSSProperties}>
          <Image fill src={cover.src} alt={`${name} in day mode`} quality={90} sizes="92vw" />
          <Image fill src={night.src} alt={`${name} in night mode`} quality={90} sizes="92vw" className="day-night-top" />
        </div>
      </>
    );
  }

  return (
    <>
      <Intro {...b} />
      <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
        {[{ title: "Ready", list: b.done }, { title: "Still to come", list: b.next }].map(({ title, list }) => (
          <div key={title}>
            <h3 className="heading">{title}</h3>
            <ul className="mt-5">{list.map((item) => <li key={item} className="row">{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </>
  );
}

/** A longer project page. The words are in content/projects.ts. */
export function Story({ project, blocks }: { project: Project; blocks: Block[] }) {
  return <div className="story">{blocks.map((block) => <section key={block.title}><StoryBlock block={block} project={project} /></section>)}</div>;
}
