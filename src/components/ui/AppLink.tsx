"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode, Ref } from "react";
import { usePageTransition } from "@/components/providers/PageTransition";

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
};

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/**
 * Link for every internal destination: routes get the curtain transition,
 * hashes scroll smoothly, external URLs open in a new tab.
 * Modified clicks (new tab, etc.) keep native browser behaviour.
 */
export function AppLink({ href, children, onClick, ref, ...rest }: AppLinkProps) {
  const { navigate } = usePageTransition();

  if (isExternal(href)) {
    const opensTab = href.startsWith("http");
    return (
      <a ref={ref} href={href} onClick={onClick} {...(opensTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    navigate(href);
  };

  return (
    <Link ref={ref} href={href} onClick={handleClick} scroll={false} {...rest}>
      {children}
    </Link>
  );
}
