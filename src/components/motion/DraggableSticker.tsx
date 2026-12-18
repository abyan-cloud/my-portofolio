"use client";

import { m } from "motion/react";
import type { KeyboardEvent } from "react";
import { useState } from "react";

import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { interactionSpring } from "@/lib/motion";

type DraggableStickerProps = {
  ariaLabel: string;
  keyboardStatus: string;
  label: string;
  readyStatus: string;
  restStatus: string;
};

type Offset = {
  x: number;
  y: number;
};

const movementByKey: Record<string, Offset> = {
  ArrowDown: { x: 0, y: 12 },
  ArrowLeft: { x: -12, y: 0 },
  ArrowRight: { x: 12, y: 0 },
  ArrowUp: { x: 0, y: -12 },
};

/** A touch-safe draggable object with an equivalent arrow-key nudge interaction. */
export function DraggableSticker({
  ariaLabel,
  keyboardStatus,
  label,
  readyStatus,
  restStatus,
}: DraggableStickerProps) {
  const shouldReduceMotion = useStableReducedMotion();
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const [status, setStatus] = useState<"ready" | "keyboard" | "rest">("ready");
  const statusText = {
    ready: readyStatus,
    keyboard: keyboardStatus,
    rest: restStatus,
  }[status];

  function handleKeyDown(event: KeyboardEvent<HTMLAnchorElement>) {
    const movement = movementByKey[event.key];

    if (!movement) {
      return;
    }

    event.preventDefault();
    setOffset((current) => ({
      x: Math.max(-36, Math.min(36, current.x + movement.x)),
      y: Math.max(-36, Math.min(36, current.y + movement.y)),
    }));
    setStatus("keyboard");
  }

  return (
    <m.div
      animate={offset}
      className="draggable-sticker-wrap"
      transition={shouldReduceMotion ? { duration: 0 } : interactionSpring}
    >
      <m.a
        aria-describedby="drag-status"
        aria-label={ariaLabel}
        className="draggable-sticker"
        drag
        dragElastic={0.16}
        dragMomentum={false}
        dragSnapToOrigin
        href="#about"
        onDragEnd={() => setStatus("rest")}
        onKeyDown={handleKeyDown}
        transition={shouldReduceMotion ? { duration: 0 } : interactionSpring}
        whileDrag={{ cursor: "grabbing", rotate: -9, scale: 1.05 }}
      >
        <span>{label}</span>
        <span aria-hidden="true">↗</span>
      </m.a>
      <span className="sr-only" id="drag-status" role="status">
        {statusText}
      </span>
    </m.div>
  );
}
