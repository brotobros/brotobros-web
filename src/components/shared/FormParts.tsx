"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, CircleAlert, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-2xl border border-white/10 bg-white/3 px-5 py-4 text-snow placeholder:text-mist/45 transition-[border-color,background-color] duration-300 outline-none hover:border-white/20 focus:border-violet focus:bg-white/6 aria-invalid:border-magenta";

export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm text-snow/90">
        {label}
        {hint && <span className="text-xs text-mist/70">{hint}</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden pt-2 text-sm text-magenta"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Hidden field bots fill and people never see. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] size-px overflow-hidden">
      <label htmlFor="website">Website</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function SubmitButton({ pending, label, pendingLabel }: { pending: boolean; label: string; pendingLabel: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="group inline-flex items-center justify-center gap-3 rounded-full bg-brand py-2 pr-2 pl-7 font-medium text-snow shadow-[0_18px_50px_-18px_rgb(176_38_232/0.9)] transition-[transform,box-shadow,opacity] duration-300 ease-out-expo hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-70"
    >
      {pending ? pendingLabel : label}
      <span className="grid size-11 place-items-center rounded-full bg-snow text-void transition-transform duration-500 ease-out-expo group-hover:rotate-45 group-disabled:rotate-0">
        {pending ? (
          <LoaderCircle className="size-4.5 animate-spin" aria-hidden="true" />
        ) : (
          <ArrowUpRight className="size-4.5" strokeWidth={2.25} aria-hidden="true" />
        )}
      </span>
    </button>
  );
}

export function FormStatus({ id, result }: { id: string; result: { status: "success" | "error"; message: string } | null }) {
  return (
    <div id={id} role="status" aria-live="polite">
      <AnimatePresence mode="wait">
        {result && (
          <motion.p
            key={result.status + result.message}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className={cn(
              "flex items-start gap-3 rounded-2xl border px-5 py-4 text-sm text-snow",
              result.status === "success" ? "border-aurora/30 bg-aurora/10" : "border-magenta/30 bg-magenta/10",
            )}
          >
            {result.status === "success" ? (
              <Check className="mt-0.5 size-4 shrink-0 text-aurora" aria-hidden="true" />
            ) : (
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-magenta" aria-hidden="true" />
            )}
            {result.message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
