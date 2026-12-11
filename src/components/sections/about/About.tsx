import { Accordion } from "@/components/shared/Accordion";
import { CtaButton } from "@/components/ui/CtaButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { about } from "@/lib/site";
import CountUp from "@/components/reactbits/CountUp";
import DotGrid from "@/components/reactbits/DotGrid";

type AboutProps = {
  eyebrow?: string;
  title?: string;
  /** Show the "More about us" link (home page). */
  showLink?: boolean;
  id?: string;
};

export function About({ eyebrow = "About us", title = "Who we are", showLink = false, id = "about" }: AboutProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative overflow-hidden py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 mask-[radial-gradient(ellipse_75%_65%_at_50%_45%,black,transparent)]"
      >
        <DotGrid dotSize={4} gap={26} baseColor="#3a2d5c" activeColor="#c56bff" proximity={150} shockRadius={220} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 -z-10 size-140 rounded-full bg-magenta/12 blur-[150px]"
      />

      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={`${id}-title`} className="mt-5 text-h2 font-light">
            {title}
          </h2>
          <p className="mt-6 max-w-md text-lead text-snow/85">{about.heading}</p>

          <dl className="mt-12 grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse gap-1 border-b border-white/12 pb-5 lg:flex-row lg:items-end lg:justify-between"
              >
                <dt className="text-sm text-mist lg:text-right">{stat.label}</dt>
                <dd className="font-display text-[clamp(3rem,5vw,4.5rem)] leading-none font-semibold tracking-tighter text-snow">
                  <CountUp to={stat.value} suffix={stat.suffix} mode="roll" duration={1.8} />
                </dd>
              </div>
            ))}
          </dl>

          {showLink && (
            <CtaButton href="/about" variant="outline" className="mt-10">
              More about us
            </CtaButton>
          )}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Accordion items={about.items} />
        </div>
      </div>
    </section>
  );
}
