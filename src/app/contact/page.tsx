import type { Metadata } from "next";
import { ContactHero } from "@/components/heroes/ContactHero";
import { Contact } from "@/components/sections/contact/Contact";
import { Faq } from "@/components/sections/Faq";
import { offices, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Tell Brotobros about your project. Email ${site.email}, or call or WhatsApp us in ${offices.map((o) => `${o.city} (${o.phone.display})`).join(" or ")}.`,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <Contact />
      <Faq />
    </>
  );
}
