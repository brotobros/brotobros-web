import { FaYoutube } from "react-icons/fa6";
import { CtaButton } from "@/components/ui/CtaButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { services, site } from "@/lib/site";
import { ServiceCard } from "./ServiceCard";

export function Services() {
  const [featured, ...rest] = services;

  return (
    <section id="services" aria-labelledby="services-title" className="relative py-28 sm:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>What we offer</Eyebrow>
            <h2 id="services-title" className="mt-5 text-h2 font-light">
              Everything you need to launch, from one team
            </h2>
          </div>
          <p className="text-lead lg:col-span-4 lg:col-start-9">
            Design, build, test and support — handled by the same people, so nothing gets lost between handovers.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:grid-rows-2">
          <ServiceCard service={featured} featured className="min-h-104 md:col-span-2 lg:col-span-1 lg:row-span-2" />
          {rest.map((service) => (
            <ServiceCard key={service.slug} service={service} className="min-h-80" />
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.95rem]">
            Want to learn more?
            <a
              href={site.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-snow underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-magenta"
            >
              <FaYoutube className="size-4 text-[#ff3d3d]" aria-hidden="true" />
              Watch us on YouTube
            </a>
          </p>
          <CtaButton href="/services" variant="outline">
            Explore all services
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
