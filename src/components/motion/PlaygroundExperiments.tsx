"use client";

import { domAnimation, LazyMotion } from "motion/react";
import { useState } from "react";

import { useLanguage } from "@/components/LanguageProvider";
import { InteractiveType } from "@/components/motion/InteractiveType";
import { KineticToken } from "@/components/motion/KineticToken";
import { PointerPet } from "@/components/motion/PointerPet";
import { SurpriseSticker } from "@/components/motion/SurpriseSticker";
import { siteCopy } from "@/data/siteCopy";

export function PlaygroundExperiments() {
  const { language } = useLanguage();
  const copy = siteCopy[language].playground;
  const [ambientPaused, setAmbientPaused] = useState(false);

  return (
    <LazyMotion features={domAnimation}>
      <div
        aria-labelledby="playground-canvas-label"
        className="playground-canvas"
        data-motion-paused={ambientPaused}
        role="group"
        translate="no"
      >
        <div className="playground-canvas-topline">
          <span id="playground-canvas-label">{copy.canvas}</span>
          <button
            aria-pressed={ambientPaused}
            className="playground-motion-toggle"
            onClick={() => setAmbientPaused((paused) => !paused)}
            type="button"
          >
            <span aria-hidden="true">{ambientPaused ? "▶" : "Ⅱ"}</span>
            {ambientPaused ? copy.resume : copy.pause}
          </button>
        </div>

        <span aria-hidden="true" className="playground-ambient playground-ambient--orbit" />
        <span aria-hidden="true" className="playground-ambient playground-ambient--dot" />
        <span aria-hidden="true" className="playground-ambient playground-ambient--spark">
          ✳
        </span>
        <span aria-hidden="true" className="playground-ambient-label">
          {copy.ambient}
        </span>

        <KineticToken />
        <PointerPet />
        <InteractiveType />
        <SurpriseSticker />

        <p className="playground-canvas-footnote">
          {copy.footnote}
        </p>
      </div>
    </LazyMotion>
  );
}
