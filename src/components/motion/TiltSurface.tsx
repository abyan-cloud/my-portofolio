"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";

type TiltSurfaceProps = {
  children: ReactNode;
  className?: string;
};

/** Pointer tilt is a progressive enhancement; touch retains the static composition. */
export function TiltSurface({ children, className }: TiltSurfaceProps) {
  const shouldReduceMotion = useStableReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { damping: 18, stiffness: 180 });
  const rotateY = useSpring(useMotionValue(0), { damping: 18, stiffness: 180 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || event.pointerType !== "mouse") {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    rotateX.set(vertical * -7);
    rotateY.set(horizontal * 7);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <m.div
      className={className}
      onPointerLeave={resetTilt}
      onPointerMove={handlePointerMove}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
    >
      {children}
    </m.div>
  );
}
