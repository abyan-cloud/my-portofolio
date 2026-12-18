"use client";

import { useEffect, useRef, useState } from "react";

import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";

const paths = {
  desktop: {
    viewBox: "0 0 1000 460",
    d: "M 145 260 C 260 260 270 105 385 105 S 525 340 645 340 S 775 165 875 165",
  },
  tablet: {
    viewBox: "0 0 1000 700",
    d: "M 245 170 C 380 170 590 170 755 170 S 840 520 755 520 S 390 520 245 520",
  },
  phone: {
    viewBox: "0 0 100 900",
    d: "M 15 10 C 74 105 20 170 15 220 S 70 345 15 435 S 72 565 15 655 S 58 790 15 890",
  },
} as const;

export function JourneyPath() {
  const shouldReduceMotion = useStableReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);
  const pathRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = pathRef.current;

    if (!element || shouldReduceMotion || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className={`journey-paths${hasEntered ? " journey-paths--drawn" : ""}`}
      ref={pathRef}
    >
      {Object.entries(paths).map(([layout, path]) => (
        <svg
          className={`journey-path journey-path--${layout}`}
          key={layout}
          preserveAspectRatio="none"
          viewBox={path.viewBox}
        >
          <path className="journey-path-base" d={path.d} />
          <path
            className="journey-path-draw"
            d={path.d}
            fill="none"
            pathLength="1"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path className="journey-path-dashes" d={path.d} />
        </svg>
      ))}
    </div>
  );
}
