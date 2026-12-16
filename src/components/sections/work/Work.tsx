"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { AppLink } from "@/components/ui/AppLink";
import { CtaButton } from "@/components/ui/CtaButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { gsap, useGSAP } from "@/lib/gsap";
import { projects } from "@/lib/site";
import { ProjectArt } from "./ProjectArt";

const cardSize = "w-[86vw] shrink-0 snap-start sm:w-[72vw] lg:h-[min(64vh,640px)] lg:w-[min(54vw,880px)]";

/**
 * Home "What we've done": the section pins on desktop and vertical scrolling moves the project cards
 * sideways. On phones and with reduced motion it's a swipeable row instead.
 */
export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        if (!track) return;
        gsap.set(track, { overflow: "visible" });
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set(progressRef.current, { scaleX: self.progress }),
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-title"
      className="relative overflow-hidden bg-night py-24 sm:py-28 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-96 w-240 rounded-full bg-orchid/15 blur-[140px]"
      />

      <div className="container-x relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>Our work</Eyebrow>
          <h2 id="work-title" className="mt-5 text-h2 font-light">
            What we&apos;ve done
          </h2>
        </div>
        <div className="flex flex-col gap-6 lg:items-end">
          <p className="max-w-sm lg:text-right">
            Recent launches we designed, built and shipped. Open any project for the full story and screenshots.
          </p>
          <CtaButton href="/works" variant="outline" className="self-start lg:self-end">
            View all works
          </CtaButton>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar relative mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pl-gutter pr-gutter pb-2 lg:mt-14 lg:gap-6 lg:pb-0"
      >
        {projects.map((project) => {
          const href = `/works/${project.slug}`;
          return (
            <article
              key={project.slug}
              className={`${cardSize} group flex flex-col rounded-[28px] border border-white/10 bg-white/3 p-2.5`}
            >
              <AppLink
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className="block aspect-16/11 sm:aspect-video lg:aspect-auto lg:flex-1"
              >
                <ProjectArt project={project} />
              </AppLink>
              <div className="flex flex-col gap-4 px-3 pt-5 pb-3 sm:flex-row sm:items-end sm:justify-between sm:px-4">
                <div className="min-w-0">
                  <h3 className="text-h3 font-normal">{project.name}</h3>
                  <p className="mt-1 text-sm text-mist/80">{project.category}</p>
                  <p className="mt-3 max-w-md text-[0.95rem]">{project.summary}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <ul className="hidden flex-wrap justify-end gap-1.5 xl:flex">
                    {project.tags.slice(0, 2).map((tag) => (
                      <li key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-snow/80">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <AppLink
                    href={href}
                    aria-label={`View the ${project.name} project`}
                    className="grid size-12 shrink-0 place-items-center rounded-full bg-snow text-void transition-transform duration-500 ease-out-expo hover:rotate-45"
                  >
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </AppLink>
                </div>
              </div>
            </article>
          );
        })}

        <article
          className={`${cardSize} relative flex flex-col justify-end overflow-hidden rounded-[28px] border border-white/10 bg-brand p-8 sm:p-12`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-white/20 blur-[100px]"
          />
          <h3 className="relative max-w-[12ch] text-h2 font-light">Your project could be next.</h3>
          <p className="relative mt-5 max-w-md text-snow/85">
            Tell us what you&apos;re building and we&apos;ll come back with a plan and a quote that fits your budget.
          </p>
          <CtaButton
            href="/contact"
            variant="outline"
            className="relative mt-8 self-start border-white/40 bg-white/10 hover:bg-white/20"
          >
            Build your project
          </CtaButton>
        </article>
      </div>

      <div className="container-x mt-10 hidden lg:block" aria-hidden="true">
        <div className="h-px bg-white/10">
          <div ref={progressRef} className="h-px origin-left scale-x-0 bg-brand" />
        </div>
      </div>
    </section>
  );
}
