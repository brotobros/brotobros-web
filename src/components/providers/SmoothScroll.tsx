"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const HEADER_OFFSET = -88;

type ScrollOptions = { immediate?: boolean };

type SmoothScrollContextValue = {
  scrollTo: (target: string | number, options?: ScrollOptions) => void;
  stop: () => void;
  start: () => void;
  resize: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, autoRaf: false });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | number, options: ScrollOptions = {}) => {
    const lenis = lenisRef.current;
    const offset = typeof target === "string" ? HEADER_OFFSET : 0;

    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 1.4, immediate: options.immediate, force: true });
      return;
    }

    const behavior: ScrollBehavior = options.immediate || prefersReducedMotion() ? "auto" : "smooth";
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior });
      return;
    }
    const element = document.querySelector<HTMLElement>(target);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior });
    }
  }, []);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      scrollTo,
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
      resize: () => lenisRef.current?.resize(),
    }),
    [scrollTo],
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) throw new Error("useSmoothScroll must be used inside <SmoothScrollProvider>");
  return ctx;
}
