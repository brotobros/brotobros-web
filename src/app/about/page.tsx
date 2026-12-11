import type { Metadata } from "next";
import { AboutHero } from "@/components/heroes/AboutHero";
import { About } from "@/components/sections/about/About";
import { Values } from "@/components/sections/about/Values";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { TechStack } from "@/components/sections/TechStack";
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Brotobros is a remote-first crew of developer friends building websites, apps and AI products — fairly priced and delivered by the people who write the code.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Intro />
      <About eyebrow="Who we are" title="Why teams choose us" id="who-we-are" />
      <Values />
      <Process />
      <TechStack />
      <CtaBand />
    </>
  );
}
