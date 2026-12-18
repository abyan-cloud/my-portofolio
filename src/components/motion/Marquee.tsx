"use client";

import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";

type MarqueeProps = {
  words: readonly string[];
};

/** A duplicated text strip that can pause for focus and reduced-motion users. */
export function Marquee({ words }: MarqueeProps) {
  const shouldReduceMotion = useStableReducedMotion();
  const content = [...words, ...words].map((word, index) => (
    <span key={`${word}-${index}`}>{word}</span>
  ));

  return (
    <div aria-label={words.join(" · ")} className="marquee" role="group" tabIndex={0}>
      <div
        aria-hidden="true"
        className={shouldReduceMotion ? "marquee-track marquee-track-static" : "marquee-track"}
      >
        {content}
      </div>
    </div>
  );
}
