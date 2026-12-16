"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import type { IconType } from "react-icons";
import { FaBars, FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaXmark, FaXTwitter } from "react-icons/fa6";
import { useIntro } from "@/components/providers/IntroProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { AppLink } from "@/components/ui/AppLink";
import { BrandMark, Logo } from "@/components/ui/Logo";
import { WhatsAppPicker } from "@/components/ui/WhatsAppPicker";
import { companyNav, mainNav, offices, site, socials, telHref, type SocialKey } from "@/lib/site";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

const headerSocials: { key: SocialKey; icon: IconType }[] = [
  { key: "instagram", icon: FaInstagram },
  { key: "facebook", icon: FaFacebookF },
  { key: "x", icon: FaXTwitter },
  { key: "linkedin", icon: FaLinkedinIn },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/**
 * Full-width transparent bar with the full logo at the top of the page.
 * Once scrolled it condenses into a blurred pill with the compact mark,
 * hides while scrolling down and returns on scroll up.
 */
export function Header() {
  const pathname = usePathname();
  const { done } = useIntro();
  const { stop, start } = useSmoothScroll();
  const { scrollY } = useScroll();
  const [atTop, setAtTop] = useState(true);
  const [visible, setVisible] = useState(true);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setAtTop(y <= 8);
    setVisible(y <= 50 || y < previous);
  });

  const closeSidebar = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Lock scroll, focus the first link and close on Escape while the sidebar is open.
  useEffect(() => {
    if (!open) return;
    stop();
    document.documentElement.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && closeSidebar();
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
      document.documentElement.style.overflow = "";
      start();
    };
  }, [open, stop, start, closeSidebar]);

  const socialHref = (key: SocialKey) => socials.find((s) => s.key === key)?.href ?? "#";

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "transition-transform duration-500 ease-in-out",
            visible || open ? "translate-y-0 lg:pt-5" : "-translate-y-full",
          )}
        >
          <header
            className={cn(
              "mx-auto w-full transition-all duration-500 ease-in-out lg:rounded-full",
              atTop
                ? "max-w-352 border border-transparent bg-transparent px-[clamp(1.25rem,4vw,3rem)] py-4"
                : "border-b border-white/10 bg-void/55 px-5 py-3 shadow-[0_24px_60px_-30px_rgb(0_0_0/0.9)] backdrop-blur-lg lg:max-w-3xl lg:border",
            )}
          >
            <div className="flex items-center justify-between gap-6">
              <AppLink href="/" aria-label="Brotobros home" className="relative flex h-11 shrink-0 items-center">
                <AnimatePresence mode="wait" initial={false}>
                  {atTop ? (
                    <motion.span
                      key="full"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3 }}
                      className="block"
                    >
                      <Logo variant="full" decorative className="h-9 sm:h-11" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="mark"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.3 }}
                      className="block"
                    >
                      <BrandMark className="size-9" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </AppLink>

              <nav aria-label="Primary" className="hidden lg:block">
                <ul className="flex items-center gap-1">
                  {mainNav.map(({ href, label }) => {
                    const active = isActive(pathname, href);
                    return (
                      <li key={href}>
                        <AppLink
                          href={href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "relative flex flex-col items-center px-3 py-2 text-[0.95rem] font-semibold transition-colors duration-300 hover:text-magenta",
                            active ? "text-snow" : "text-snow/75",
                          )}
                        >
                          {label}
                          {active && (
                            <motion.span
                              layoutId="nav-dot"
                              transition={{ duration: 0.5, ease: EASE }}
                              className="absolute -bottom-0.5 size-1.5 rounded-full bg-brand"
                            />
                          )}
                        </AppLink>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <ul className="hidden items-center gap-4 lg:flex">
                <li className={cn(!atTop && "hidden")}>
                  <WhatsAppPicker
                    label="Chat with Brotobros on WhatsApp"
                    className="grid size-8 place-items-center text-snow transition-colors duration-300 hover:text-magenta"
                  >
                    <FaWhatsapp className="size-4.5" aria-hidden="true" />
                  </WhatsAppPicker>
                </li>
                {headerSocials.map(({ key, icon: Icon }) => (
                  <li key={key}>
                    <a
                      href={socialHref(key)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Brotobros on ${socials.find((s) => s.key === key)?.label}`}
                      className="grid size-8 place-items-center text-snow transition-colors duration-300 hover:text-magenta"
                    >
                      <Icon className="size-4.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-controls="mobile-sidebar"
                aria-label="Open menu"
                className="grid size-11 place-items-center rounded-full text-snow lg:hidden"
              >
                <FaBars className="size-5" aria-hidden="true" />
              </button>
            </div>
          </header>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              aria-hidden="true"
              onClick={closeSidebar}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-60 bg-void/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              key="sidebar"
              id="mobile-sidebar"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="fixed inset-y-0 left-0 z-70 flex w-[min(20rem,86vw)] flex-col overflow-y-auto border-r border-white/10 bg-night/95 px-6 pt-6 pb-8 shadow-[30px_0_80px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl lg:hidden"
            >
              <div className="flex items-center justify-between">
                <AppLink href="/" onClick={() => setOpen(false)} aria-label="Brotobros home">
                  <Logo variant="full" decorative className="h-10" />
                </AppLink>
                <button
                  type="button"
                  onClick={closeSidebar}
                  aria-label="Close menu"
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-snow"
                >
                  <FaXmark className="size-4.5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-10">
                <ul className="space-y-1">
                  {mainNav.map(({ href, label }, index) => {
                    const active = isActive(pathname, href);
                    return (
                      <motion.li
                        key={href}
                        initial={{ x: -24, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 + index * 0.05, ease: EASE }}
                      >
                        <AppLink
                          ref={index === 0 ? firstLinkRef : undefined}
                          href={href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between rounded-2xl px-4 py-3 text-lg font-semibold transition-colors",
                            active ? "bg-white/8 text-snow" : "text-snow/75 hover:text-magenta",
                          )}
                        >
                          {label}
                          {active && <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />}
                        </AppLink>
                      </motion.li>
                    );
                  })}
                </ul>
                <ul className="mt-6 flex gap-2 border-t border-white/10 px-4 pt-6">
                  {companyNav.map(({ href, label }) => (
                    <li key={href}>
                      <AppLink
                        href={href}
                        onClick={() => setOpen(false)}
                        className="mr-5 text-mist transition-colors hover:text-snow"
                      >
                        {label}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto space-y-5 px-4 pt-10">
                <div className="space-y-1">
                  <a href={`mailto:${site.email}`} className="block text-snow">
                    {site.email}
                  </a>
                  {offices.map((office) => (
                    <a key={office.phone.digits} href={telHref(office)} className="block text-mist">
                      {office.phone.display}
                      <span className="text-mist/70"> {office.city}</span>
                    </a>
                  ))}
                </div>
                <ul className="flex gap-3">
                  <li>
                    <WhatsAppPicker
                      label="Chat with Brotobros on WhatsApp"
                      className="grid size-10 place-items-center rounded-full border border-white/12 text-snow transition-colors hover:border-transparent hover:bg-brand"
                    >
                      <FaWhatsapp className="size-4" aria-hidden="true" />
                    </WhatsAppPicker>
                  </li>
                  {headerSocials.map(({ key, icon: Icon }) => (
                    <li key={key}>
                      <a
                        href={socialHref(key)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Brotobros on ${socials.find((s) => s.key === key)?.label}`}
                        className="grid size-10 place-items-center rounded-full border border-white/12 text-snow transition-colors hover:border-transparent hover:bg-brand"
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
