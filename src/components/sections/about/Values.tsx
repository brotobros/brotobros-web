import { Handshake, MessagesSquare, ShieldCheck, Wallet, type LucideIcon } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cardSurface } from "@/components/shared/cardSurface";
import { about } from "@/lib/site";

const icons: Record<(typeof about.values)[number]["icon"], LucideIcon> = {
  pricing: Wallet,
  direct: MessagesSquare,
  quality: ShieldCheck,
  partner: Handshake,
};

export function Values() {
  return (
    <section aria-labelledby="values-title" className="relative border-y border-white/10 bg-night py-28 sm:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>What we stand for</Eyebrow>
            <h2 id="values-title" className="mt-5 text-h2 font-light">
              How we treat every project
            </h2>
          </div>
          <p className="text-lead lg:col-span-4 lg:col-start-9">
            The promises we make to every client, whether it&apos;s a landing page or a full product.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {about.values.map(({ icon, title, body }) => {
            const Icon = icons[icon];
            return (
              <li key={title}>
                <SpotlightCard spotlightColor="#c56bff" intensity={0.16} borderGlow={0.9} style={cardSurface} className="h-full">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand text-snow shadow-[0_12px_30px_-12px_rgb(176_38_232/0.8)]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-10 text-h3 font-normal">{title}</h3>
                  <p className="mt-3 leading-relaxed">{body}</p>
                </SpotlightCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
