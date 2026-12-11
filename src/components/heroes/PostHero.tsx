"use client";

import { useRef } from "react";
import Threads from "@/components/reactbits/Threads";
import { HeroCrumbs } from "./HeroCrumbs";
import { useHeroReveal } from "./useHeroReveal";

type PostHeroProps = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  dateLabel: string;
  readingTime: number;
};

/** Blog post: flowing threads under a compact, readable title block. */
export function PostHero({ slug, title, description, category, date, dateLabel, readingTime }: PostHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroReveal(sectionRef);

  return (
    <section ref={sectionRef} aria-labelledby="page-title" className="relative isolate overflow-hidden bg-void">
      <div aria-hidden="true" className="absolute inset-0 -z-20 opacity-80">
        <Threads color="#7b2ff7" accentColor="#f2389c" amplitude={1.1} distance={0.2} enableMouseInteraction />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-void via-void/80 to-transparent" />

      <div data-hero-reveal className="container-x flex min-h-[64svh] flex-col justify-end pt-40 pb-14">
        <HeroCrumbs
          crumbs={[
            { label: "Blog", href: "/blog" },
            { label: title, href: `/blog/${slug}` },
          ]}
        />
        <h1 id="page-title" data-hero-title className="mt-6 max-w-[22ch] text-h2 font-light text-snow">
          {title}
        </h1>
        <p data-hero-fade className="mt-6 max-w-2xl text-lead text-snow/80">
          {description}
        </p>
        <p data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-mist">
          <span className="rounded-full bg-white/8 px-3 py-1 text-snow">{category}</span>
          <time dateTime={date}>{dateLabel}</time>
          <span>{readingTime} min read</span>
        </p>
      </div>
    </section>
  );
}
