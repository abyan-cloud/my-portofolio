"use client";

import { m } from "motion/react";
import type { KeyboardEvent, PointerEvent, RefObject } from "react";
import { useRef, useState } from "react";

import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { useLanguage } from "@/components/LanguageProvider";
import { siteCopy } from "@/data/siteCopy";
import { ViewportEntrance } from "@/components/motion/ViewportEntrance";
import type { Skill } from "@/types/portfolio";

type SkillObjectProps = {
  skill: Skill;
  index: number;
  isSelected: boolean;
  detailId: string;
  dragConstraints: RefObject<HTMLDivElement | null>;
  onSelect: (skill: Skill) => void;
  onHover: (skill: Skill | null) => void;
};

type PointerDrag = {
  pointerId: number;
  startX: number;
  startY: number;
  startPosition: { x: number; y: number };
  buttonBounds: DOMRect;
  fieldBounds: DOMRect;
  didDrag: boolean;
};

const keyStep = 18;
const keyLimit = 72;
const dragThreshold = 6;

/** A selectable constellation node with drag and keyboard repositioning. */
export function SkillObject({
  skill,
  index,
  isSelected,
  detailId,
  dragConstraints,
  onSelect,
  onHover,
}: SkillObjectProps) {
  const { language } = useLanguage();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ariaLabel = siteCopy[language].skills.objectLabel
    .replace("{name}", skill.name)
    .replace("{x}", String(position.x))
    .replace("{y}", String(position.y));
  const shouldReduceMotion = useStableReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<PointerDrag | null>(null);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const movements: Record<string, [number, number]> = {
      ArrowDown: [0, keyStep],
      ArrowLeft: [-keyStep, 0],
      ArrowRight: [keyStep, 0],
      ArrowUp: [0, -keyStep],
    };
    const movement = movements[event.key];

    if (!movement) {
      return;
    }

    event.preventDefault();
    setPosition((current) => ({
      x: Math.max(-keyLimit, Math.min(keyLimit, current.x + movement[0])),
      y: Math.max(-keyLimit, Math.min(keyLimit, current.y + movement[1])),
    }));
    onSelect(skill);
  }

  function handlePointerEnter(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse") {
      onHover(skill);
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    const field = dragConstraints.current;
    if (!field) {
      return;
    }

    dragStart.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startPosition: position,
      buttonBounds: event.currentTarget.getBoundingClientRect(),
      fieldBounds: field.getBoundingClientRect(),
      didDrag: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    onSelect(skill);
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const start = dragStart.current;
    if (!start || start.pointerId !== event.pointerId) {
      return;
    }

    const pointerDeltaX = event.clientX - start.startX;
    const pointerDeltaY = event.clientY - start.startY;
    if (!start.didDrag && Math.hypot(pointerDeltaX, pointerDeltaY) < dragThreshold) {
      return;
    }

    if (!start.didDrag) {
      start.didDrag = true;
      setIsDragging(true);
    }

    const deltaX = Math.max(
      start.fieldBounds.left - start.buttonBounds.left,
      Math.min(start.fieldBounds.right - start.buttonBounds.right, event.clientX - start.startX),
    );
    const deltaY = Math.max(
      start.fieldBounds.top - start.buttonBounds.top,
      Math.min(start.fieldBounds.bottom - start.buttonBounds.bottom, event.clientY - start.startY),
    );

    setPosition({
      x: Math.round(start.startPosition.x + deltaX),
      y: Math.round(start.startPosition.y + deltaY),
    });
  }

  function handlePointerEnd(event: PointerEvent<HTMLButtonElement>) {
    const start = dragStart.current;
    if (start?.pointerId !== event.pointerId) {
      return;
    }

    dragStart.current = null;
    setIsDragging(false);
    if (!start.didDrag) {
      onSelect(skill);
    }
  }

  function handlePointerCancel(event: PointerEvent<HTMLButtonElement>) {
    if (dragStart.current?.pointerId !== event.pointerId) {
      return;
    }

    dragStart.current = null;
    setIsDragging(false);
  }

  return (
    <ViewportEntrance className="skill-object-entrance" delay={index * 70}>
      <div className={`skill-float skill-float-${(index % 3) + 1}`}>
        <m.button
          aria-label={ariaLabel}
          aria-controls={detailId}
          aria-describedby="skill-play-instructions"
          aria-pressed={isSelected}
          animate={{ rotate: isDragging ? -2 : 0, scale: isDragging ? 1.035 : 1 }}
          className={`skill-object${isSelected ? " skill-object-selected" : ""}`}
          onClick={() => onSelect(skill)}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={() => onHover(null)}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerCancel}
          onFocus={() => onSelect(skill)}
          style={{
            translate: `${position.x}px ${position.y}px`,
            transition: isDragging ? "none" : undefined,
          }}
          type="button"
          transition={shouldReduceMotion ? { duration: 0 } : { damping: 17, stiffness: 230, type: "spring" }}
          whileHover={shouldReduceMotion ? undefined : { rotate: -2, scale: 1.045, y: -3 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94, rotate: -4 }}
        >
          <span aria-hidden="true" className="skill-object-mark">
            {skill.mark}
          </span>
          <span className="skill-object-name">{skill.name}</span>
          <span aria-hidden="true" className="skill-object-spark">
            ✳
          </span>
        </m.button>
      </div>
    </ViewportEntrance>
  );
}
