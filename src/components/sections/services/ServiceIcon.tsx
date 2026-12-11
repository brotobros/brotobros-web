import { BrainCircuit, FlaskConical, Layers, LifeBuoy, Smartphone, type LucideIcon } from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/lib/site";

const icons: Record<ServiceIconName, LucideIcon> = {
  fullstack: Layers,
  mobile: Smartphone,
  testing: FlaskConical,
  ml: BrainCircuit,
  support: LifeBuoy,
};

export function ServiceIcon({ icon, className }: { icon: ServiceIconName; className?: string }) {
  const Icon = icons[icon];
  return <Icon className={className} aria-hidden="true" />;
}
