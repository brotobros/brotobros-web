import { NextResponse, type NextRequest } from "next/server";
import { postMeta } from "@/content/blog/posts";
import { projects } from "@/lib/site";

const known: Record<string, Set<string>> = {
  blog: new Set(postMeta.map((post) => post.slug)),
  works: new Set(projects.map((project) => project.slug)),
};

/**
 * With Cache Components, a streamed notFound() responds 200 + noindex.
 * Checking blog and project slugs here returns a real 404 status before rendering starts.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const slugs = section ? known[section] : undefined;
  // Slugs never contain a dot, so anything that looks like a file (e.g. an image) passes through.
  if (slugs && slug && !slug.includes(".") && !slugs.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/blog/:slug", "/works/:slug"],
};
