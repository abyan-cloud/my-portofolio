"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { usePointerModality } from "@/hooks/usePointerModality";

type MagneticAnchorProps = {
  children: ReactNode;
  className?: string;
  href: string;
};

/** Accessible anchor that subtly follows a nearby mouse, never a required interaction. */
export function MagneticAnchor({ children, ...props }: MagneticAnchorProps) {
  const { hasFinePointer } = usePointerModality();
  const shouldReduceMotion = useStableReducedMotion();
  const x = useSpring(useMotionValue(0), { damping: 15, stiffness: 210 });
  const y = useSpring(useMotionValue(0), { damping: 15, stiffness: 210 });

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (!hasFinePointer || shouldReduceMotion || event.pointerType !== "mouse") {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (bounds.left + bounds.width / 2)) * 0.18);
    y.set((event.clientY - (bounds.top + bounds.height / 2)) * 0.18);
  }

  function handlePointerLeave(event: PointerEvent<HTMLAnchorElement>) {
    void event;
    x.set(0);
    y.set(0);
  }

  return (
    <m.a
      {...props}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      style={{ x, y }}
    >
      {children}
    </m.a>
  );
}
