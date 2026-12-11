"use client";

import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import Grainient from "@/components/reactbits/Grainient";
import ScrollExpand from "@/components/reactbits/ScrollExpand";
import { CtaButton } from "@/components/ui/CtaButton";
import type { Project } from "@/lib/site";
import { HeroCrumbs } from "./HeroCrumbs";
import { useHeroReveal } from "./useHeroReveal";

/** Mixes a hex colour toward black (target 0) or white (target 255). */
function mix(hex: string, target: 0 | 255, amount: number) {
  const value = Number.parseInt(hex.slice(1), 16);
  const channels = [value >> 16, (value >> 8) & 255, value & 255];
  return `#${channels
    .map((c) => Math.round(c + (target - c) * amount).toString(16).padStart(2, "0"))
    .join("")}`;
}

/**
 * Project page hero: the cover screenshot sits framed on a grainy gradient in the project's colours
 * (React Bits Grainient, stirs with the cursor). Scrolling opens the frame to full screen
 * (React Bits ScrollExpand), then the summary and live link fade in on top.
 */
export function ProjectHero({ project }: { project: Project }) {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroReveal(sectionRef);

  const [from, to] = project.accent;
  const cover = project.shots[0];
  const colors = ["#050308", mix(from, 0, 0.72), from, to, mix(to, 255, 0.25)];

  return (
    <section ref={sectionRef} aria-labelledby="page-title" className="relative bg-void">
      <ScrollExpand
        useWindowScroll
        src={cover.src}
        alt={cover.caption}
        startWidth={46}
        startHeight={50}
        smallStartWidth={86}
        smallStartHeight={32}
        startRadius={28}
        mediaZoom={1.05}
        scrollDistance={0.9}
        holdDistance={0.3}
        overlayScrim={0.4}
        background={
          <>
            <Grainient colors={colors} type="radial" speed={0.55} grainAmount={0.07} silk={0.5} />
            <div className="absolute inset-0 bg-linear-to-b from-void/75 via-void/5 to-void/85" />
          </>
        }
        title={
          <div data-hero-reveal>
            <div className="pointer-events-auto absolute inset-x-0 top-28 text-left font-sans text-base font-normal tracking-normal sm:top-32">
              <div className="container-x">
                <HeroCrumbs crumbs={[{ label: "Works", href: "/works" }, { label: project.name, href: `/works/${project.slug}` }]} />
                <p data-hero-fade className="mt-5 text-lead text-snow">
                  {project.category}
                </p>
                <p data-hero-fade className="mt-1 text-sm text-mist">
                  {project.client}
                </p>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-[7vh] text-left">
              <div className="container-x flex items-end justify-between gap-8">
                <h1
                  id="page-title"
                  data-hero-title
                  className="font-display text-[clamp(3rem,8.5vw,8.5rem)] leading-[0.9] font-semibold tracking-[-0.055em] text-snow"
                >
                  {project.name}
                </h1>
                <p
                  data-hero-fade
                  className="hidden shrink-0 items-center gap-2 pb-3 font-sans text-sm font-normal tracking-normal text-mist sm:flex"
                >
                  Scroll to open
                  <ArrowDown className="size-4 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
                </p>
              </div>
            </div>
          </div>
        }
      >
        <div className="mt-auto max-w-xl self-start rounded-3xl border border-white/12 bg-void/75 p-6 text-left text-snow shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:p-8">
          <p className="text-sm text-mist">{project.category}</p>
          <p className="mt-3 text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug font-light tracking-[-0.01em]">{project.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <CtaButton href={project.url} variant="light">
              Visit live site
              <span className="sr-only"> (opens in a new tab)</span>
            </CtaButton>
            {project.linkNote && <p className="max-w-xs text-sm text-snow/70">{project.linkNote}</p>}
          </div>
        </div>
      </ScrollExpand>
    </section>
  );
}
