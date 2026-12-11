"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import type { Project, ProjectShot } from "@/lib/site";
import { cn } from "@/lib/utils";

function BrowserFrame({ shot, domain, sizes }: { shot: ProjectShot; domain: string; sizes: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-night shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9)] sm:rounded-3xl">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5 sm:py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-white/20 sm:size-2.5" />
          <span className="size-2 rounded-full bg-white/20 sm:size-2.5" />
          <span className="size-2 rounded-full bg-white/20 sm:size-2.5" />
        </div>
        <span className="mx-auto truncate rounded-full bg-white/6 px-4 py-0.5 text-xs text-mist sm:py-1">{domain}</span>
      </div>
      <Image
        src={shot.src}
        alt={shot.caption}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.015]"
      />
    </div>
  );
}

/** Project screenshots in browser frames; any frame opens a full-screen viewer (arrow keys, Esc). */
export function ProjectGallery({ project }: { project: Project }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState(0);
  const { stop, start } = useSmoothScroll();

  const shots = project.shots;
  const [from, to] = project.accent;
  const vars = { "--from": from, "--to": to } as CSSProperties;
  const current = shots[active] ?? shots[0];

  const open = (index: number, event: MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget;
    setActive(index);
    stop();
    document.documentElement.style.setProperty("overflow", "hidden");
    dialogRef.current?.showModal();
  };

  const onClose = () => {
    start();
    document.documentElement.style.removeProperty("overflow");
    triggerRef.current?.focus({ preventScroll: true });
  };

  const step = (by: number) => setActive((index) => (index + by + shots.length) % shots.length);

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  return (
    <section aria-labelledby="screens-title" style={vars} className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 left-1/2 -z-10 h-120 w-[min(70rem,90vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--from)_22%,transparent),transparent)] blur-3xl"
      />
      <div className="container-x">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="screens-title" className="text-h2 font-light">
            Screens
          </h2>
          <p className="text-sm text-mist">Select a screen to view it full size.</p>
        </div>

        <ul className={cn("mt-12 grid gap-x-6 gap-y-12 sm:mt-16 lg:gap-x-8", shots.length > 2 && "lg:grid-cols-2")}>
          {shots.map((shot, index) => (
            <li key={shot.src} className={cn(shots.length > 2 && index === 0 && "lg:col-span-2")}>
              <figure>
                <button
                  type="button"
                  onClick={(event) => open(index, event)}
                  className="group relative block w-full cursor-zoom-in rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta sm:rounded-3xl"
                >
                  <BrowserFrame
                    shot={shot}
                    domain={project.domain}
                    sizes={shots.length > 2 && index > 0 ? "(min-width: 1024px) 45vw, 92vw" : "(min-width: 1280px) 1200px, 92vw"}
                  />
                  <span className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-void/70 text-snow opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="size-4.5" aria-hidden="true" />
                  </span>
                  <span className="sr-only">View full size</span>
                </button>
                <figcaption className="mt-4 flex items-start gap-3 text-sm text-mist">
                  <span aria-hidden="true" className="mt-1.75 h-px w-6 shrink-0 bg-linear-to-r from-(--from) to-(--to)" />
                  {shot.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={`${project.name} screens`}
        onClose={onClose}
        onKeyDown={onKeyDown}
        onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-void/92 p-0 text-snow backdrop-blur-md transition-opacity duration-300 backdrop:bg-transparent starting:open:opacity-0"
      >
        <div className="flex h-full flex-col">
          <div className="container-x flex items-center justify-between gap-4 py-5">
            <p className="text-sm text-mist" aria-live="polite">
              <span className="text-snow">{project.name}</span> — {active + 1} of {shots.length}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/8"
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Close</span>
            </button>
          </div>

          <figure
            className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-4 pb-6"
            onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.caption}
              width={current.width}
              height={current.height}
              sizes="96vw"
              className="h-auto max-h-[calc(100dvh-11rem)] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9)]"
            />
            <figcaption className="text-center text-sm text-mist">{current.caption}</figcaption>
          </figure>

          {shots.length > 1 && (
            <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-3 sm:px-6">
              <button
                type="button"
                onClick={() => step(-1)}
                className="pointer-events-auto grid size-12 place-items-center rounded-full border border-white/15 bg-void/60 backdrop-blur-md transition-colors hover:bg-white/10"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
                <span className="sr-only">Previous screen</span>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="pointer-events-auto grid size-12 place-items-center rounded-full border border-white/15 bg-void/60 backdrop-blur-md transition-colors hover:bg-white/10"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
                <span className="sr-only">Next screen</span>
              </button>
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
