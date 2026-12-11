export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-12-11" */
  date: string;
  category: string;
  /** Minutes */
  readingTime: number;
  author: string;
};

/**
 * Post metadata, newest first. To publish a post: add its .mdx file in this folder,
 * an entry here, and its loader in index.ts. Kept free of MDX imports so proxy.ts can use it.
 */
export const postMeta: PostMeta[] = [
  {
    slug: "what-goes-into-the-cost-of-a-business-website",
    title: "What goes into the cost of a business website",
    description: "The six things that decide what a website costs — and how to get more for your budget.",
    date: "2026-12-11",
    category: "Web development",
    readingTime: 3,
    author: "Brotobros team",
  },
  {
    slug: "why-automated-testing-pays-for-itself",
    title: "Why automated testing pays for itself",
    description: "Manual testing doesn't scale. Here's where automated tests save time and money, and where to start.",
    date: "2026-12-11",
    category: "Testing",
    readingTime: 3,
    author: "Brotobros team",
  },
];
