import type { Metadata } from "next";
import { BlogHero } from "@/components/heroes/BlogHero";
import { PostCard } from "@/components/sections/blog/PostCard";
import { CtaBand } from "@/components/shared/CtaBand";
import { posts } from "@/content/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical guides on websites, apps, testing and AI — written by the Brotobros team.",
  alternates: { canonical: "/blog" },
  openGraph: { url: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <BlogHero />

      <section aria-label="Articles" className="py-20 sm:py-28">
        <div className="container-x">
          {featured ? (
            <ul className="grid gap-4 lg:grid-cols-2">
              <li className="lg:col-span-2">
                <PostCard post={featured} featured />
              </li>
              {rest.map((post) => (
                <li key={post.slug}>
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-[28px] border border-dashed border-white/15 p-10 text-center">
              <h2 className="text-h3 font-normal">First articles are on the way</h2>
              <p className="mx-auto mt-3 max-w-md">Follow us on social to hear when they&apos;re published.</p>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
