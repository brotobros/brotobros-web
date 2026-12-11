"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { AppLink } from "@/components/ui/AppLink";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "link";

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
};

const styles: Record<Variant, string> = {
  primary:
    "bg-brand py-2 pr-2 pl-6 text-snow shadow-[0_18px_50px_-18px_rgb(176_38_232/0.9)] hover:shadow-[0_22px_60px_-14px_rgb(242_56_156/0.85)]",
  outline: "border border-white/15 bg-white/3 py-2 pr-2 pl-6 text-snow hover:border-white/30 hover:bg-white/6",
  light: "bg-snow py-2 pr-2 pl-6 text-void shadow-[0_18px_50px_-20px_rgb(0_0_0/0.6)]",
  link: "py-2 text-snow",
};

const iconStyles: Record<Exclude<Variant, "link">, string> = {
  primary: "bg-snow text-void",
  outline: "bg-snow text-void",
  light: "bg-brand text-snow",
};

export function CtaButton({ href, children, variant = "primary", className, onClick }: CtaButtonProps) {
  return (
    <AppLink
      href={href}
      onClick={() => onClick?.()}
      className={cn(
        "group relative inline-flex items-center gap-3 rounded-full text-[0.95rem] font-medium transition-[box-shadow,background-color,border-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5",
        styles[variant],
        className,
      )}
    >
      {variant === "link" ? (
        <span className="relative">
          {children}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-1 h-px origin-left bg-snow/70 transition-transform duration-500 ease-out-expo group-hover:scale-x-0"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-1 h-px origin-right scale-x-0 bg-brand transition-transform delay-100 duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100"
          />
        </span>
      ) : (
        <>
          <span>{children}</span>
          <span
            aria-hidden="true"
            className={cn(
              "grid size-10 place-items-center rounded-full transition-transform duration-500 ease-out-expo group-hover:rotate-45",
              iconStyles[variant],
            )}
          >
            <ArrowUpRight className="size-4.5" strokeWidth={2.25} />
          </span>
        </>
      )}
    </AppLink>
  );
}
