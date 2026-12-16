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
  /** Cover image in /public/images/blog, 1600×1000 — used by the Home carousel and link previews. */
  cover: string;
};

/**
 * Post metadata, newest first. To publish a post: add its .mdx file in this folder,
 * an entry here, and its loader in index.ts. Kept free of MDX imports so proxy.ts can use it.
 */
export const postMeta: PostMeta[] = [
  {
    slug: "how-to-choose-a-web-development-company-in-dubai",
    title: "How to choose a web development company in Dubai",
    description:
      "Eight things to check before you hire a web team in Dubai — from live work and ownership to SEO, Arabic support and aftercare.",
    date: "2026-12-16",
    category: "Guides",
    readingTime: 4,
    author: "Brotobros team",
    cover: "/images/blog/how-to-choose-a-web-development-company-in-dubai.jpg",
  },
  {
    slug: "technical-seo-checklist-for-a-new-website",
    title: "Technical SEO checklist for launching a new website",
    description:
      "What to check before and after launch so search engines can find, understand and rank your new website.",
    date: "2026-12-16",
    category: "SEO",
    readingTime: 4,
    author: "Brotobros team",
    cover: "/images/blog/technical-seo-checklist-for-a-new-website.jpg",
  },
  {
    slug: "nextjs-vs-wordpress-for-business-websites",
    title: "Next.js vs WordPress: which is right for your business website?",
    description:
      "How Next.js and WordPress compare on editing, speed, security, features and cost — and when to choose each.",
    date: "2026-12-16",
    category: "Web development",
    readingTime: 4,
    author: "Brotobros team",
    cover: "/images/blog/nextjs-vs-wordpress-for-business-websites.jpg",
  },
  {
    slug: "building-bilingual-arabic-and-english-websites",
    title: "Building bilingual Arabic and English websites",
    description:
      "How to plan, design and set up search for a website that works in English and Arabic, right-to-left layout included.",
    date: "2026-12-16",
    category: "Web design",
    readingTime: 4,
    author: "Brotobros team",
    cover: "/images/blog/building-bilingual-arabic-and-english-websites.jpg",
  },
  {
    slug: "native-vs-cross-platform-mobile-apps",
    title: "Native or cross-platform? Choosing how to build your mobile app",
    description:
      "Native, Flutter, React Native or a PWA: how the options compare on cost, performance and features, and how to choose.",
    date: "2026-12-16",
    category: "Mobile apps",
    readingTime: 3,
    author: "Brotobros team",
    cover: "/images/blog/native-vs-cross-platform-mobile-apps.jpg",
  },
  {
    slug: "what-goes-into-the-cost-of-a-business-website",
    title: "What goes into the cost of a business website",
    description: "The six things that decide what a website costs — and how to get more for your budget.",
    date: "2026-12-11",
    category: "Web development",
    readingTime: 3,
    author: "Brotobros team",
    cover: "/images/blog/what-goes-into-the-cost-of-a-business-website.jpg",
  },
  {
    slug: "why-automated-testing-pays-for-itself",
    title: "Why automated testing pays for itself",
    description: "Manual testing doesn't scale. Here's where automated tests save time and money, and where to start.",
    date: "2026-12-11",
    category: "Testing",
    readingTime: 3,
    author: "Brotobros team",
    cover: "/images/blog/why-automated-testing-pays-for-itself.jpg",
  },
];
