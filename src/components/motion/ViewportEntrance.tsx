"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";

type ViewportEntranceProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Adds an entrance only after intersection while keeping server content visible. */
export function ViewportEntrance({
  children,
  className,
  delay = 0,
}: ViewportEntranceProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const shouldReduceMotion = useStableReducedMotion();

  useEffect(() => {
    const element = elementRef.current;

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
      { threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  return (
    <div
      className={`viewport-entrance${hasEntered ? " viewport-entrance-entered" : ""}${className ? ` ${className}` : ""}`}
      ref={elementRef}
      style={{ animationDelay: `${delay}ms` } satisfies CSSProperties}
    >
      {children}
    </div>
  );
}
