import { About } from "@/components/sections/about/About";
import { BlogShowcase } from "@/components/sections/blog/BlogShowcase";
import { Hero } from "@/components/sections/hero/Hero";
import { Intro } from "@/components/sections/Intro";
import { Locations } from "@/components/sections/Locations";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/services/Services";
import { TechStack } from "@/components/sections/TechStack";
import { VelocityBand } from "@/components/sections/VelocityBand";
import { Work } from "@/components/sections/work/Work";
import { CtaBand } from "@/components/shared/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <VelocityBand />
      <Work />
      <Services />
      <TechStack />
      <About showLink />
      <Locations />
      <Process />
      <BlogShowcase />
      <CtaBand />
    </>
  );
}
