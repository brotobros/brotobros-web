import type { MDXComponents } from "mdx/types";
import { AppLink } from "@/components/ui/AppLink";

/** Element overrides for MDX blog posts. Styling comes from the `prose` classes on the article. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    a: ({ href = "", children, ...props }) => (
      <AppLink href={href} {...props}>
        {children}
      </AppLink>
    ),
  };
}
