"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

type PageTransitionContextValue = {
  /** Navigate to an internal href with the blur-dissolve transition. Same-page hashes just scroll. */
  navigate: (href: string) => void;
};

const PageTransitionContext = createContext<PageTransitionContextValue | null>(null);

/** The swappable page content (main + footer). Fixed UI like the header stays outside it. */
const getPage = () => document.querySelector<HTMLElement>("[data-page]");

/**
 * Blur dissolve between pages:
 * the current page softly blurs, lifts and fades into a brand glow while a gradient
 * progress bar runs along the top; the next page then settles in from the blur.
 * The layout wraps the swappable content (main + footer) in an element with `data-page`.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollTo, stop, start, resize } = useSmoothScroll();
  const barRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const previousPath = useRef(pathname);

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);

      if (url.pathname === window.location.pathname) {
        if (url.hash) {
          window.history.replaceState(null, "", url.hash);
          scrollTo(url.hash);
        } else {
          scrollTo(0);
        }
        return;
      }

      if (busy.current) return;
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }

      busy.current = true;
      stop();
      const page = getPage();
      gsap.killTweensOf([page, barRef.current, glowRef.current]);
      gsap
        .timeline()
        .set(barRef.current, { autoAlpha: 1, scaleX: 0 })
        .to(barRef.current, { scaleX: 0.72, duration: 0.9, ease: "power3.out" }, 0)
        .to(glowRef.current, { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0)
        .to(
          page,
          { autoAlpha: 0, y: -28, scale: 0.985, filter: "blur(12px)", duration: 0.45, ease: "power2.in" },
          0,
        )
        .add(() => router.push(href, { scroll: false }), 0.42);
    },
    [router, scrollTo, stop],
  );

  // New route rendered: reset scroll, then let the page settle in from the blur.
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const hash = window.location.hash;
    const navigated = busy.current;
    const page = getPage();

    if (navigated) scrollTo(0, { immediate: true });
    start();
    resize();

    if (!page || prefersReducedMotion()) {
      busy.current = false;
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    gsap
      .timeline({
        onComplete: () => {
          busy.current = false;
          gsap.set(page, { clearProps: "transform,filter,opacity,visibility" });
          ScrollTrigger.refresh();
          if (hash) scrollTo(hash);
        },
      })
      .to(barRef.current, { scaleX: 1, duration: 0.35, ease: "power2.out" }, 0)
      .to(barRef.current, { autoAlpha: 0, duration: 0.4 }, 0.35)
      .to(glowRef.current, { autoAlpha: 0, duration: 0.9, ease: "power2.out" }, 0.05)
      .fromTo(
        page,
        { autoAlpha: 0, y: navigated ? 36 : 16, scale: navigated ? 1.01 : 1, filter: `blur(${navigated ? 14 : 6}px)` },
        { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: navigated ? 0.95 : 0.6, ease: "expo.out" },
        0.05,
      );
  }, [pathname, scrollTo, start, resize]);

  const value = useMemo(() => ({ navigate }), [navigate]);

  return (
    <PageTransitionContext.Provider value={value}>
      {children}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-0 z-80 bg-[radial-gradient(60%_50%_at_50%_45%,rgb(123_47_247/0.28),rgb(242_56_156/0.1)_55%,transparent_80%)] opacity-0"
      />
      <div
        ref={barRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-x-0 top-0 z-90 h-0.75 origin-left bg-brand opacity-0 shadow-[0_0_18px_2px_rgb(242_56_156/0.7)]"
      />
    </PageTransitionContext.Provider>
  );
}

export function usePageTransition() {
  const ctx = useContext(PageTransitionContext);
  if (!ctx) throw new Error("usePageTransition must be used inside <PageTransitionProvider>");
  return ctx;
}
