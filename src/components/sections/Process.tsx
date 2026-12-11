"use client";

import { useRef } from "react";
import { CtaButton } from "@/components/ui/CtaButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { process } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/utils";

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = prefersReducedMotion();

      if (!reduced) {
        gsap.fromTo(
          fillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: listRef.current, start: "top 60%", end: "bottom 60%", scrub: true },
          },
        );
      }

      // Light up each step's marker as the progress line reaches it.
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 60%",
          end: "max",
          toggleClass: { targets: step, className: "is-active" },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section id="process" ref={sectionRef} aria-labelledby="process-title" className="relative bg-night py-28 sm:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow>How we work</Eyebrow>
            <h2 id="process-title" className="mt-5 text-h2 font-light">
              From first call to launch day
            </h2>
            <p className="mt-6 max-w-md text-lead">
              A clear four-step process, so you always know what&apos;s happening and what comes next.
            </p>
            <CtaButton href="/contact" className="mt-10">
              Build your project
            </CtaButton>
          </div>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <div aria-hidden="true" className="absolute top-7 bottom-7 left-7 w-px bg-white/10">
            <div ref={fillRef} className="size-full origin-top bg-linear-to-b from-violet via-orchid to-magenta" />
          </div>

          <ol ref={listRef} className="relative space-y-5">
          {process.map((step, index) => (
            <li key={step.title} data-step className="group relative flex gap-5 sm:gap-7">
              <span
                aria-hidden="true"
                className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-white/15 bg-night font-display text-lg text-snow/70 transition-[background-color,border-color,color,box-shadow] duration-500 group-[.is-active]:border-transparent group-[.is-active]:bg-brand group-[.is-active]:text-snow group-[.is-active]:shadow-[0_0_30px_rgb(242_56_156/0.5)]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 rounded-[26px] border border-white/10 bg-white/2.5 p-6 sm:p-8">
                <h3 className="text-h3 font-normal">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed">{step.description}</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-3">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-sm text-snow/85">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-magenta" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
