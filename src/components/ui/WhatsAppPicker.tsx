"use client";

import { useId, useRef, type ReactNode, type ToggleEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { officeLabel, offices, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const GAP = 10;
const EDGE = 12;

type Props = {
  children: ReactNode;
  /** Classes for the trigger button. */
  className?: string;
  /** Accessible name when the trigger shows only an icon. */
  label?: string;
};

/**
 * A WhatsApp button that opens a small menu with both numbers (Dubai and Kochi).
 * Uses the native Popover API: Esc and outside clicks close it; scrolling closes it too.
 * Renders a <div>, so don't place it inside a <p>.
 */
export function WhatsAppPicker({ children, className, label }: Props) {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const hide = () => menuRef.current?.hidePopover();

  const onBeforeToggle = (event: ToggleEvent<HTMLDivElement>) => {
    const menu = menuRef.current;
    const trigger = triggerRef.current;
    if (event.newState !== "open" || !menu || !trigger) return;

    const rect = trigger.getBoundingClientRect();
    const below = rect.top < 240;
    const alignRight = rect.left + rect.width / 2 > window.innerWidth / 2;

    menu.style.setProperty("top", below ? `${rect.bottom + GAP}px` : "auto");
    menu.style.setProperty("bottom", below ? "auto" : `${window.innerHeight - rect.top + GAP}px`);
    menu.style.setProperty("left", alignRight ? "auto" : `${Math.max(EDGE, rect.left)}px`);
    menu.style.setProperty("right", alignRight ? `${Math.max(EDGE, window.innerWidth - rect.right)}px` : "auto");
  };

  const onToggle = (event: ToggleEvent<HTMLDivElement>) => {
    if (event.newState === "open") window.addEventListener("scroll", hide, { once: true, passive: true });
    else window.removeEventListener("scroll", hide);
  };

  return (
    <>
      <button ref={triggerRef} type="button" popoverTarget={id} aria-label={label} className={cn("cursor-pointer", className)}>
        {children}
      </button>

      <div
        ref={menuRef}
        id={id}
        popover="auto"
        role="dialog"
        aria-label="Chat on WhatsApp"
        onBeforeToggle={onBeforeToggle}
        onToggle={onToggle}
        className="fixed m-0 w-72 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-white/12 bg-night/95 p-2 text-snow opacity-100 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.85)] backdrop-blur-xl transition-[opacity,translate] duration-200 starting:open:translate-y-1 starting:open:opacity-0"
      >
        <p className="px-3 pt-2 pb-1.5 text-xs text-mist">Chat on WhatsApp</p>
        <ul>
          {offices.map((office) => (
            <li key={office.phone.digits}>
              <a
                href={whatsappHref(office)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={hide}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/6 focus-visible:bg-white/6 focus-visible:outline-none"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#25d366] text-void">
                  <FaWhatsapp className="size-4.5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-snow">{officeLabel(office)}</span>
                  <span className="block text-sm text-mist">{office.phone.display}</span>
                </span>
                <span className="sr-only">(opens WhatsApp in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
