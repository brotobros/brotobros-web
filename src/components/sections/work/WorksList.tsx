import { ArrowUpRight } from "lucide-react";
import { CtaButton } from "@/components/ui/CtaButton";
import { AppLink } from "@/components/ui/AppLink";
import { projects } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ProjectArt } from "./ProjectArt";

/** Works page list: every project gets the generated card art; screenshots live on its project page. */
export function WorksList() {
  return (
    <section aria-label="Projects" className="relative py-20 sm:py-28">
      <div className="container-x space-y-6 lg:space-y-8">
        {projects.map((project, index) => {
          const href = `/works/${project.slug}`;
          return (
            <article
              key={project.slug}
              id={project.slug}
              aria-labelledby={`${project.slug}-title`}
              className="group grid gap-6 rounded-4xl border border-white/10 bg-white/2.5 p-3 lg:grid-cols-12 lg:gap-10 lg:p-4"
            >
              <AppLink
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className={cn("block aspect-16/11 lg:col-span-7 lg:aspect-auto lg:min-h-120", index % 2 === 1 && "lg:order-2")}
              >
                <ProjectArt project={project} />
              </AppLink>

              <div className={cn("flex flex-col px-3 pb-5 sm:px-5 lg:col-span-5 lg:py-8", index % 2 === 1 && "lg:order-1 lg:pl-8")}>
                <p className="text-sm text-mist">{project.category}</p>
                <h2 id={`${project.slug}-title`} className="mt-3 text-[clamp(2.25rem,4.2vw,3.75rem)] leading-none font-light tracking-[-0.04em]">
                  <AppLink href={href} className="transition-colors hover:text-snow/80">
                    {project.name}
                  </AppLink>
                </h2>
                <p className="mt-2 text-sm text-mist/80">{project.client}</p>
                <p className="mt-6 max-w-md text-lead text-snow/85">{project.summary}</p>

                <ul className="mt-8 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-white/12 px-3 py-1 text-xs text-snow/80">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-auto lg:pt-10">
                  <CtaButton href={href} variant="outline">
                    View project
                    <span className="sr-only">: {project.name}</span>
                  </CtaButton>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-snow"
                  >
                    Visit live site
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">for {project.name} (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
