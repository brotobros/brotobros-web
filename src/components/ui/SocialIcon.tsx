import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaThreads,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { socials, type SocialKey } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons: Record<SocialKey, IconType> = {
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  facebook: FaFacebookF,
  youtube: FaYoutube,
  threads: FaThreads,
  whatsapp: FaWhatsapp,
};

export function SocialLinks({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {socials.map(({ key, label, href }) => {
        const Icon = icons[key];
        return (
          <li key={key}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Brotobros on ${label}`}
              className={cn(
                "grid place-items-center rounded-full border border-white/10 bg-white/3 text-snow/80 transition-colors duration-300 hover:border-transparent hover:bg-brand hover:text-snow",
                size === "sm" ? "size-9" : "size-11",
              )}
            >
              <Icon className={size === "sm" ? "size-3.5" : "size-4"} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
