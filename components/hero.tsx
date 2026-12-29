import Image from "next/image";
import { photo } from "@/lib/images";
import { Measure } from "./measure";
import { Split } from "./split";

/** One side of the hero. Both sides use the same layout, so they always line up. */
function Side({ drawn = false }: { drawn?: boolean }) {
  const portrait = photo(drawn ? "portrait-drawing" : "portrait-cutout");
  const Title = drawn ? "div" : "h1";

  return (
    <div className={`hero ${drawn ? "hero-drawn" : "hero-built"}`}>
      {drawn && <div className="hero-columns">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>}
      <Title className="hero-title">
        <span>I design it,{drawn && <Measure name="Heading" show="font" />}</span>{" "}
        <span>I build it.{drawn && <Measure name="Heading" show="font" />}</span>
      </Title>
      {portrait && (
        <div className="hero-portrait">
          {drawn && <Measure name="Portrait" />}
          <Image src={portrait.src} alt={drawn ? "" : portrait.alt} width={portrait.width} height={portrait.height} preload sizes="(min-width: 1024px) 45vw, 27rem" draggable={false} />
        </div>
      )}
      <p className="hero-text">
        I’m Anik, a UI/UX designer and web developer in Bangladesh. I turn rough briefs into clear interfaces in Figma.
      </p>
      <div className="hero-text">
        <p>Then I build them as working WordPress websites. I’ve done both at Intellier Limited since 2022.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href="#work" data-cursor="" className="btn btn-solid">See my work</a>
          <a href="#contact" data-cursor="" className="btn">Contact me</a>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <Split intro="load" design={<Side drawn />} className="hero-split">
      <Side />
    </Split>
  );
}
