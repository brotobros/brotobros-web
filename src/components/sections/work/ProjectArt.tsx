import type { CSSProperties } from "react";
import type { Project } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Card artwork: a stylised browser window on a project-coloured nebula,
 * with the project's name in its accent gradient. Real screenshots live on the project page.
 * Type scales with the card (container query units), so it fits wide and narrow cards alike.
 */
export function ProjectArt({ project, className }: { project: Project; className?: string }) {
  const [from, to] = project.accent;
  const vars = { "--from": from, "--to": to } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      style={vars}
      className={cn(
        "@container relative isolate h-full overflow-hidden rounded-[22px] bg-dusk bg-[radial-gradient(120%_90%_at_15%_0%,color-mix(in_oklab,var(--from)_55%,transparent),transparent_60%),radial-gradient(90%_80%_at_100%_100%,color-mix(in_oklab,var(--to)_45%,transparent),transparent_65%)]",
        className,
      )}
    >
      <div className="absolute inset-0 -z-10 bg-grid opacity-60 mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="absolute inset-x-[7%] top-[12%] bottom-0 overflow-hidden rounded-t-2xl border border-b-0 border-white/15 bg-void/75 shadow-[0_-30px_80px_-30px_rgb(0_0_0/0.8)] backdrop-blur-md transition-transform duration-700 ease-out-expo group-hover:-translate-y-2">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
          </div>
          <span className="mx-auto truncate rounded-full bg-white/6 px-4 py-1 text-xs text-mist">{project.domain}</span>
        </div>

        <div className="flex h-full flex-col gap-5 p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-16 rounded-full bg-white/25" />
            <div className="hidden gap-3 sm:flex">
              <span className="h-2 w-10 rounded-full bg-white/12" />
              <span className="h-2 w-10 rounded-full bg-white/12" />
              <span className="h-2 w-10 rounded-full bg-white/12" />
              <span className="h-2 w-14 rounded-full bg-(--from)/70" />
            </div>
          </div>
          <p className="bg-linear-to-r from-(--from) to-(--to) bg-clip-text pb-[0.08em] font-display text-[clamp(2.25rem,10.5cqw,7rem)] leading-[0.9] font-semibold tracking-[-0.06em] text-balance text-transparent">
            {project.name}
          </p>
          <div className="space-y-2">
            <span className="block h-2 w-3/5 rounded-full bg-white/15" />
            <span className="block h-2 w-2/5 rounded-full bg-white/10" />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-3">
            <span className="aspect-4/3 rounded-xl border border-white/10 bg-white/5" />
            <span className="aspect-4/3 rounded-xl border border-white/10 bg-linear-to-br from-(--from)/40 to-(--to)/20" />
            <span className="aspect-4/3 rounded-xl border border-white/10 bg-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
}
