import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { cardSurface } from "@/components/shared/cardSurface";
import { AppLink } from "@/components/ui/AppLink";
import { formatPostDate, type PostMeta } from "@/content/blog";
import { cn } from "@/lib/utils";

export function PostCard({ post, featured = false }: { post: PostMeta; featured?: boolean }) {
  return (
    <SpotlightCard
      spotlightColor="#c56bff"
      intensity={0.16}
      spotlightSize={featured ? 420 : 300}
      borderGlow={0.9}
      style={cardSurface}
      className={cn("group flex h-full flex-col", featured && "lg:min-h-112")}
    >
      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-24 -z-10 size-96 rounded-full bg-violet/25 blur-[110px]"
        />
      )}
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full bg-white/8 px-3 py-1 text-xs text-snow">{post.category}</span>
        <span
          aria-hidden="true"
          className="grid size-10 place-items-center rounded-full border border-white/15 text-snow transition-[transform,background-color,color,border-color] duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-transparent group-hover:bg-snow group-hover:text-void"
        >
          <ArrowUpRight className="size-4.5" />
        </span>
      </div>

      <h2
        className={cn(
          "mt-auto pt-12 font-light tracking-[-0.03em]",
          featured ? "text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05]" : "text-h3",
        )}
      >
        <AppLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:z-2 after:content-['']">
          {post.title}
        </AppLink>
      </h2>
      <p className="mt-4 max-w-xl leading-relaxed">{post.description}</p>
      <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-mist/80">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        <span>{post.readingTime} min read</span>
      </p>
    </SpotlightCard>
  );
}
