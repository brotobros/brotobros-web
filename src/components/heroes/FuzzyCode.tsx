"use client";

import FuzzyText from "@/components/reactbits/FuzzyText";

/** 404 mark: React Bits FuzzyText in the brand gradient; hover to crank up the static. */
export function FuzzyCode() {
  return (
    <div aria-hidden="true" className="font-brand">
      <FuzzyText
        fontSize="clamp(7rem, 24vw, 18rem)"
        fontWeight={700}
        fontFamily="inherit"
        gradient={["#7b2ff7", "#b026e8", "#f2389c"]}
        baseIntensity={0.18}
        hoverIntensity={0.55}
        enableHover
      >
        404
      </FuzzyText>
    </div>
  );
}
