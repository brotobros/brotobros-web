"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { WhatsAppPicker } from "@/components/ui/WhatsAppPicker";

export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > window.innerHeight * 0.6);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 380, damping: 24 }}
          className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
        >
          <WhatsAppPicker
            label="Chat with Brotobros on WhatsApp"
            className="grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_16px_40px_-12px_rgb(37_211_102/0.7)]"
          >
            <FaWhatsapp className="size-7" aria-hidden="true" />
          </WhatsAppPicker>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
