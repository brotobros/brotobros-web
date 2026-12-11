import type { Metadata } from "next";
import { CareersHero } from "@/components/heroes/CareersHero";
import { BriefcaseBusiness, GraduationCap, Laptop, MapPin, Rocket, Sprout, type LucideIcon } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { CareersForm } from "@/components/sections/careers/CareersForm";
import { cardSurface } from "@/components/shared/cardSurface";
import { CtaButton } from "@/components/ui/CtaButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { careerPerks, openRoles, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Brotobros — a remote-first team of developer friends building websites, apps and AI products for real clients.",
  alternates: { canonical: "/careers" },
  openGraph: { url: "/careers" },
};

const perkIcons: Record<(typeof careerPerks)[number]["icon"], LucideIcon> = {
  remote: Laptop,
  real: Rocket,
  learn: GraduationCap,
  grow: Sprout,
};

export default function CareersPage() {
  return (
    <>
      <CareersHero />

      <section aria-labelledby="perks-title" className="py-24 sm:py-32">
        <div className="container-x">
          <Eyebrow>Why Brotobros</Eyebrow>
          <h2 id="perks-title" className="mt-5 max-w-2xl text-h2 font-light">
            What it&apos;s like to work here
          </h2>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {careerPerks.map(({ icon, title, body }) => {
              const Icon = perkIcons[icon];
              return (
                <li key={title}>
                  <SpotlightCard spotlightColor="#c56bff" intensity={0.16} borderGlow={0.9} style={cardSurface} className="h-full">
                    <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-snow">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-8 text-h3 font-normal">{title}</h3>
                    <p className="mt-3 leading-relaxed">{body}</p>
                  </SpotlightCard>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="roles-title" className="border-y border-white/10 bg-night py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Open roles</Eyebrow>
            <h2 id="roles-title" className="mt-5 text-h2 font-light">
              Current openings
            </h2>
          </div>
          <div className="lg:col-span-7">
            {openRoles.length > 0 ? (
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {openRoles.map((role) => (
                  <li key={role.slug} className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-h3 font-normal">{role.title}</h3>
                      <p className="mt-2 max-w-md">{role.summary}</p>
                      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-mist">
                        <span className="inline-flex items-center gap-1.5">
                          <BriefcaseBusiness className="size-4" aria-hidden="true" />
                          {role.type}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-4" aria-hidden="true" />
                          {role.location}
                        </span>
                      </p>
                    </div>
                    <CtaButton href="#apply" variant="outline" className="shrink-0 self-start sm:self-center">
                      Apply now
                    </CtaButton>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-[28px] border border-dashed border-white/15 p-8 sm:p-10">
                <h3 className="text-h3 font-normal">No open roles right now</h3>
                <p className="mt-3 max-w-lg leading-relaxed">
                  We&apos;re always happy to meet talented developers and designers. Send a general application below and
                  we&apos;ll reach out when something fits.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="apply" aria-labelledby="apply-title" className="py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Apply</Eyebrow>
            <h2 id="apply-title" className="mt-5 text-h2 font-light">
              Introduce yourself
            </h2>
            <p className="mt-6 max-w-md text-lead">
              Share a link to your work and a few lines about you. You can also email us at{" "}
              <a href={`mailto:${site.email}`} className="text-snow underline decoration-white/30 underline-offset-4 hover:decoration-magenta">
                {site.email}
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-4xl border border-white/10 bg-white/3 p-6 backdrop-blur-xl sm:p-10">
              <CareersForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
