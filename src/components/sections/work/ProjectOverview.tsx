import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/site";

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
      <dt className="text-sm text-mist">{term}</dt>
      <dd className="text-snow">{children}</dd>
    </div>
  );
}

/** Project page: what the project is, the key facts, and what the build includes. */
export function ProjectOverview({ project }: { project: Project }) {
  const [from, to] = project.accent;
  const vars = { "--from": from, "--to": to } as CSSProperties;

  return (
    <section id="overview" aria-labelledby="overview-title" style={vars} className="relative py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h2 id="overview-title" className="text-h2 font-light">
            About the project
          </h2>
          <div className="mt-8 max-w-[62ch] space-y-5 text-lead text-snow/85">
            {project.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <dl className="divide-y divide-white/10 border-y border-white/10 lg:col-span-4 lg:col-start-9 lg:self-end">
          <Fact term="Client">{project.client}</Fact>
          <Fact term="Type">{project.category}</Fact>
          {project.stack && <Fact term="Built with">{project.stack.join(", ")}</Fact>}
          <Fact term="Website">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-(--from)"
            >
              {project.domain}
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            {project.linkNote && <span className="mt-1.5 block text-sm text-mist">{project.linkNote}</span>}
          </Fact>
        </dl>
      </div>

      <div className="container-x mt-20 sm:mt-28">
        <h2 className="text-h3 font-normal">What we built</h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-4xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {project.highlights.map((item) => (
            <li key={item.title} className="bg-void p-7 sm:p-10">
              <span aria-hidden="true" className="block h-0.75 w-10 rounded-full bg-linear-to-r from-(--from) to-(--to)" />
              <h3 className="mt-6 text-[1.35rem] leading-snug font-normal tracking-[-0.01em] text-snow">{item.title}</h3>
              <p className="mt-3 max-w-[46ch] text-mist">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
