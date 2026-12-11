import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-[0.95rem] tracking-[0.04em] text-snow/80", className)}>
      <span
        aria-hidden="true"
        className="size-2 rounded-full bg-brand shadow-[0_0_14px_2px_rgb(242_56_156/0.55)]"
      />
      {children}
    </p>
  );
}
