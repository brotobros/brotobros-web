"use client";

import { useRef } from "react";
import { Code2, Globe2, LifeBuoy, Wallet, type LucideIcon } from "lucide-react";
import { useIntro } from "@/components/providers/IntroProvider";
import { CtaButton } from "@/components/ui/CtaButton";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { heroPromises } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/utils";
import Magnet from "@/components/reactbits/Magnet";
import RotatingText from "@/components/reactbits/RotatingText";
import { CodeGalaxy } from "./CodeGalaxy";

const rotatingServices = ["websites", "web apps", "mobile apps", "AI products", "test automation"];

const promiseIcons: Record<(typeof heroPromises)[number]["icon"], LucideIcon> = {
  code: Code2,
  wallet: Wallet,
  globe: Globe2,
  support: LifeBuoy,
};

export function Hero() {
  const { done, played } = useIntro();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const galaxyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!done) return;
      gsap.set(contentRef.current, { visibility: "visible" });
      if (prefersReducedMotion()) return;

      const delay = played ? 0.05 : 0.2;

      SplitText.create(titleRef.current, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.12,
            delay,
          }),
      });

      gsap
        .timeline({ delay })
        .from("[data-hero-sub]", { y: 24, autoAlpha: 0, duration: 1 }, 0.4)
        .from("[data-hero-cta] > *", { y: 20, autoAlpha: 0, stagger: 0.1 }, 0.55)
        .from(
          "[data-hero-rule]",
          { scaleX: 0, transformOrigin: "left center", duration: 1.6, ease: "expo.inOut" },
          0.5,
        )
        .from("[data-hero-promise]", { y: 16, autoAlpha: 0, stagger: 0.08 }, 0.8);

      // Galaxy drifts back as the hero scrolls away.
      gsap.to(galaxyRef.current, {
        scale: 1.18,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: sectionRef, dependencies: [done, played] },
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-void"
    >
      <div ref={galaxyRef} className="absolute inset-0 -z-20">
        <CodeGalaxy bloom={done} className="size-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-linear-to-t from-void via-void/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-1/2 bg-linear-to-r from-void/70 to-transparent lg:block"
      />

      <div ref={contentRef} data-hero-reveal className="container-x mt-auto pt-40 pb-8 sm:pb-10">
        <h1
          id="hero-title"
          ref={titleRef}
          className="font-brand text-[clamp(3.2rem,10vw,9.75rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-snow"
        >
          We code
          <br />
          the future
          <span
            aria-hidden="true"
            className="ml-[0.06em] inline-block h-[0.74em] w-[0.06em] translate-y-[0.04em] animate-caret bg-brand"
          />
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <div data-hero-sub className="max-w-xl">
            <p className="text-lead text-snow/80">Still waiting for growth? Let&apos;s build it together.</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-brand text-[clamp(1.35rem,2.3vw,1.9rem)] font-semibold tracking-[-0.02em] text-snow">
              We build
              <RotatingText
                texts={rotatingServices}
                effect="flip"
                highlight
                highlightColor="#b026e8"
                rotationInterval={2400}
                staggerDuration={0.02}
                splitBy="characters"
                mainClassName="rounded-xl"
              />
            </p>
          </div>
          <div data-hero-cta className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Magnet padding={70} magnetStrength={4} maxOffset={14}>
              <CtaButton href="/contact">Build your project</CtaButton>
            </Magnet>
            <CtaButton href="/works" variant="link">
              See our work
            </CtaButton>
          </div>
        </div>

        <div data-hero-rule className="mt-12 h-px w-full bg-white/12 lg:mt-14" />

        <ul className="grid grid-cols-2 gap-x-6 gap-y-5 pt-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
          {heroPromises.map(({ icon, label }) => {
            const Icon = promiseIcons[icon];
            return (
              <li data-hero-promise key={label} className="flex items-center gap-3 lg:justify-center lg:px-6 lg:first:justify-start lg:first:pl-0 lg:last:justify-end lg:last:pr-0">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/12 bg-white/4 text-snow">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="text-sm leading-snug text-snow/85">{label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
