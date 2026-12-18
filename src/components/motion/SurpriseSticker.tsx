"use client";

import { AnimatePresence, m } from "motion/react";
import { useState } from "react";

import { useLanguage } from "@/components/LanguageProvider";
import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { siteCopy } from "@/data/siteCopy";

const tapsToUnlock = 3;

export function SurpriseSticker() {
  const { language } = useLanguage();
  const copy = siteCopy[language].playground.surprise;
  const [taps, setTaps] = useState(0);
  const shouldReduceMotion = useStableReducedMotion();
  const isUnlocked = taps >= tapsToUnlock;
  const prompt = isUnlocked
    ? copy.found
    : taps === 0
      ? copy.tapThree
      : taps === tapsToUnlock - 1
        ? copy.oneMore
        : copy.hint;

  return (
    <div className={`playground-surprise${isUnlocked ? " playground-surprise--unlocked" : ""}`}>
      <div className="playground-experiment-label">
        <span>{copy.label}</span>
        <span>{copy.instruction}</span>
      </div>
      <m.button
        aria-describedby="playground-surprise-status"
        aria-label={prompt}
        className="playground-surprise-sticker"
        onClick={() => setTaps((count) => Math.min(count + 1, tapsToUnlock))}
        type="button"
        whileTap={shouldReduceMotion ? undefined : { rotate: -14, scale: 0.86 }}
      >
        <span aria-hidden="true">{isUnlocked ? "✺" : "✳"}</span>
      </m.button>
      <p className="playground-experiment-hint" id="playground-surprise-status" role="status">
        {prompt}
      </p>
      <AnimatePresence>
        {isUnlocked && (
          <m.p
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="playground-secret-note"
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
            key="secret-note"
            transition={shouldReduceMotion ? { duration: 0 } : { damping: 18, stiffness: 220, type: "spring" }}
          >
            {copy.revealed}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}
