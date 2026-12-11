import { Accordion } from "@/components/shared/Accordion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { faqs, site } from "@/lib/site";

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="relative py-28 sm:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-title" className="mt-5 text-h2 font-light">
            Questions we hear often
          </h2>
          <p className="mt-6 max-w-md text-lead">
            Can&apos;t find your answer? Email{" "}
            <a href={`mailto:${site.email}`} className="text-snow underline decoration-white/30 underline-offset-4 hover:decoration-magenta">
              {site.email}
            </a>{" "}
            and we&apos;ll get back to you.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
