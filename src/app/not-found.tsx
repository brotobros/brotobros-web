import type { Metadata } from "next";
import { FuzzyCode } from "@/components/heroes/FuzzyCode";
import { CtaButton } from "@/components/ui/CtaButton";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="container-x flex min-h-svh flex-col items-center justify-center py-40 text-center">
      <FuzzyCode />
      <h1 className="mt-6 text-h2 font-light">This page isn&apos;t here.</h1>
      <p className="mt-4 max-w-md text-lead">The link may be old or mistyped. Head back to the homepage to find what you need.</p>
      <CtaButton href="/" className="mt-10">
        Go to homepage
      </CtaButton>
    </section>
  );
}
