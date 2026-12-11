"use client";

import { useRef } from "react";
import { usePageTransition } from "@/components/providers/PageTransition";
import InfiniteMenu, { type InfiniteMenuItem } from "@/components/reactbits/InfiniteMenu";
import { projects } from "@/lib/site";
import { HeroCrumbs } from "./HeroCrumbs";
import { useHeroReveal } from "./useHeroReveal";

/** One tile per screenshot; `hrefs` keeps each tile's project page in the same order. */
const tiles = projects.flatMap((project) =>
  project.shots.map((shot) => ({
    item: { image: shot.src, title: project.name, description: project.summary } satisfies InfiniteMenuItem,
    href: `/works/${project.slug}`,
  })),
);
const items = tiles.map((tile) => tile.item);

/** Works: a draggable sphere of project screenshots; the front tile opens its project page. */
export function WorksHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { navigate } = usePageTransition();
  useHeroReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="page-title"
      className="relative isolate h-[calc(100svh+4rem)] min-h-192 overflow-hidden bg-void"
    >
      <div className="absolute inset-x-0 top-56 bottom-0 font-display text-snow sm:top-60">
        <InfiniteMenu
          items={items}
          accentColor="#b026e8"
          backgroundColor="#050308"
          dim={0.25}
          theme="dark"
          onItemClick={(_, index) => navigate(tiles[index]?.href ?? "/works")}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-linear-to-b from-void via-void/70 to-transparent"
      />

      <div data-hero-reveal className="pointer-events-none relative container-x pt-32">
        <div className="pointer-events-auto inline-block">
          <HeroCrumbs crumbs={[{ label: "Works", href: "/works" }]} />
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 id="page-title" data-hero-title className="mt-5 text-h2 font-light text-snow">
            Work we&apos;re proud of
          </h1>
          <p data-hero-fade className="max-w-xs text-sm text-mist sm:text-right">
            Drag the sphere to explore. Use the arrow to open the project in front.
          </p>
        </div>
      </div>
    </section>
  );
}
