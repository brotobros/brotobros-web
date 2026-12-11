"use client";

import { useRef } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import Orb from "@/components/reactbits/Orb";
import TextType from "@/components/reactbits/TextType";
import { contact, site } from "@/lib/site";
import { HeroCrumbs } from "./HeroCrumbs";
import { useHeroReveal } from "./useHeroReveal";

const hooks = ["Got an idea?", "A stubborn bug?", "A bold startup dream?"];

/** Contact: a glowing orb that reacts to the cursor, with the hook questions typing out underneath. */
export function ContactHero() {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="page-title"
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-void px-5 pt-32 pb-16 text-center"
    >
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[min(56rem,140vw)] -translate-1/2">
        <Orb colors={["#b026e8", "#f2389c", "#2a0a5e"]} backgroundColor="#050308" hoverIntensity={0.6} rotateOnHover clickPulse glow={1.1} />
      </div>

      <div data-hero-reveal className="pointer-events-none relative flex flex-col items-center">
        <div className="pointer-events-auto">
          <HeroCrumbs crumbs={[{ label: "Contact", href: "/contact" }]} center />
        </div>
        <h1 id="page-title" data-hero-title className="mt-6 text-page font-light text-snow">
          {contact.heading}
        </h1>
        <p data-hero-fade className="mt-6 min-h-[1.6em] font-brand text-[clamp(1.25rem,2.4vw,1.9rem)] font-semibold tracking-[-0.02em] text-snow/90">
          <TextType
            text={hooks}
            as="span"
            typingSpeed={55}
            deletingSpeed={30}
            pauseDuration={1800}
            loop
            cursorStyle="bar"
            cursorColor="#f2389c"
          />
        </p>

        <div data-hero-fade className="pointer-events-auto mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${site.email}`}
            className="rounded-full border border-white/20 bg-void/50 px-6 py-3.5 font-medium text-snow backdrop-blur-xl transition-colors hover:border-white/40"
          >
            {site.email}
          </a>
          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3.5 font-medium text-void transition-transform hover:-translate-y-0.5"
          >
            <FaWhatsapp className="size-5" aria-hidden="true" />
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
