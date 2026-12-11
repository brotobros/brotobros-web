import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectHero } from "@/components/heroes/ProjectHero";
import { NextProject } from "@/components/sections/work/NextProject";
import { ProjectGallery } from "@/components/sections/work/ProjectGallery";
import { ProjectOverview } from "@/components/sections/work/ProjectOverview";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { getProject, projects, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.name} — ${project.category}`;
  const cover = project.shots[0];
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/works/${project.slug}` },
    openGraph: {
      url: `/works/${project.slug}`,
      title,
      description: project.summary,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.caption }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <ProjectHero project={project} />
      <ProjectOverview project={project} />
      <ProjectGallery project={project} />
      <NextProject project={next} />
      <CtaBand
        title="Want something like this?"
        body="Tell us what you're building. We'll reply with a plan, a timeline and a quote that fits your budget."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          description: project.summary,
          genre: project.category,
          url: `${site.url}/works/${project.slug}`,
          image: project.shots.map((shot) => `${site.url}${shot.src}`),
          creator: { "@id": `${site.url}/#organization` },
          sameAs: project.url,
          ...(project.stack && { keywords: project.stack.join(", ") }),
        }}
      />
    </>
  );
}
