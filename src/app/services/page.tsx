import type { Metadata } from "next";
import { ServicesHero } from "@/components/heroes/ServicesHero";
import { Faq } from "@/components/sections/Faq";
import { Process } from "@/components/sections/Process";
import { ServiceDetails } from "@/components/sections/services/ServiceDetails";
import { TechStack } from "@/components/sections/TechStack";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-stack web development, mobile apps, automation testing, machine learning and ongoing maintenance — delivered by one remote-first team.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceDetails />
      <Process />
      <TechStack />
      <Faq />
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: service.title,
              description: service.overview,
              url: `${site.url}/services#${service.slug}`,
              provider: { "@id": `${site.url}/#organization` },
            },
          })),
        }}
      />
    </>
  );
}
