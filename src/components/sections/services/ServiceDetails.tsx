import { Check } from "lucide-react";
import { CtaButton } from "@/components/ui/CtaButton";
import { services } from "@/lib/site";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceDetails() {
  return (
    <section aria-label="Our services in detail" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="divide-y divide-white/10 border-y border-white/10">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className="grid gap-10 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24"
            >
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-32">
                  <span className="grid size-14 place-items-center rounded-2xl bg-brand text-snow shadow-[0_16px_40px_-16px_rgb(176_38_232/0.9)]">
                    <ServiceIcon icon={service.icon} className="size-6" />
                  </span>
                  <h2 id={`${service.slug}-title`} className="mt-8 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] font-light tracking-[-0.035em]">
                    {service.title}
                  </h2>
                  <p className="mt-5 max-w-md text-lead text-snow/85">{service.overview}</p>
                  <CtaButton href="/contact" variant="outline" className="mt-8">
                    Discuss your project
                  </CtaButton>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-6 lg:col-start-7">
                <div className="rounded-[28px] border border-white/10 bg-white/2.5 p-6 sm:p-8">
                  <h3 className="font-sans text-sm font-medium text-snow">What you get</h3>
                  <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.95rem] text-snow/90">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/8">
                          <Check className="size-3 text-aurora" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-[28px] border border-white/10 bg-white/2.5 p-6 sm:p-8">
                    <h3 className="font-sans text-sm font-medium text-snow">Tools we use</h3>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.tools.map((tool) => (
                        <li key={tool} className="rounded-full border border-white/12 px-3 py-1 text-xs text-snow/80">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[28px] border border-white/10 bg-white/2.5 p-6 sm:p-8">
                    <h3 className="font-sans text-sm font-medium text-snow">A good fit for</h3>
                    <p className="mt-4 text-[0.95rem] leading-relaxed">{service.goodFor}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
