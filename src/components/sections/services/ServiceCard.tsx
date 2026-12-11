import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { AppLink } from "@/components/ui/AppLink";
import type { Service } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ServiceIcon } from "./ServiceIcon";

type ServiceCardProps = { service: Service; featured?: boolean; className?: string };

export function ServiceCard({ service, featured = false, className }: ServiceCardProps) {
  const surface = {
    "--spotlight-card-surface": featured ? "transparent" : "rgb(255 255 255 / 0.025)",
    "--spotlight-card-border": featured ? "rgb(255 255 255 / 0.25)" : "rgb(255 255 255 / 0.1)",
    "--spotlight-card-shadow": featured ? "0 40px 100px -40px rgb(176 38 232 / 0.8)" : "none",
  } as CSSProperties;

  return (
    <SpotlightCard
      spotlightColor={featured ? "#ffffff" : "#c56bff"}
      intensity={featured ? 0.2 : 0.16}
      spotlightSize={340}
      borderGlow={0.9}
      proximity={60}
      style={surface}
      className={cn("group flex flex-col", featured && "bg-brand text-snow", className)}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "grid size-13 place-items-center rounded-2xl border",
            featured ? "border-white/25 bg-white/15" : "border-white/10 bg-white/5 text-snow",
          )}
        >
          <ServiceIcon icon={service.icon} className="size-5.5" />
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "grid size-10 place-items-center rounded-full transition-[transform,background-color,color,border-color] duration-500 ease-out-expo group-hover:rotate-45",
            featured
              ? "bg-snow text-void"
              : "border border-white/15 text-snow group-hover:border-transparent group-hover:bg-snow group-hover:text-void",
          )}
        >
          <ArrowUpRight className="size-4.5" />
        </span>
      </div>

      <h3
        className={cn(
          "mt-auto pt-10 font-normal",
          featured ? "text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.05] tracking-[-0.03em]" : "text-h3",
        )}
      >
        {/* Stretched link: the whole card is clickable, the title is the accessible name. */}
        <AppLink href={`/services#${service.slug}`} className="after:absolute after:inset-0 after:z-2 after:content-['']">
          {service.title}
        </AppLink>
      </h3>
      <p className={cn("mt-4 leading-relaxed", featured ? "max-w-md text-lead text-snow/90" : "text-[0.95rem]")}>
        {service.description}
      </p>

      <ul className={cn("mt-6 flex flex-wrap gap-2 border-t pt-6", featured ? "border-white/25" : "border-white/10")}>
        {service.capabilities.map((capability) => (
          <li
            key={capability}
            className={cn(
              "rounded-full px-3 py-1 text-xs",
              featured ? "bg-white/15 text-snow" : "border border-white/10 text-snow/80",
            )}
          >
            {capability}
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
}
