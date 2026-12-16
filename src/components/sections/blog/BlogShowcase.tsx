"use client";

import { usePageTransition } from "@/components/providers/PageTransition";
import FlexCarousel, { type FlexCarouselItem } from "@/components/reactbits/FlexCarousel";
import { AppLink } from "@/components/ui/AppLink";
import { CtaButton } from "@/components/ui/CtaButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { postMeta } from "@/content/blog/posts";

const items: FlexCarouselItem[] = postMeta.map((post) => ({
  src: post.cover,
  alt: post.title,
  title: post.title,
  subtitle: `${post.category}, ${post.readingTime} min read`,
}));

/** Home "From the blog": a bendy WebGL carousel of post covers (React Bits FlexCarousel); a click opens the post. */
export function BlogShowcase() {
  const { navigate } = usePageTransition();

  return (
    <section id="blog" aria-labelledby="blog-title" className="relative overflow-hidden bg-night py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 h-96 w-240 rounded-full bg-aurora/10 blur-[140px]"
      />

      <div className="container-x relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>From the blog</Eyebrow>
          <h2 id="blog-title" className="mt-5 text-h2 font-light">
            Guides for your next build
          </h2>
        </div>
        <div className="flex flex-col gap-6 lg:items-end">
          <p className="max-w-sm lg:text-right">
            Practical advice on websites, apps and SEO. Drag, swipe or use the arrow keys to browse, then click a cover to
            read.
          </p>
          <CtaButton href="/blog" variant="outline" className="self-start lg:self-end">
            Read the blog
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
          onSelect={(index) => navigate(`/blog/${postMeta[index]?.slug ?? ""}`)}
        />
      </div>

      {/* Real links for keyboard, screen readers and crawlers — the carousel itself is a canvas. Shown when focused. */}
      <nav aria-label="Latest articles" className="sr-only focus-within:not-sr-only">
        <ul className="container-x mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {postMeta.map((post) => (
            <li key={post.slug}>
              <AppLink href={`/blog/${post.slug}`} className="text-mist underline-offset-4 hover:text-snow focus-visible:text-snow focus-visible:underline">
                {post.title}
              </AppLink>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
