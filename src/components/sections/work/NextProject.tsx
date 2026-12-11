import { ArrowRight } from "lucide-react";
import { AppLink } from "@/components/ui/AppLink";
import type { Project } from "@/lib/site";
import { ProjectArt } from "./ProjectArt";

/** Project page footer: a large link to the next project in the list. */
export function NextProject({ project }: { project: Project }) {
  return (
    <section aria-labelledby="next-title" className="border-t border-white/10 pt-20 sm:pt-28">
      <div className="container-x">
        <h2 id="next-title" className="text-sm text-mist">
          Next project
        </h2>
        <AppLink href={`/works/${project.slug}`} className="group mt-6 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.92] font-light tracking-[-0.045em] text-snow">
              {project.name}
            </p>
            <p className="mt-4 text-mist">{project.category}</p>
            <span className="mt-8 inline-flex items-center gap-3 text-[0.95rem] font-medium text-snow">
              View project
              <span className="grid size-10 place-items-center rounded-full bg-snow text-void transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                <ArrowRight className="size-4.5" aria-hidden="true" />
              </span>
            </span>
          </div>
          <div className="aspect-16/10 lg:col-span-7">
            <ProjectArt project={project} />
          </div>
        </AppLink>
      </div>
    </section>
  );
}
