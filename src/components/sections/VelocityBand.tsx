import { Fragment } from "react";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity";

function Spark() {
  return (
    <span aria-hidden="true" className="mx-[0.35em] inline-block text-[0.6em] align-middle text-magenta">
      ✦
    </span>
  );
}

const row = (items: string[]) => (
  <>
    {items.map((item, index) => (
      <Fragment key={item}>
        {index > 0 && <Spark />}
        {item}
      </Fragment>
    ))}
  </>
);

/** Kinetic band: two rows of what we build that speed up and skew with scroll velocity. */
export function VelocityBand() {
  return (
    <section aria-label="What we build" className="relative overflow-hidden border-y border-white/10 bg-night py-10 sm:py-14">
      <ScrollVelocity
        texts={[row(["Websites", "Web apps", "Mobile apps"]), row(["AI products", "Test automation", "Ongoing support"])]}
        velocity={55}
        numCopies={4}
        separator={<Spark />}
        fadeEdges
        outlineAlternate
        skewWithVelocity={6}
        draggable
        className="font-brand text-[clamp(2.5rem,7vw,6.5rem)] leading-[1.15] font-bold tracking-[-0.03em] text-snow"
      />
    </section>
  );
}
