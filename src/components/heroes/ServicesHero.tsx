"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import LightRays from "@/components/reactbits/LightRays";
import Stack from "@/components/reactbits/Stack";
import { ServiceIcon } from "@/components/sections/services/ServiceIcon";
import { AppLink } from "@/components/ui/AppLink";
import { CtaButton } from "@/components/ui/CtaButton";
import { services } from "@/lib/site";
import { HeroCrumbs } from "./HeroCrumbs";
import { useHeroReveal } from "./useHeroReveal";

const cardTints = [
  "from-violet/70 via-orchid/40 to-void",
  "from-magenta/60 via-orchid/30 to-void",
  "from-aurora/45 via-violet/30 to-void",
  "from-orchid/60 via-violet/35 to-void",
  "from-violet/55 via-magenta/35 to-void",
];

/** Services: light rays from above, copy on the left, a draggable stack of service cards on the right. */
export function ServicesHero() {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroReveal(sectionRef);

  const cards = services.map((service, index) => (
    <article
      key={service.slug}
      className={`flex size-full flex-col rounded-[22px] border border-white/15 bg-linear-to-br ${cardTints[index % cardTints.length]} bg-night p-7 text-left text-snow`}
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-white/12 backdrop-blur">
        <ServiceIcon icon={service.icon} className="size-5.5" />
      </span>
      <h2 className="mt-auto font-display text-[1.75rem] leading-[1.08] font-normal tracking-[-0.03em]">{service.title}</h2>
      <ul className="mt-5 space-y-2 border-t border-white/15 pt-5 text-sm text-snow/85">
        {service.deliverables.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-aurora" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  ));

  return (
    <section ref={sectionRef} aria-labelledby="page-title" className="relative isolate overflow-hidden bg-void">
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <LightRays
          raysOrigin="top-center"
          raysColor="#c56bff"
          raysSpeed={0.8}
          lightSpread={0.9}
          rayLength={1.6}
          followMouse
          mouseInfluence={0.12}
          clickPulse
          intensity={0.9}
        />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-void to-transparent" />

      <div data-hero-reveal className="container-x grid min-h-svh items-center gap-14 pt-36 pb-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <HeroCrumbs crumbs={[{ label: "Services", href: "/services" }]} />
          <h1 id="page-title" data-hero-title className="mt-6 max-w-[13ch] text-page font-light text-snow">
            Everything you need to launch and grow
          </h1>
          <p data-hero-fade className="mt-8 max-w-xl text-lead text-snow/80">
            Design, development, testing and support from one team — so your product goes from idea to launch without
            handovers.
          </p>
          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <CtaButton href="/contact">Build your project</CtaButton>
          </div>
          <nav data-hero-fade aria-label="Jump to a service" className="mt-10 flex flex-wrap gap-2">
            {services.map((service) => (
              <AppLink
                key={service.slug}
                href={`#${service.slug}`}
                className="rounded-full border border-white/12 bg-void/40 px-4 py-2 text-sm text-snow/80 backdrop-blur transition-colors hover:border-white/30 hover:text-snow"
              >
                {service.title}
              </AppLink>
            ))}
          </nav>
        </div>

        <div data-hero-fade className="flex flex-col items-center lg:col-span-5 lg:col-start-8">
          <div className="h-[min(30rem,62vh)] w-[min(23rem,78vw)]">
            <Stack
              cards={cards}
              layout="fan"
              visible={4}
              spread={0.6}
              tilt={26}
              radius={22}
              autoplay
              autoplayDelay={3400}
              pauseOnHover
              sendToBackOnClick
            />
          </div>
          <p className="mt-8 text-sm text-mist">Drag or click a card to see the next service.</p>
        </div>
      </div>
    </section>
  );
}
