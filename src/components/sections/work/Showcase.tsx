"use client";

import { usePageTransition } from "@/components/providers/PageTransition";
import FlexCarousel, { type FlexCarouselItem } from "@/components/reactbits/FlexCarousel";
import { CtaButton } from "@/components/ui/CtaButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { projects } from "@/lib/site";

/** One slide per screenshot, then a poster that leads to Contact. `href` is where a click goes. */
const slides: { item: FlexCarouselItem; href: string }[] = [
  ...projects.flatMap((project) =>
    project.shots.map((shot) => ({
      item: { src: shot.src, alt: shot.caption, title: project.name, subtitle: project.category },
      href: `/works/${project.slug}`,
    })),
  ),
  {
    item: { src: "/work/next-project.jpg", alt: "Your project could be next", title: "Your project", subtitle: "Could be next" },
    href: "/contact",
  },
];
const items = slides.map((slide) => slide.item);

/** Home "What we've done": a bendy WebGL carousel of real project screenshots (React Bits FlexCarousel). */
export function Showcase() {
  const { navigate } = usePageTransition();

  return (
    <section id="work" aria-labelledby="work-title" className="relative overflow-hidden bg-night py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-96 w-240 rounded-full bg-orchid/15 blur-[140px]"
      />

      <div className="container-x relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>Our work</Eyebrow>
          <h2 id="work-title" className="mt-5 text-h2 font-light">
            What we&apos;ve done
          </h2>
        </div>
        <div className="flex flex-col gap-6 lg:items-end">
          <p className="max-w-sm lg:text-right">
            Drag, swipe or use the arrow keys to browse. Click a slide to open the project.
          </p>
          <CtaButton href="/works" variant="outline" className="self-start lg:self-end">
            View all works
          </CtaButton>
        </div>
      </div>

      <div className="relative mt-10 h-[min(78svh,46rem)] text-snow sm:mt-14">
        <FlexCarousel
          items={items}
          preset="liquid"
          intro="rise"
          cardHeight={0.62}
          gap={18}
          radius={20}
          fit="landscape"
          autoplay
          interval={4.5}
          captureWheel={false}
          focusOnClick={false}
          onSelect={(index) => navigate(slides[index]?.href ?? "/works")}
        />
      </div>
    </section>
  );
}
