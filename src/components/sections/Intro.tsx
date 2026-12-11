import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { CtaButton } from "@/components/ui/CtaButton";
import { intro } from "@/lib/site";

export function Intro() {
  return (
    <section aria-label="What we do" className="relative overflow-hidden py-28 sm:py-36 lg:py-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 size-128 rounded-full bg-violet/15 blur-[140px]"
      />
      <div className="container-x relative">
        <ScrollReveal
          baseOpacity={0.12}
          enableBlur
          blurStrength={6}
          baseRotation={2}
          containerClassName="max-w-6xl"
          textClassName="font-display text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.08] font-light tracking-[-0.035em] text-snow"
          rotationEnd="bottom 60%"
          wordAnimationEnd="bottom 55%"
        >
          {intro.statement}
        </ScrollReveal>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 lg:mt-24 lg:grid-cols-12">
          <h2 className="font-display text-h3 font-normal lg:col-span-4">{intro.connectTitle}</h2>
          <div className="lg:col-span-6 lg:col-start-6">
            <p className="text-lead">{intro.connect}</p>
            <CtaButton href="/services" variant="link" className="mt-8">
              Explore our services
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
