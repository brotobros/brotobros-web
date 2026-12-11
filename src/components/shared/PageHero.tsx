"use client";

import { useRef, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { useIntro } from "@/components/providers/IntroProvider";
import { CodeGalaxy } from "@/components/sections/hero/CodeGalaxy";
import { JsonLd } from "@/components/shared/JsonLd";
import { AppLink } from "@/components/ui/AppLink";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";
import { cn, prefersReducedMotion } from "@/lib/utils";

type Crumb = { label: string; href: string };

type PageHeroProps = {
  title: string;
  lead?: string;
  /** Trail after "Home", ending with the current page. */
  crumbs: Crumb[];
  /** Optional actions shown opposite the lead (buttons, meta). */
  children?: ReactNode;
  /** Smaller title and height — for long titles such as blog posts. */
  compact?: boolean;
};

export function PageHero({ title, lead, crumbs, children, compact = false }: PageHeroProps) {
  const { done } = useIntro();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const trail = [{ label: "Home", href: "/" }, ...crumbs];

  useGSAP(
    () => {
      if (!done) return;
      gsap.set(contentRef.current, { visibility: "visible" });
      if (prefersReducedMotion()) return;

      SplitText.create(titleRef.current, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, { yPercent: 115, duration: 1.3, ease: "expo.out", stagger: 0.1, delay: 0.25 }),
      });

      gsap
        .timeline({ delay: 0.25 })
        .from("[data-hero-crumbs]", { y: 12, autoAlpha: 0, duration: 0.8 }, 0)
        .from("[data-hero-rule]", { scaleX: 0, transformOrigin: "left center", duration: 1.4, ease: "expo.inOut" }, 0.3)
        .from("[data-hero-foot] > *", { y: 20, autoAlpha: 0, stagger: 0.1 }, 0.5);
    },
    { scope: sectionRef, dependencies: [done] },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="page-title"
      className={cn(
        "relative isolate flex flex-col overflow-hidden bg-void",
        compact ? "min-h-[62svh]" : "min-h-[76svh] lg:min-h-[84svh]",
      )}
    >
      <div className="absolute inset-0 -z-20 opacity-90">
        <CodeGalaxy bloom={done} layout="ambient" className="size-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-[radial-gradient(ellipse_80%_70%_at_30%_70%,black,transparent)] opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-void to-transparent"
      />

      <div ref={contentRef} data-hero-reveal className="container-x mt-auto pt-40 pb-14 lg:pb-20">
        <nav aria-label="Breadcrumb" data-hero-crumbs>
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-mist">
            {trail.map((crumb, index) => {
              const last = index === trail.length - 1;
              return (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  {last ? (
                    <span aria-current="page" className="text-snow">
                      {crumb.label}
                    </span>
                  ) : (
                    <>
                      <AppLink href={crumb.href} className="transition-colors hover:text-snow">
                        {crumb.label}
                      </AppLink>
                      <ChevronRight className="size-3.5 text-mist/60" aria-hidden="true" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <h1
          id="page-title"
          ref={titleRef}
          className={cn("mt-6 font-light text-snow", compact ? "max-w-[22ch] text-h2" : "max-w-[15ch] text-page")}
        >
          {title}
        </h1>

        <div data-hero-rule className="mt-12 h-px w-full bg-white/12" />
        <div data-hero-foot className="grid gap-8 pt-8 lg:grid-cols-12 lg:items-end">
          {lead && <p className="max-w-2xl text-lead text-snow/80 lg:col-span-7">{lead}</p>}
          {children && <div className="lg:col-span-5 lg:justify-self-end">{children}</div>}
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            item: `${site.url}${crumb.href === "/" ? "" : crumb.href}`,
          })),
        }}
      />
    </section>
  );
}
