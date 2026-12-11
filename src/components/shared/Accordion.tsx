"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

type AccordionItem = { title: string; body: string };

type AccordionProps = {
  items: readonly AccordionItem[];
  /** Index open on first render; -1 for all closed. */
  defaultOpen?: number;
  className?: string;
};

export function Accordion({ items, defaultOpen = 0, className }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();

  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <li
            key={item.title}
            className={cn(
              "overflow-hidden rounded-[26px] border backdrop-blur-xl transition-colors duration-500",
              isOpen ? "border-white/20 bg-white/6" : "border-white/10 bg-white/2.5 hover:border-white/20",
            )}
          >
            <h3 className="font-sans text-base">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left sm:px-8 sm:py-7"
              >
                <span className="font-display text-[clamp(1.25rem,2vw,1.65rem)] leading-tight font-normal tracking-[-0.02em] text-snow">
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full transition-[background-color,color,rotate] duration-500 ease-out-expo",
                    isOpen ? "rotate-45 bg-brand text-snow" : "bg-snow text-void",
                  )}
                >
                  <Plus className="size-4.5" strokeWidth={2.25} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <p className="max-w-2xl px-6 pb-7 leading-relaxed sm:px-8 sm:pb-8">{item.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
