import { Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { SocialLinks } from "@/components/ui/SocialIcon";
import { contact, officeLabel, offices, site, telHref, whatsappHref } from "@/lib/site";
import { ContactForm } from "./ContactForm";

const iconClass =
  "grid size-11 shrink-0 place-items-center rounded-full border border-white/12 bg-white/4 text-snow transition-colors duration-300";

export function Contact() {
  return (
    <section id="contact" aria-label="Contact details and form" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 -z-10 size-160 rounded-full bg-violet/20 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-40 -z-10 size-120 rounded-full bg-magenta/12 blur-[150px]"
      />

      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 className="text-h3 font-normal">Reach out anytime</h2>
          <p className="mt-4 max-w-md leading-relaxed">{contact.body}</p>

          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            <li>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-4 py-4">
                <span className={`${iconClass} group-hover:border-transparent group-hover:bg-brand`}>
                  <Mail className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-mist/80">Email</span>
                  <span className="block text-snow">{site.email}</span>
                </span>
              </a>
            </li>
            {offices.map((office) => (
              <li key={office.phone.digits} className="flex items-center gap-4 py-4">
                <span className={iconClass}>
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-mist/80">{officeLabel(office)}</span>
                  <a
                    href={telHref(office)}
                    className="block text-snow underline decoration-transparent underline-offset-4 transition-colors hover:decoration-magenta"
                  >
                    {office.phone.display}
                    <span className="sr-only"> (call)</span>
                  </a>
                </span>
                <a
                  href={whatsappHref(office)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25d366] px-4 py-2 text-sm font-medium text-void transition-transform hover:-translate-y-0.5"
                >
                  <FaWhatsapp className="size-4" aria-hidden="true" />
                  WhatsApp
                  <span className="sr-only"> {officeLabel(office)} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-sans text-sm font-medium text-snow">Not sure where to start?</h3>
          <p className="mt-2 text-sm text-mist/80">Say hello on social — we reply there too.</p>
          <SocialLinks className="mt-4" size="sm" />
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-4xl border border-white/10 bg-white/3 p-6 shadow-[0_40px_120px_-60px_rgb(123_47_247/0.6)] backdrop-blur-xl sm:p-10">
            <h2 className="text-h3 font-normal">Tell us about your project</h2>
            <p className="mt-2 mb-8 text-[0.95rem]">Share a few details and we&apos;ll reply with next steps and a quote.</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
