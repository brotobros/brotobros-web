import { ArrowRight } from "lucide-react";
import { AppLink } from "@/components/ui/AppLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { offices, services, telHref } from "@/lib/site";

/** Time zone and country line per office, keyed by country code. */
const officeDetails: Record<string, { country: string; zone: string }> = {
  AE: { country: "United Arab Emirates", zone: "Gulf Standard Time, UTC+4" },
  IN: { country: "Kerala, India", zone: "India Standard Time, UTC+5:30" },
};

/** Home: where Brotobros works and what it builds — plain, crawlable copy with links into services and projects. */
export function Locations() {
  return (
    <section aria-labelledby="locations-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Eyebrow>Where we work</Eyebrow>
            <h2 id="locations-title" className="mt-5 text-h2 font-light text-balance">
              Web and app development in Dubai and Kochi
            </h2>
          </div>
          <div className="max-w-[60ch] space-y-5 text-lead text-snow/85 lg:col-span-6 lg:pt-12">
            <p>
              Brotobros is a software development company with teams in Dubai, UAE and Kochi, Kerala. We design and build
              websites, web apps and mobile apps for startups and growing businesses, then add automated testing, AI
              features and ongoing support when you need them.
            </p>
            <p>
              Kochi runs ninety minutes ahead of Dubai, so between us we cover a long working day across the Gulf and
              India. You work directly with the developers building your product, on calls, by email or on WhatsApp.
            </p>
            <p className="text-base text-mist">
              Recent launches include websites for an Abu Dhabi{" "}
              <AppLink href="/works/carnation" className="text-snow underline decoration-white/30 underline-offset-4 hover:decoration-magenta">
                auto garage
              </AppLink>{" "}
              and{" "}
              <AppLink href="/works/flyway" className="text-snow underline decoration-white/30 underline-offset-4 hover:decoration-magenta">
                travel agency
              </AppLink>
              , and a{" "}
              <AppLink href="/works/spekora" className="text-snow underline decoration-white/30 underline-offset-4 hover:decoration-magenta">
                speaker booking platform
              </AppLink>{" "}
              from Kochi.
            </p>
          </div>
        </div>

        <ul className="mt-16 grid border-y border-white/10 sm:mt-20 md:grid-cols-2">
          {offices.map((office, index) => {
            const details = officeDetails[office.countryCode];
            return (
              <li
                key={office.phone.digits}
                className={index > 0 ? "border-t border-white/10 py-10 md:border-t-0 md:border-l md:py-12 md:pl-12" : "py-10 md:py-12 md:pr-12"}
              >
                <p className="font-display text-[clamp(4rem,10vw,8.5rem)] leading-[0.85] font-light tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(245_243_250/0.55)]">
                  {office.city}
                </p>
                <div className="mt-8 grid gap-1.5 text-mist">
                  <p className="text-snow">{details?.country ?? office.region}</p>
                  {details && <p className="text-sm">{details.zone}</p>}
                  <a href={telHref(office)} className="mt-3 w-fit text-lead text-snow transition-colors hover:text-magenta">
                    {office.phone.display}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-col gap-5 lg:flex-row lg:items-baseline lg:gap-10">
          <h3 className="shrink-0 text-sm text-mist">What we build</h3>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {services.map((service) => (
              <li key={service.slug}>
                <AppLink
                  href={`/services#${service.slug}`}
                  className="group inline-flex items-center gap-2 text-snow transition-colors hover:text-magenta"
                >
                  {service.title}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
