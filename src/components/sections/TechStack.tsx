"use client";

import type { IconType } from "react-icons";
import {
  SiAndroid,
  SiApple,
  SiCypress,
  SiDocker,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGithubactions,
  SiGooglecloud,
  SiGreensock,
  SiLangchain,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiSelenium,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import LogoLoop, { type LogoItem } from "@/components/reactbits/LogoLoop";
import { Eyebrow } from "@/components/ui/Eyebrow";

type Tool = { name: string; icon: IconType; color: string };

const rowOne: Tool[] = [
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
  { name: "NestJS", icon: SiNestjs, color: "#e0234e" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "GSAP", icon: SiGreensock, color: "#0ae448" },
  { name: "Flutter", icon: SiFlutter, color: "#54c5f8" },
  { name: "Android", icon: SiAndroid, color: "#3ddc84" },
  { name: "iOS", icon: SiApple, color: "#ffffff" },
  { name: "Figma", icon: SiFigma, color: "#f24e1e" },
  { name: "Vercel", icon: SiVercel, color: "#ffffff" },
];

const rowTwo: Tool[] = [
  { name: "Python", icon: SiPython, color: "#ffd43b" },
  { name: "TensorFlow", icon: SiTensorflow, color: "#ff6f00" },
  { name: "PyTorch", icon: SiPytorch, color: "#ee4c2c" },
  { name: "LangChain", icon: SiLangchain, color: "#1c9c7c" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
  { name: "Supabase", icon: SiSupabase, color: "#3ecf8e" },
  { name: "Firebase", icon: SiFirebase, color: "#ffca28" },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "Google Cloud", icon: SiGooglecloud, color: "#4285f4" },
  { name: "Selenium", icon: SiSelenium, color: "#43b02a" },
  { name: "Cypress", icon: SiCypress, color: "#69d3a7" },
  { name: "GitHub Actions", icon: SiGithubactions, color: "#2088ff" },
];

const toLogos = (tools: Tool[]): LogoItem[] =>
  tools.map(({ name, icon: Icon, color }) => ({
    node: <Icon className="size-7" aria-hidden="true" />,
    title: name,
    ariaLabel: name,
    hoverColor: color,
  }));

/** Tile around each logo; the icon picks up its brand colour on hover (via LogoLoop's hoverColor). */
const renderTile = (item: LogoItem) => (
  <span className="flex h-28 w-40 flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/3 transition-colors duration-300 group-hover/item:border-white/25 group-hover/item:bg-white/6 sm:w-44">
    {"node" in item && item.node}
    <span className="text-xs leading-none text-mist">{item.title}</span>
  </span>
);

export function TechStack() {
  return (
    <section aria-labelledby="stack-title" className="relative overflow-hidden border-y border-white/10 bg-night py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-200 -translate-x-1/2 rounded-full bg-violet/20 blur-[120px]"
      />
      <div className="container-x relative flex flex-col items-center text-center">
        <Eyebrow>Our toolkit</Eyebrow>
        <h2 id="stack-title" className="mt-5 max-w-2xl text-h3 font-normal">
          Modern, proven technology — picked for your project, not for our habits
        </h2>
      </div>
      <div className="relative mt-14 space-y-4">
        <LogoLoop
          logos={toLogos(rowOne)}
          speed={45}
          direction="left"
          logoHeight={112}
          gap={16}
          hoverSpeed={8}
          fadeOut
          renderItem={renderTile}
          ariaLabel="Frontend, mobile and design tools"
          className="text-snow/85"
        />
        <LogoLoop
          logos={toLogos(rowTwo)}
          speed={45}
          direction="right"
          logoHeight={112}
          gap={16}
          hoverSpeed={8}
          fadeOut
          renderItem={renderTile}
          ariaLabel="AI, data, cloud and testing tools"
          className="text-snow/85"
        />
      </div>
    </section>
  );
}
