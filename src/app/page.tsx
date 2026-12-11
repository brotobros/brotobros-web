import { About } from "@/components/sections/about/About";
import { Hero } from "@/components/sections/hero/Hero";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/services/Services";
import { TechStack } from "@/components/sections/TechStack";
import { VelocityBand } from "@/components/sections/VelocityBand";
import { Showcase } from "@/components/sections/work/Showcase";
import { CtaBand } from "@/components/shared/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <VelocityBand />
      <Showcase />
      <Services />
      <TechStack />
      <About showLink />
      <Process />
      <CtaBand />
    </>
  );
}
