import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PostHero } from "@/components/heroes/PostHero";
import { PostCard } from "@/components/sections/blog/PostCard";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { AppLink } from "@/components/ui/AppLink";
import { formatPostDate, getPost, posts } from "@/content/blog";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: post.cover, width: 1600, height: 1000, alt: post.title }],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { default: Content } = await post.load();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PostHero
        slug={post.slug}
        title={post.title}
        description={post.description}
        category={post.category}
        date={post.date}
        dateLabel={formatPostDate(post.date)}
        readingTime={post.readingTime}
      />

      <article className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <AppLink href="/blog" className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-snow">
                <ArrowLeft className="size-4" aria-hidden="true" />
                All articles
              </AppLink>
              <p className="mt-8 text-sm text-mist/80">Written by</p>
              <p className="mt-1 text-snow">{post.author}</p>
            </div>
          </aside>

          <div className="prose prose-lg max-w-[68ch] prose-invert lg:col-span-8 prose-headings:font-display prose-headings:font-normal prose-headings:tracking-[-0.02em] prose-headings:text-snow prose-h2:mt-14 prose-h2:text-[clamp(1.6rem,2.6vw,2.1rem)] prose-p:text-mist prose-a:text-snow prose-a:decoration-magenta prose-a:underline-offset-4 prose-strong:text-snow prose-li:text-mist prose-li:marker:text-magenta prose-h3:text-[1.3rem] prose-code:rounded-md prose-code:bg-white/8 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[0.88em] prose-code:font-normal prose-code:text-snow prose-code:before:content-none prose-code:after:content-none">
            <Content />
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-title" className="border-t border-white/10 py-20 sm:py-28">
          <div className="container-x">
            <h2 id="more-title" className="text-h3 font-normal">
              Keep reading
            </h2>
            <ul className="mt-10 grid gap-4 lg:grid-cols-2">
              {more.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          image: `${site.url}${post.cover}`,
          articleSection: post.category,
          author: { "@type": "Organization", name: post.author, url: site.url },
          publisher: { "@id": `${site.url}/#organization` },
          mainEntityOfPage: `${site.url}/blog/${post.slug}`,
        }}
      />
    </>
  );
}
