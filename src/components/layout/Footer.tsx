import { cacheLife } from "next/cache";
import { AppLink } from "@/components/ui/AppLink";
import { Logo } from "@/components/ui/Logo";
import { WORDMARK_PATH } from "@/components/ui/logo-paths";
import { SocialLinks } from "@/components/ui/SocialIcon";
import { companyNav, mainNav, officeLabel, offices, site, telHref, whatsappHref } from "@/lib/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "transition-colors duration-300 hover:text-snow";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-void pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-240 -translate-x-1/2 rounded-full bg-violet/25 blur-[140px]"
      />

      <div className="container-x relative grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-5">
          <AppLink href="/" aria-label="Brotobros home" className="inline-block">
            <Logo variant="full" decorative className="h-14" />
          </AppLink>
          <p className="mt-6 max-w-sm leading-relaxed">
            A remote-first crew of developers building websites, apps and AI products that fit your budget — without
            cutting corners on quality.
          </p>
          <SocialLinks className="mt-8" size="sm" />
        </div>

        <nav aria-label="Pages" className="lg:col-span-2">
          <h2 className="font-sans text-sm font-medium text-snow">Explore</h2>
          <ul className="mt-5 space-y-3">
            {mainNav.map(({ href, label }) => (
              <li key={href}>
                <AppLink href={href} className={linkClass}>
                  {label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-2">
          <h2 className="font-sans text-sm font-medium text-snow">Company</h2>
          <ul className="mt-5 space-y-3">
            {companyNav.map(({ href, label }) => (
              <li key={href}>
                <AppLink href={href} className={linkClass}>
                  {label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:col-span-2 lg:col-span-3">
          <h2 className="font-sans text-sm font-medium text-snow">Get in touch</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
            {offices.map((office) => (
              <li key={office.phone.digits} className="pt-2">
                <p className="text-sm text-snow">{officeLabel(office)}</p>
                <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                  <a href={telHref(office)} className={linkClass}>
                    {office.phone.display}
                  </a>
                  <a href={whatsappHref(office)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    WhatsApp
                    <span className="sr-only"> {officeLabel(office)} (opens in a new tab)</span>
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x relative mt-16 flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-mist/80 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Copyright © <CopyrightYear /> Brotobros. All rights reserved.
        </p>
        <p>We code the future.</p>
      </div>

      <svg aria-hidden="true" viewBox="1.5 1.3 253 43.1" className="relative mx-auto mb-[-3%] block w-full px-[clamp(1.25rem,4vw,3rem)]">
        <defs>
          <linearGradient id="footer-wordmark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path fillRule="evenodd" fill="url(#footer-wordmark)" d={WORDMARK_PATH} />
      </svg>
    </footer>
  );
}
