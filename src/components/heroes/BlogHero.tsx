"use client";

import { useRef } from "react";
import DecryptedText from "@/components/reactbits/DecryptedText";
import FaultyTerminal from "@/components/reactbits/FaultyTerminal";
import { HeroCrumbs } from "./HeroCrumbs";
import { useHeroReveal } from "./useHeroReveal";

/** Blog: a glitchy terminal of code glyphs behind a title that decrypts into place. */
export function BlogHero() {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroReveal(sectionRef, { splitTitle: false });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="page-title"
      className="relative isolate flex min-h-[86svh] flex-col overflow-hidden bg-void"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20 opacity-70">
        <FaultyTerminal
          tint="#b026e8"
          glyphs="characters"
          scale={1.4}
          brightness={0.75}
          scanlineIntensity={0.4}
          glitchAmount={0.8}
          flickerAmount={0.6}
          curvature={0.15}
          mouseReact
          mouseStrength={0.3}
          pageLoadAnimation
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_25%_75%,rgb(5_3_8/0.92),rgb(5_3_8/0.35)_70%,transparent)]"
      />

      <div data-hero-reveal className="container-x mt-auto pt-40 pb-16 lg:pb-24">
        <HeroCrumbs crumbs={[{ label: "Blog", href: "/blog" }]} />
        <h1 id="page-title" data-hero-title className="mt-6 max-w-[14ch] text-page font-light text-snow">
          <DecryptedText
            text="Notes from the build"
            animateOn="view"
            sequential
            revealDirection="start"
            speed={45}
            characters="{}<>/;=01#$&*"
            encryptedClassName="text-magenta"
          />
        </h1>
        <p data-hero-fade className="mt-8 max-w-xl text-lead text-snow/85">
          Practical guides on websites, apps, testing and AI — written by the people who build them.
        </p>
      </div>
    </section>
  );
}
