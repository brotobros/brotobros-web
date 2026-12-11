import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { AppLink } from "@/components/ui/AppLink";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href: string };

/** Breadcrumb trail (Home is added automatically) plus BreadcrumbList structured data. */
export function HeroCrumbs({ crumbs, className, center = false }: { crumbs: Crumb[]; className?: string; center?: boolean }) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb" data-hero-fade className={className}>
      <ol className={cn("flex flex-wrap items-center gap-1.5 text-sm text-mist", center && "justify-center")}>
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={crumb.href} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="max-w-[40ch] truncate text-snow">
                  {crumb.label}
                </span>
              ) : (
                <>
                  <AppLink href={crumb.href} className="transition-colors hover:text-snow">
                    {crumb.label}
                  </AppLink>
                  <ChevronRight className="size-3.5 text-mist/60" aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            item: `${site.url}${crumb.href === "/" ? "" : crumb.href}`,
          })),
        }}
      />
    </nav>
  );
}
