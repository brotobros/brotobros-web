"use client";

import { useRef } from "react";
import SoftAurora from "@/components/reactbits/SoftAurora";
import VariableProximity from "@/components/reactbits/VariableProximity";
import { CtaButton } from "@/components/ui/CtaButton";
import { about } from "@/lib/site";
import { HeroCrumbs } from "./HeroCrumbs";
import { useHeroReveal } from "./useHeroReveal";

/** About: centred composition over a soft aurora; the headline thickens wherever the cursor goes. */
export function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroReveal(sectionRef, { splitTitle: false });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="page-title"
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-void px-5 pt-36 pb-20 text-center"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <SoftAurora color1="#7b2ff7" color2="#f2389c" brightness={0.9} enableMouseInteraction clickPulse opacity={0.9} />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-void to-transparent" />

      <div data-hero-reveal className="relative flex max-w-6xl flex-col items-center">
        <HeroCrumbs crumbs={[{ label: "About", href: "/about" }]} center />

        <h1
          id="page-title"
          data-hero-title
          className="mt-8 font-display text-[clamp(3.2rem,9.5vw,9rem)] leading-[0.95] tracking-[-0.045em] text-snow"
        >
          <VariableProximity
            label="A crew of developer friends"
            containerRef={sectionRef}
            fromFontVariationSettings="'wght' 300, 'opsz' 96"
            toFontVariationSettings="'wght' 800, 'opsz' 96"
            radius={170}
            falloff="gaussian"
            className="font-display"
          />
        </h1>

        <p data-hero-fade className="mt-8 max-w-2xl text-lead text-snow/85">
          We started Brotobros to build the kind of software we&apos;d want to buy: well made, fairly priced, and
          delivered by the people who actually write the code.
        </p>

        <div data-hero-fade className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <CtaButton href="/contact">Build your project</CtaButton>
          <CtaButton href="/works" variant="link">
            See our work
          </CtaButton>
        </div>

        <dl data-hero-fade className="mt-16 grid w-full max-w-3xl grid-cols-3 divide-x divide-white/12 rounded-3xl border border-white/12 bg-void/40 py-5 backdrop-blur-xl">
          {about.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse items-center gap-1 px-3">
              <dt className="text-xs text-mist sm:text-sm">{stat.label}</dt>
              <dd className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-none font-semibold tracking-tighter text-snow">
                {stat.value}
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
