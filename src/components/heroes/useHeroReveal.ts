"use client";

import type { RefObject } from "react";
import { useIntro } from "@/components/providers/IntroProvider";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Entrance for page heroes, run once the first-visit intro has finished:
 * `[data-hero-title]` reveals line by line (masked), `[data-hero-fade]` items rise in.
 * The content root must carry `data-hero-reveal` so it stays hidden until then.
 */
export function useHeroReveal(scope: RefObject<HTMLElement | null>, { splitTitle = true } = {}) {
  const { done } = useIntro();

  useGSAP(
    () => {
      if (!done) return;
      const root = scope.current;
      if (!root) return;
      gsap.set(root.querySelectorAll("[data-hero-reveal]"), { visibility: "visible" });
      if (prefersReducedMotion()) return;

      const title = root.querySelector<HTMLElement>("[data-hero-title]");
      if (title && splitTitle) {
        SplitText.create(title, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 115, duration: 1.3, ease: "expo.out", stagger: 0.1, delay: 0.15 }),
        });
      } else if (title) {
        gsap.from(title, { y: 40, autoAlpha: 0, filter: "blur(12px)", duration: 1.2, ease: "expo.out", delay: 0.1 });
      }

      gsap.from(root.querySelectorAll("[data-hero-fade]"), {
        y: 24,
        autoAlpha: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.3,
      });
    },
    { scope, dependencies: [done] },
  );

  return done;
}
