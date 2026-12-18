"use client";

import { animate, m, useMotionValue } from "motion/react";
import type { KeyboardEvent, PointerEvent } from "react";
import { useRef, useState } from "react";

import { useLanguage } from "@/components/LanguageProvider";
import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { interactionSpring } from "@/lib/motion";
import { siteCopy } from "@/data/siteCopy";

const keyboardStep = 34;
type KineticStatus =
  | "ready"
  | "keyboard"
  | "dragging"
  | "cancelled"
  | "noMomentum"
  | "momentum"
  | "reset";

type DragSample = {
  pointerId: number;
  startX: number;
  startPosition: number;
  startTime: number;
  lastX: number;
  lastTime: number;
  velocity: number;
};

export function KineticToken() {
  const { language } = useLanguage();
  const copy = siteCopy[language].playground.physics;
  const trackRef = useRef<HTMLDivElement>(null);
  const tokenRef = useRef<HTMLButtonElement>(null);
  const dragSample = useRef<DragSample | null>(null);
  const x = useMotionValue(0);
  const shouldReduceMotion = useStableReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<KineticStatus>("ready");
  const statusMessages = {
    ready: copy.ready,
    keyboard: copy.keyboard,
    dragging: copy.dragging,
    cancelled: copy.cancelled,
    noMomentum: copy.noMomentum,
    momentum: copy.momentum,
    reset: copy.resetStatus,
  };

  function getMovementLimit() {
    const trackWidth = trackRef.current?.clientWidth ?? 320;
    const tokenWidth = tokenRef.current?.offsetWidth ?? 112;
    return Math.max(0, (trackWidth - tokenWidth) / 2);
  }

  function clampPosition(position: number) {
    const limit = getMovementLimit();
    return Math.max(-limit, Math.min(limit, position));
  }

  function nudgeWithKeyboard(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextPosition = clampPosition(x.get() + direction * keyboardStep);

    animate(x, nextPosition, shouldReduceMotion ? { duration: 0 } : interactionSpring);
    setStatus("keyboard");
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    const now = performance.now();
    dragSample.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: x.get(),
      startTime: now,
      lastX: event.clientX,
      lastTime: now,
      velocity: 0,
    };
    setIsDragging(true);
    setStatus("dragging");
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const sample = dragSample.current;
    if (!sample || sample.pointerId !== event.pointerId) {
      return;
    }

    const now = performance.now();
    const elapsed = Math.max(1, now - sample.lastTime);
    sample.velocity = ((event.clientX - sample.lastX) / elapsed) * 1000;
    sample.lastX = event.clientX;
    sample.lastTime = now;
    x.set(clampPosition(sample.startPosition + event.clientX - sample.startX));
  }

  function finishPointerDrag(event: PointerEvent<HTMLButtonElement>, cancelled = false) {
    const sample = dragSample.current;
    if (!sample || sample.pointerId !== event.pointerId) {
      return;
    }

    dragSample.current = null;
    setIsDragging(false);

    if (cancelled || shouldReduceMotion) {
      setStatus("cancelled");
      return;
    }

    const now = performance.now();
    const idleTime = now - sample.lastTime;
    const averageVelocity =
      ((sample.lastX - sample.startX) / Math.max(1, now - sample.startTime)) * 1000;
    const recentVelocity = sample.velocity * Math.max(0, 1 - idleTime / 180);
    const releaseVelocity = Math.abs(recentVelocity) > 80 ? recentVelocity : averageVelocity;
    const impulse = Math.max(-1500, Math.min(1500, releaseVelocity));
    const velocityCoast = impulse * 0.22;
    const dragCoast = (x.get() - sample.startPosition) * 0.35;
    const coast = Math.abs(velocityCoast) > Math.abs(dragCoast) ? velocityCoast : dragCoast;
    const target = clampPosition(x.get() + coast);

    animate(x, target, { damping: 20, mass: 0.82, stiffness: 170, type: "spring" });
    setStatus(impulse === 0 ? "noMomentum" : "momentum");
  }

  function resetPosition() {
    animate(x, 0, shouldReduceMotion ? { duration: 0 } : interactionSpring);
    setStatus("reset");
  }

  return (
    <div className="playground-physics">
      <div className="playground-experiment-label">
        <span>{copy.label}</span>
        <span>{copy.instruction}</span>
      </div>
      <div className="playground-physics-track" ref={trackRef}>
        <span aria-hidden="true" className="playground-track-line" />
        <m.button
          aria-describedby="playground-physics-help playground-physics-status"
          aria-label={language === "en" ? "Momentum token. Drag left or right, or use the arrow keys." : "Token momentum. Seret ke kiri atau kanan, atau gunakan tombol panah."}
          animate={{
            rotate: isDragging && !shouldReduceMotion ? -7 : 0,
            scale: isDragging && !shouldReduceMotion ? 1.08 : 1,
          }}
          className="playground-kinetic-token"
          onKeyDown={nudgeWithKeyboard}
          onPointerCancel={(event) => finishPointerDrag(event, true)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          ref={tokenRef}
          style={{ x }}
          type="button"
          whileHover={shouldReduceMotion ? undefined : { rotate: 3, y: -3 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
        >
          <span aria-hidden="true">↗</span>
          <span>{copy.button}</span>
        </m.button>
      </div>
      <div className="playground-physics-footer">
        <p id="playground-physics-help">{copy.help}</p>
        <button className="playground-reset" onClick={resetPosition} type="button">
          {copy.reset}
        </button>
      </div>
      <span className="sr-only" id="playground-physics-status" role="status">
        {statusMessages[status]}
      </span>
    </div>
  );
}
