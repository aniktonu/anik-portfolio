import Image from "next/image";
import Link from "next/link";
import { Compare } from "@/components/compare";
import { Cover } from "@/components/cover";
import { Hero } from "@/components/hero";
import { ScrollText } from "@/components/scroll-text";
import { featured, moreWork } from "@/content/projects";
import { about, belief, capabilities, cvs, experience, site, steps } from "@/content/site";
import { photo, projectImages } from "@/lib/images";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "UI/UX Designer and Web Developer",
  url: site.url,
  email: `mailto:${site.email}`,
  worksFor: { "@type": "Organization", name: "Intellier Limited" },
  alumniOf: "American International University-Bangladesh",
  sameAs: [site.linkedin, site.dribbble],
};

export default function Home() {
  const aboutPhoto = photo("portrait-about");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />

      <Hero />

      <section id="work" className="wrap mt-24 sm:mt-36">
        <h2 className="title">Selected work</h2>
        <p className="lead mt-4 text-soft">Each project says what I did: design, build or both.</p>
        <div className="mt-12 space-y-20 sm:mt-16 sm:space-y-28">
          {featured.map((p) => {
            const { design, cover } = projectImages(p.slug, p.name);
            if (design && cover) {
              return (
                <article key={p.slug}>
                  <Compare design={design} live={cover} />
                  <div className="grid-12 mt-7 gap-y-3">
                    <div className="col-span-12 lg:col-span-7">
                      <p className="font-semibold text-accent">{p.did}</p>
                      <h3 className="mt-1 font-display text-4xl leading-none font-medium tracking-tight sm:text-6xl">
                        <Link href={`/work/${p.slug}`} className="decoration-2 underline-offset-8 hover:underline">{p.name}</Link>
                      </h3>
                    </div>
                    <div className="col-span-12 lg:col-span-5 lg:pt-7">
                      <p className="text-soft">{p.summary}</p>
                      <p className="mt-3"><Link href={`/work/${p.slug}`} className="link">Read the case study</Link></p>
                    </div>
                  </div>
                </article>
              );
            }
            return (
            <article key={p.slug} data-cursor="Open case study" className="group grid-12 relative items-end gap-y-6">
              <div className="col-span-12 lg:col-span-8">
                <div className="handles">
                  <div className="wireframe"><Cover project={p} /></div>
                </div>
              </div>
              <div className="col-span-12 lg:col-span-4">
                <p className="font-semibold text-accent">{p.did}</p>
                <h3 className="mt-1 font-display text-4xl leading-none font-medium tracking-tight">
                  <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-3 text-soft">{p.summary}</p>
              </div>
            </article>
            );
          })}
        </div>

        <h3 className="mt-24 text-2xl font-bold tracking-tight sm:mt-32">More work</h3>
        <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {moreWork.map((p) => (
            <article key={p.slug} data-cursor="Open case study" className="group relative">
              <div className="handles">
                <div className="wireframe"><Cover project={p} sizes="(min-width: 768px) 45vw, 100vw" /></div>
              </div>
              <p className="mt-5 font-semibold text-accent">{p.did}</p>
              <h4 className="text-2xl leading-tight font-bold tracking-tight">
                <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                  {p.name}
                </Link>
              </h4>
              <p className="mt-2 text-soft">{p.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="wrap grid-12 mt-28 gap-y-12 sm:mt-40">
        <div className="col-span-12 self-start lg:sticky lg:top-20 lg:col-span-5">
          <h2 className="title">How a brief becomes a product</h2>
          <p className="lead mt-4 text-soft">This is how it went on Nidle.</p>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <ol className="space-y-9">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3.25rem_1fr]">
                <span aria-hidden className="text-3xl leading-none font-extrabold text-accent tabular-nums">{i + 1}</span>
                <div>
                  <h3 className="text-xl leading-tight font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-1.5 text-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 border-t border-line pt-6">
            I use AI tools to get to a first version faster. I check and refine everything before it goes out.
          </p>
        </div>
      </section>

      <section className="wrap mt-28 sm:mt-40">
        <h2 className="title">What I can do</h2>
        <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {capabilities.map((c) => (
            <div key={c.title}>
              <dt className="text-xl font-bold tracking-tight">{c.title}</dt>
              <dd className="mt-1.5 max-w-[56ch] text-soft">{c.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap mt-28 sm:mt-44">
        <ScrollText text={belief} />
      </section>

      <section id="about" className="wrap mt-28 sm:mt-40">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <h2 className="title">A designer who also builds</h2>
            <div className="mt-8 max-w-[62ch] space-y-5">
              {about.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            {aboutPhoto && (
              <Image src={aboutPhoto.src} alt={aboutPhoto.alt} width={aboutPhoto.width} height={aboutPhoto.height} sizes="(min-width: 1024px) 30vw, 100vw" className="mb-10 h-auto w-full" />
            )}
            <h3 id="cv" className="text-xl font-bold tracking-tight">Download my CV</h3>
            <ul className="mt-3 space-y-2.5">
              {cvs.map((cv) => (
                <li key={cv.file}>
                  <a className="link" href={cv.file} download>{cv.label} (PDF)</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid-12 mt-20 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <h3 className="text-xl font-bold tracking-tight">Experience at Intellier Limited</h3>
            <ul className="mt-4 border-t border-line">
              {experience.map((e) => (
                <li key={e.role} className="flex flex-wrap justify-between gap-x-6 border-b border-line py-3.5">
                  <span className="font-semibold">{e.role}</span>
                  <span className="text-soft tabular-nums">{e.dates}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <h3 className="text-xl font-bold tracking-tight">Education</h3>
            <p className="mt-4">B.Sc. in Computer Science &amp; Software Engineering</p>
            <p className="text-soft">American International University-Bangladesh (AIUB), 2013 – 2018</p>
          </div>
        </div>
      </section>
    </>
  );
}
