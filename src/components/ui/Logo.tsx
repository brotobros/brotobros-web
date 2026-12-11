import { cn } from "@/lib/utils";
import { MARK_PATH, TAGLINE_PATH, WORDMARK_PATH } from "./logo-paths";

type LogoProps = {
  /** "wordmark" for compact spaces (nav), "full" adds the "We code the future" tagline. */
  variant?: "wordmark" | "full";
  className?: string;
  /** Set when the logo sits inside a link that already has an accessible name. */
  decorative?: boolean;
};

/** Brotobros logo, traced to vector from the official artwork. Inherits colour from `text-*`. */
export function Logo({ variant = "wordmark", className, decorative = false }: LogoProps) {
  const full = variant === "full";
  return (
    <svg
      viewBox={full ? "1.5 1.3 253 65.8" : "1.5 1.3 253 43.1"}
      className={cn("w-auto fill-current text-snow", full ? "h-12" : "h-7", className)}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "Brotobros" })}
    >
      <path fillRule="evenodd" d={WORDMARK_PATH} />
      {full && <path fillRule="evenodd" d={TAGLINE_PATH} />}
    </svg>
  );
}

/** Square app mark: the wordmark's "b" on the brand gradient. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-10 shrink-0", className)}>
      <defs>
        <linearGradient id="bb-mark-gradient" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7b2ff7" />
          <stop offset="0.55" stopColor="#b026e8" />
          <stop offset="1" stopColor="#f2389c" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#bb-mark-gradient)" />
      <path fill="#fff" fillRule="evenodd" transform="translate(15.95 11.38) scale(0.905)" d={MARK_PATH} />
    </svg>
  );
}
