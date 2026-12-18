"use client";

import { AnimatePresence, m } from "motion/react";
import { useState } from "react";

import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";

import { interactionSpring } from "@/lib/motion";

type AboutRevealProps = {
  closeLabel: string;
  note: string;
  openLabel: string;
};

/** Reveals a content placeholder through a deliberate click/tap interaction. */
export function AboutReveal({ closeLabel, note, openLabel }: AboutRevealProps) {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useStableReducedMotion();

  return (
    <div className="about-reveal" translate="no">
      <m.button
        aria-expanded={isOpen}
        className="about-reveal-button"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
      >
        <span>{isOpen ? closeLabel : openLabel}</span>
        <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
      </m.button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <m.p
            animate={{ height: "auto", opacity: 1, y: 0 }}
            className="about-reveal-copy"
            exit={{ height: 0, opacity: 0, y: -8 }}
            initial={{ height: 0, opacity: 0, y: -8 }}
            transition={shouldReduceMotion ? { duration: 0 } : interactionSpring}
          >
            {note}
          </m.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
