"use client";

import { useRef } from "react";
import { useIntro } from "@/components/providers/IntroProvider";
import { INTRO_STORAGE_KEY } from "@/lib/constants";
import { Logo } from "@/components/ui/Logo";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * First-visit intro: a counter fills, then the curtain lifts into the hero.
 * Skipped for repeat visits in the same session (see the inline script in layout.tsx)
 * and for visitors who prefer reduced motion.
 */
export function Preloader() {
  const { finish } = useIntro();
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (html.dataset.intro === "seen" || prefersReducedMotion()) {
        finish(false);
        return;
      }

      html.style.overflow = "hidden";
      const counter = { value: 0 };

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          html.style.overflow = "";
          html.dataset.intro = "seen";
          try {
            sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
          } catch {
            /* storage unavailable — intro simply plays again next time */
          }
        },
      });

      tl.from("[data-preloader-mark]", { scale: 0.6, autoAlpha: 0, duration: 0.8, ease: "expo.out" })
        .to(
          counter,
          {
            value: 100,
            duration: 1.4,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = String(Math.round(counter.value));
            },
          },
          0.1,
        )
        .to(barRef.current, { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0.1)
        .add(() => finish(true), "-=0.05")
        .to(rootRef.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 1,
          ease: "expo.inOut",
        });

      // Start once fonts are ready so the hero split lines are measured correctly.
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      const timeout = new Promise((resolve) => setTimeout(resolve, 1200));
      Promise.race([fontsReady, timeout]).then(() => tl.play());

      return () => {
        html.style.overflow = "";
      };
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      data-preloader
      aria-hidden="true"
      className="fixed inset-0 z-100 flex flex-col bg-void [clip-path:inset(0%_0%_0%_0%)]"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-144 -translate-1/2 rounded-full bg-violet/20 blur-[140px]" />
      <div className="relative grid flex-1 place-items-center">
        <div data-preloader-mark>
          <Logo variant="full" decorative className="h-16 sm:h-20" />
        </div>
      </div>
      <div className="container-x relative flex items-end justify-end pb-8">
        <p className="font-display text-[clamp(3.5rem,9vw,7rem)] leading-none font-light tracking-tighter text-snow tabular-nums">
          <span ref={countRef}>0</span>
        </p>
      </div>
      <div className="h-px w-full bg-white/10">
        <div ref={barRef} className="h-px origin-left scale-x-0 bg-brand" />
      </div>
    </div>
  );
}
