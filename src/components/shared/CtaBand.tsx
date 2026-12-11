import { FaWhatsapp } from "react-icons/fa6";
import Magnet from "@/components/reactbits/Magnet";
import { CtaButton } from "@/components/ui/CtaButton";
import { MARK_PATH } from "@/components/ui/logo-paths";
import { site } from "@/lib/site";

type CtaBandProps = {
  title?: string;
  body?: string;
};

export function CtaBand({
  title = "Still waiting for growth? Let's build it together.",
  body = "Tell us what you're building. We'll reply with a plan, a timeline and a quote that fits your budget.",
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-title" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[36px] bg-brand px-6 py-16 shadow-[0_50px_120px_-50px_rgb(176_38_232/0.8)] sm:px-14 sm:py-20 lg:px-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -left-20 -z-10 size-120 rounded-full bg-white/20 blur-[120px]"
          />
          <svg
            aria-hidden="true"
            viewBox="2.1 1.7 31.3 42.2"
            className="pointer-events-none absolute -right-10 -bottom-24 -z-10 h-[130%] fill-white/10 sm:right-6"
          >
            <path fillRule="evenodd" d={MARK_PATH} />
          </svg>

          <h2 id="cta-title" className="max-w-[16ch] text-h2 font-light">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-lead text-snow/90">{body}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Magnet padding={80} magnetStrength={4} maxOffset={16}>
              <CtaButton href="/contact" variant="light">
                Build your project
              </CtaButton>
            </Magnet>
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-2 font-medium text-snow underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
            >
              <FaWhatsapp className="size-5" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
