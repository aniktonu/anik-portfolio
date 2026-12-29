import { Fragment } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Compare } from "@/components/compare";
import { Cover } from "@/components/cover";
import { projects } from "@/content/projects";
import { projectImages, type SiteImage } from "@/lib/images";

function Figure({ image }: { image: SiteImage }) {
  return (
    <figure>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 1312px) 1200px, 92vw"
        className="h-auto w-full border border-line"
      />
      <figcaption className="mt-3 text-base text-soft">{image.caption}</figcaption>
    </figure>
  );
}

type Props = { params: Promise<{ slug: string }> };

// Only the projects listed in content/projects.ts exist. Anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const description = project.caseStudy.intro;
  return {
    title: project.name,
    description,
    openGraph: { title: project.name, description, url: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const { intro, facts, sections } = project.caseStudy;
  const { cover, design, gallery } = projectImages(slug, project.name);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="wrap pt-12 sm:pt-16">
      <p className="font-semibold text-accent">{project.did}</p>
      <h1 className="mt-2 max-w-[12ch] font-display text-[clamp(2.4rem,11vw,7.5rem)] leading-[0.94] font-medium tracking-[-0.035em]">
        {project.name}
      </h1>
      <p className="lead mt-8 max-w-[52ch] text-soft">{intro}</p>

      <dl className="mt-12 grid gap-x-8 gap-y-6 border-y border-line py-7 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-base text-soft">{f.label}</dt>
            <dd className="font-semibold">
              {f.href ? <a className="link" href={f.href}>{f.value}</a> : f.value}
            </dd>
          </div>
        ))}
      </dl>

      {cover && (
        <div className="mt-12">
          {design ? <Compare design={design} live={cover} /> : <Cover project={project} preload />}
        </div>
      )}

      <div className="mt-16 space-y-14 sm:mt-24 sm:space-y-20">
        {sections.map((s, i) => (
          <Fragment key={s.title}>
            <section className="grid-12 gap-y-4">
              <h2 className="col-span-12 text-2xl leading-tight font-bold tracking-tight lg:col-span-4">{s.title}</h2>
              <div className="col-span-12 max-w-[62ch] space-y-5 lg:col-span-8">
                {s.text?.map((t) => <p key={t}>{t}</p>)}
                {s.list && (
                  <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                    {s.list.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
              </div>
            </section>
            {/* The first image comes right after "What I did". */}
            {i === 1 && gallery[0] && <Figure image={gallery[0]} />}
          </Fragment>
        ))}
        {gallery.slice(1).map((image) => <Figure key={image.src} image={image} />)}
      </div>

      <p className="mt-24 border-t border-line pt-8 sm:mt-32">
        <span className="block text-soft">Next project</span>
        <Link href={`/work/${next.slug}`} className="link text-3xl font-bold tracking-tight">{next.name}</Link>
      </p>
      <p className="mt-6"><Link href="/#work" className="link">See all projects</Link></p>
    </article>
  );
}
