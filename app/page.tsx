import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Journey } from "@/components/journey";
import { Thumb } from "@/components/thumb";
import { ScrollText } from "@/components/scroll-text";
import { projects } from "@/content/projects";
import { about, belief, cvs, experience, extras, journeys, process, site, skills } from "@/content/site";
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

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export default function Home() {
  const portrait = photo("portrait-cutout");
  const aboutPhoto = photo("portrait-about");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />

      <section className="hero wrap">
        <h1 className="hero-title wide">
          <span className="sr-only">Anik Hasan Ahmed, </span>
          <span className="hero-line"><span className="mask"><span className="rise" style={delay(0.05)}>UI/UX Designer</span></span></span>{" "}
          <span className="hero-line">
            <span className="mask"><span className="rise" style={delay(0.14)}>and</span></span>{" "}
            {portrait && (
              <span className="hero-photo"><Image src={portrait.src} alt="" width={portrait.width} height={portrait.height} preload sizes="22rem" /></span>
            )}{" "}
            <span className="mask"><span className="rise" style={delay(0.2)}>Web</span></span>
          </span>{" "}
          <span className="hero-line"><span className="mask"><span className="rise" style={delay(0.28)}>Developer</span></span></span>
        </h1>
        <div className="hero-foot appear" style={delay(0.7)}>
          <p className="lead text-soft"><span className="text-ink">I’m Anik Hasan Ahmed.</span> I <strong className="key">design interfaces</strong> and <strong className="key">develop websites</strong>. For some projects I also <strong className="key">write the content</strong>, and I’ve written <strong className="key">SRS documents</strong> and user manuals. I’ve worked at Intellier Limited in Bangladesh since 2022.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#work" className="btn btn-solid">See my work</a>
            <a href="#cv" className="btn">Get my CV</a>
          </div>
        </div>
      </section>

      <section id="work" className="wrap pt-20 sm:pt-28">
        <h2 className="title">Selected work</h2>
        <p className="lead mt-5 max-w-[46ch] text-soft">Websites, web applications and a mobile app. Some I designed, some I also built.</p>
        <div className="works">
          {projects.filter((p) => p.onHome !== false).map((p) => (
            <article key={p.slug} className="work group">
              <Thumb project={p} sizes="(min-width: 768px) 46vw, 92vw" />
              <div className="work-name">
                <h3 className="heading"><Link href={`/work/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link></h3>
                <p className="mt-2 tabular-nums text-soft">
                  {p.did.split(/(, | and )/).map((part, i) => i % 2 ? part : <strong key={part} className="role">{part}</strong>)}
                  {p.years && <>, <span className="whitespace-nowrap">{p.years}</span></>}
                </p>
              </div>
              <p className="work-summary text-soft">{p.summary}</p>
              <span aria-hidden className="work-button btn btn-small">View project</span>
            </article>
          ))}
          <div className="work work-more">
            <h3 className="heading">Want the short version?</h3>
            <p className="mt-3 max-w-[40ch] text-soft">My CV covers my experience, skills and main projects on one page.</p>
            <a href="#cv" className="btn btn-solid mt-6">Get my CV</a>
          </div>
        </div>
      </section>

      <section id="how" className="mt-28 overflow-x-clip sm:mt-44">
        <div className="wrap">
          <h2 className="title max-w-[17ch]">From a Figma file to a live website</h2>
          <p className="lead mt-5 max-w-[46ch] text-soft">When a project needs both design and development, this is how I take it from start to finish.</p>
          <ol className="process">
            {process.map((step, i) => (
              <li key={step.title} style={{ "--at": i } as CSSProperties}>
                <span aria-hidden className="process-dot">{i + 1}</span>
                <h3 className="heading">{step.title}</h3>
                <p className="mt-2 max-w-[28ch] text-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        {journeys.map((j) => <Journey key={j.slug} {...j} pages={projectImages(j.slug, j.name).pages} />)}
      </section>

      <section id="skills" className="overflow-x-clip mt-28 sm:mt-44">
        <div className="skills">
          <div className="skills-stage wrap">
            <h2 className="title max-w-[16ch]">Two skills, one person</h2>
            <div className="mt-12 grid gap-x-16 gap-y-16 lg:grid-cols-2">
              {skills.map((s) => (
                <div key={s.title} className="skill">
                  <h3 className="title skill-name">{s.title}</h3>
                  <p className="mt-4 max-w-[44ch] text-soft">{s.text}</p>
                  <ul className="mt-7">
                    {s.list.map((item, i) => <li key={item} className="row" style={{ "--at": i } as CSSProperties}>{item}</li>)}
                  </ul>
                  <p className="mt-4 text-soft">{s.tools}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <dl className="wrap mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {extras.map((e) => (
            <div key={e.title}>
              <dt className="font-semibold">{e.title}</dt>
              <dd className="mt-2 text-soft">{e.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap mt-32 sm:mt-52"><ScrollText text={belief} /></section>

      <section id="about" className="wrap mt-28 sm:mt-44">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <h2 className="title">A designer who also builds</h2>
            <div className="mt-8 max-w-[58ch] space-y-5 text-soft">
              {about.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
          {aboutPhoto && (
            <div className="open col-span-12 lg:col-span-5 lg:col-start-8">
              <Image src={aboutPhoto.src} alt={aboutPhoto.alt} width={aboutPhoto.width} height={aboutPhoto.height} sizes="(min-width: 1024px) 40vw, 100vw" className="h-auto w-full" />
            </div>
          )}
        </div>

        <div className="grid-12 mt-24 gap-y-14 sm:mt-32">
          <div className="col-span-12 lg:col-span-6">
            <h3 className="heading">Experience at Intellier Limited</h3>
            <ol className="timeline mt-8">
              {experience.map((e) => (
                <li key={e.role}>
                  <p className="font-semibold">{e.role}</p>
                  <p className="text-soft tabular-nums">{e.dates}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <h3 id="cv" className="heading">Download my CV</h3>
            <ul className="mt-6">
              {cvs.map((cv) => (
                <li key={cv.file}><a className="row cv" href={cv.file} download><span>{cv.label}</span><span className="text-soft">PDF</span></a></li>
              ))}
            </ul>
            <h3 className="heading mt-14">Education</h3>
            <p className="mt-4">B.Sc. in Computer Science &amp; Software Engineering</p>
            <p className="text-soft">American International University-Bangladesh (AIUB), 2013 – 2018</p>
          </div>
        </div>
      </section>
    </>
  );
}
