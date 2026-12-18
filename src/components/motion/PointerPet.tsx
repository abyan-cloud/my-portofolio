"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent } from "react";
import { useState } from "react";

import { useLanguage } from "@/components/LanguageProvider";
import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { siteCopy } from "@/data/siteCopy";

const moods = ["curious", "happy", "sleepy"] as const;
export function PointerPet() {
  const { language } = useLanguage();
  const copy = siteCopy[language].playground.pet;
  const moodNames = copy.moods;
  const shouldReduceMotion = useStableReducedMotion();
  const [moodIndex, setMoodIndex] = useState(0);
  const eyeX = useSpring(useMotionValue(0), { damping: 16, stiffness: 220 });
  const eyeY = useSpring(useMotionValue(0), { damping: 16, stiffness: 220 });
  const mood = moods[moodIndex];

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || event.pointerType !== "mouse") {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    eyeX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 7);
    eyeY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 5);
  }

  function resetGaze() {
    eyeX.set(0);
    eyeY.set(0);
  }

  function changeMood() {
    setMoodIndex((index) => (index + 1) % moods.length);
  }

  return (
    <div
      className="playground-pet-zone"
      data-mood={mood}
      onPointerLeave={resetGaze}
      onPointerMove={followPointer}
    >
      <div className="playground-experiment-label">
        <span>02 / LITTLE COMPANION</span>
        <span>LOOK CLOSER</span>
      </div>
      <button
        aria-label={copy.button.replace("{mood}", moodNames[mood])}
        className="playground-pet"
        data-mood={mood}
        onClick={changeMood}
        type="button"
      >
        <span aria-hidden="true" className="playground-pet-face">
          <span className="playground-pet-eye">
            <m.span style={{ x: eyeX, y: eyeY }} />
          </span>
          <span className="playground-pet-eye">
            <m.span style={{ x: eyeX, y: eyeY }} />
          </span>
          <span aria-hidden="true" className="playground-pet-mouth" />
          <span aria-hidden="true" className="playground-pet-blush playground-pet-blush--left" />
          <span aria-hidden="true" className="playground-pet-blush playground-pet-blush--right" />
        </span>
        <span className="playground-pet-caption">{copy.caption}</span>
      </button>
      <p className="playground-experiment-hint">{copy.hint}</p>
      <span className="sr-only" role="status">
        {copy.button.replace("{mood}", moodNames[mood])}
      </span>
    </div>
  );
}
