"use client";

import { Marquee } from "@/components/motion/Marquee";
import { useLanguage } from "@/components/LanguageProvider";
import { siteCopy } from "@/data/siteCopy";

export function HeroToAboutTransition() {
  const { language } = useLanguage();
  const copy = siteCopy[language].transition;

  return (
    <section aria-label={copy.ariaLabel} className="hero-transition">
      <Marquee words={copy.marquee} />
      <div className="transition-sentence" aria-hidden="true">
        {copy.sentence.map((word) => <span key={word}>{word}</span>)}
      </div>
    </section>
  );
}
