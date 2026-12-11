"use client";

import { useRef } from "react";
import Ballpit from "@/components/reactbits/Ballpit";
import HoloCard from "@/components/reactbits/HoloCard";
import { CtaButton } from "@/components/ui/CtaButton";
import { HeroCrumbs } from "./HeroCrumbs";
import { useHeroReveal } from "./useHeroReveal";

/** Careers: a pit of brand-coloured balls that follow the cursor, and a holographic crew pass to tilt. */
export function CareersHero() {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroReveal(sectionRef);

  return (
    <section ref={sectionRef} aria-labelledby="page-title" className="relative isolate overflow-hidden bg-void">
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Ballpit
          count={70}
          colors={["#7b2ff7", "#b026e8", "#f2389c", "#2ee6d6"]}
          material="gloss"
          minSize={0.45}
          maxSize={1.1}
          gravity={0.6}
          followCursor
          clickEffect="burst"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-void via-void/80 to-void/10 lg:via-void/60"
      />

      <div data-hero-reveal className="container-x grid min-h-svh items-center gap-14 pt-36 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <HeroCrumbs crumbs={[{ label: "Careers", href: "/careers" }]} />
          <h1 id="page-title" data-hero-title className="mt-6 max-w-[12ch] text-page font-light text-snow">
            Build the future with us
          </h1>
          <p data-hero-fade className="mt-8 max-w-xl text-lead text-snow/85">
            We&apos;re a remote-first team of developer friends. If you love shipping good software and learning
            together, we&apos;d like to hear from you.
          </p>
          <div data-hero-fade className="mt-10">
            <CtaButton href="#apply">Apply now</CtaButton>
          </div>
        </div>

        <div data-hero-fade className="hidden justify-center lg:col-span-4 lg:col-start-9 lg:flex">
          <HoloCard image="/brand/crew-pass.jpg" alt="Brotobros crew pass with space for your name" preset="rainbow" intensity={0.45} glare={0.5} width={320} radius={24} idle />
        </div>
      </div>
    </section>
  );
}
