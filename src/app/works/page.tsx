import type { Metadata } from "next";
import { WorksHero } from "@/components/heroes/WorksHero";
import { WorksList } from "@/components/sections/work/WorksList";
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata: Metadata = {
  title: "Our work",
  description:
    "Websites and products Brotobros has designed, built and launched — including Car Nation, Flyway Travel, Spekora and Voxy.",
  alternates: { canonical: "/works" },
  openGraph: { url: "/works" },
};

export default function WorksPage() {
  return (
    <>
      <WorksHero />
      <WorksList />
      <CtaBand
        title="Your project could be next."
        body="Tell us what you're building and we'll come back with a plan and a quote that fits your budget."
      />
    </>
  );
}
