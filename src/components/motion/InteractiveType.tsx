"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent } from "react";
import { useState } from "react";

import { useLanguage } from "@/components/LanguageProvider";
import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { siteCopy } from "@/data/siteCopy";

const arrangements = [
  [
    { x: 0, y: 0, rotate: 0, scale: 1 },
    { x: 0, y: 0, rotate: 0, scale: 1 },
    { x: 0, y: 0, rotate: 0, scale: 1 },
    { x: 0, y: 0, rotate: 0, scale: 1 },
  ],
  [
    { x: 8, y: 4, rotate: -3, scale: 0.96 },
    { x: -18, y: -7, rotate: 2, scale: 1.05 },
    { x: 12, y: 2, rotate: -2, scale: 1.02 },
    { x: -8, y: -4, rotate: 3, scale: 0.96 },
  ],
  [
    { x: -5, y: -6, rotate: 2, scale: 1.03 },
    { x: 14, y: 5, rotate: -3, scale: 0.95 },
    { x: -15, y: -2, rotate: 3, scale: 0.98 },
    { x: 10, y: 4, rotate: -2, scale: 1.05 },
  ],
] as const;

export function InteractiveType() {
  const { language } = useLanguage();
  const copy = siteCopy[language].playground.type;
  const shouldReduceMotion = useStableReducedMotion();
  const [arrangementIndex, setArrangementIndex] = useState(0);
  const rotateX = useSpring(useMotionValue(0), { damping: 20, stiffness: 180 });
  const rotateY = useSpring(useMotionValue(0), { damping: 20, stiffness: 180 });
  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { damping: 19, stiffness: 230, type: "spring" as const };

  function tiltWithPointer(event: PointerEvent<HTMLButtonElement>) {
    if (shouldReduceMotion || event.pointerType !== "mouse") {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    rotateX.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -6);
    rotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 8);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  function rearrangeWords() {
    setArrangementIndex((index) => (index + 1) % arrangements.length);
  }

  return (
    <div className="playground-type-zone">
      <div className="playground-experiment-label">
        <span>{copy.label}</span>
        <span>{copy.instruction}</span>
      </div>
      <m.button
        aria-describedby="playground-type-status"
        aria-label={copy.ariaLabel}
        className="playground-type-button"
        onClick={rearrangeWords}
        onPointerLeave={resetTilt}
        onPointerMove={tiltWithPointer}
        style={{ rotateX, rotateY, transformPerspective: 750 }}
        type="button"
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      >
        <span aria-hidden="true" className="playground-type-words">
          {["PLAY", "BUILD", "WONDER", "AGAIN"].map((word, index) => (
            <m.span
              animate={arrangements[arrangementIndex][index]}
              className={`playground-type-word playground-type-word--${index + 1}`}
              key={word}
              transition={transition}
            >
              {word}
            </m.span>
          ))}
        </span>
        <span aria-hidden="true" className="playground-type-arrow">
          ↗
        </span>
      </m.button>
      <p className="playground-experiment-hint" id="playground-type-status" role="status">
        {copy.status.replace("{current}", String(arrangementIndex + 1)).replace("{total}", String(arrangements.length))}
      </p>
    </div>
  );
}
