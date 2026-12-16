import type { MDXContent } from "mdx/types";
import { postMeta, type PostMeta } from "./posts";

export type { PostMeta };
export type Post = PostMeta & { load: () => Promise<{ default: MDXContent }> };

const loaders: Record<string, Post["load"]> = {
  "how-to-choose-a-web-development-company-in-dubai": () => import("./how-to-choose-a-web-development-company-in-dubai.mdx"),
  "technical-seo-checklist-for-a-new-website": () => import("./technical-seo-checklist-for-a-new-website.mdx"),
  "nextjs-vs-wordpress-for-business-websites": () => import("./nextjs-vs-wordpress-for-business-websites.mdx"),
  "building-bilingual-arabic-and-english-websites": () => import("./building-bilingual-arabic-and-english-websites.mdx"),
  "native-vs-cross-platform-mobile-apps": () => import("./native-vs-cross-platform-mobile-apps.mdx"),
  "what-goes-into-the-cost-of-a-business-website": () => import("./what-goes-into-the-cost-of-a-business-website.mdx"),
  "why-automated-testing-pays-for-itself": () => import("./why-automated-testing-pays-for-itself.mdx"),
};

export const posts: Post[] = postMeta.map((meta) => {
  const load = loaders[meta.slug];
  if (!load) throw new Error(`Missing MDX loader for blog post "${meta.slug}" in src/content/blog/index.ts`);
  return { ...meta, load };
});

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

export const formatPostDate = (date: string) =>
  new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
