"use client";

import type { ReactNode } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

export function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  const { scrollTo } = useSmoothScroll();
  return (
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault();
        scrollTo(href);
      }}
      className="transition-colors duration-300 hover:text-snow"
    >
      {children}
    </a>
  );
}
