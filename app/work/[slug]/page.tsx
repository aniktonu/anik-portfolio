import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/cover";
import { caseStudies } from "@/content/projects";
import { projectImages } from "@/lib/images";

type Props = { params: Promise<{ slug: string }> };

// Only the projects listed in content/projects.ts exist. Anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project?.caseStudy) return {};
  const description = project.caseStudy.intro;
  return {
    title: project.name,
    description,
    openGraph: { title: project.name, description, url: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((p) => p.slug === slug);
  const project = caseStudies[index];
  if (!project?.caseStudy) notFound();

  const { intro, facts, sections } = project.caseStudy;
  const { cover, gallery } = projectImages(slug, project.name);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article className="wrap pt-12 sm:pt-16">
      <p className="font-semibold text-accent">{project.did}</p>
      <h1 className="mt-2 max-w-[12ch] text-[clamp(2rem,11vw,7.5rem)] leading-[0.94] font-extrabold tracking-[-0.045em]">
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

      {cover && <div className="mt-12"><Cover project={project} preload /></div>}

      <div className="mt-16 space-y-14 sm:mt-24 sm:space-y-20">
        {sections.map((s) => (
          <section key={s.title} className="grid-12 gap-y-4">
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
        ))}
      </div>

      {gallery.length > 0 && (
        <div className="mt-20 space-y-8 sm:mt-28">
          {gallery.map((img) => (
            <Image key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 1312px) 1200px, 92vw" className="mx-auto h-auto max-w-full border border-line" />
          ))}
        </div>
      )}

      <p className="mt-24 border-t border-line pt-8 sm:mt-32">
        <span className="block text-soft">Next project</span>
        <Link href={`/work/${next.slug}`} className="link text-3xl font-bold tracking-tight">{next.name}</Link>
      </p>
    </article>
  );
}
