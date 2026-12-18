"use client";

import { domAnimation, LazyMotion, m } from "motion/react";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import { JourneyMilestone } from "@/components/motion/JourneyMilestone";
import { JourneyPath } from "@/components/motion/JourneyPath";
import { MilestoneDetail } from "@/components/motion/MilestoneDetail";
import { useLanguage } from "@/components/LanguageProvider";
import { siteCopy } from "@/data/siteCopy";
import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import type { Experience } from "@/types/portfolio";

type ExperienceJourneyProps = {
  milestones: readonly Experience[];
};

export function ExperienceJourney({ milestones }: ExperienceJourneyProps) {
  const { language } = useLanguage();
  const copy = siteCopy[language].experience;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const milestoneButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useStableReducedMotion();
  const activeMilestone = activeIndex === null ? null : milestones[activeIndex];
  const progress = activeIndex === null ? 0 : ((activeIndex + 1) / milestones.length) * 100;

  function moveToNext() {
    setActiveIndex((current) => {
      if (current === null) {
        return 0;
      }

      return current === milestones.length - 1 ? 0 : current + 1;
    });
  }

  function moveToPrevious() {
    setActiveIndex((current) => (current === null || current === 0 ? current : current - 1));
  }

  function closeDetail() {
    const indexToRestore = activeIndex;
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      if (indexToRestore !== null) {
        milestoneButtons.current[indexToRestore]?.focus();
      }
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && activeIndex !== null) {
      closeDetail();
    }
  }

  return (
    <LazyMotion features={domAnimation}>
      <div className="experience-journey" onKeyDown={handleKeyDown} translate="no">
        <div aria-label={copy.map} className="journey-map" role="group">
          <JourneyPath />
          <ol aria-label={copy.milestones} className="journey-stops">
            {milestones.map((milestone, index) => (
              <JourneyMilestone
                index={index}
                isActive={activeIndex === index}
                key={milestone.id}
                milestone={milestone}
                buttonRef={(node) => {
                  milestoneButtons.current[index] = node;
                }}
                onSelect={() => setActiveIndex((current) => (current === index ? null : index))}
                reduceMotion={shouldReduceMotion}
              />
            ))}
          </ol>
          <span aria-hidden="true" className="journey-map-stamp">
            {copy.stamp[0]}
            <br />
            {copy.stamp[1]}
          </span>
          <span aria-hidden="true" className="journey-map-orbit" />
        </div>

        <div className="journey-navigation">
          <button
            aria-label={copy.previous}
            className="journey-navigation-button"
            disabled={activeIndex === null || activeIndex === 0}
            onClick={moveToPrevious}
            type="button"
          >
            <span aria-hidden="true">←</span>
            <span>{copy.previous}</span>
          </button>

          <div className="journey-progress">
            <div className="journey-progress-meta">
              <span>{copy.progress}</span>
              <span>
                {activeIndex === null ? "00" : `0${activeIndex + 1}`} / 0{milestones.length}
              </span>
            </div>
            <div
              aria-label={copy.progressLabel}
              aria-valuemax={milestones.length}
              aria-valuemin={0}
              aria-valuenow={activeIndex === null ? 0 : activeIndex + 1}
              className="journey-progress-track"
              role="progressbar"
            >
              <m.span animate={{ width: `${progress}%` }} className="journey-progress-fill" />
            </div>
          </div>

          <button
            aria-label={
              activeIndex === milestones.length - 1
                ? copy.repeat
                : activeIndex === null
                  ? copy.start
                  : copy.next
            }
            className="journey-navigation-button journey-navigation-button--next"
            onClick={moveToNext}
            type="button"
          >
            <span>{activeIndex === milestones.length - 1 ? copy.repeat : activeIndex === null ? copy.start : copy.next}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div
          aria-label={copy.detail}
          className="journey-detail-slot"
          id="journey-detail"
          role="region"
          aria-labelledby={
            activeMilestone ? `journey-detail-title-${activeMilestone.id}` : undefined
          }
        >
          <m.div
            animate={{ opacity: 1, y: 0 }}
            className="journey-detail-motion"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            key={activeMilestone?.id ?? "journey-empty"}
            transition={{ damping: 26, stiffness: 230, type: "spring" }}
          >
            {activeMilestone ? (
              <MilestoneDetail
                index={activeIndex ?? 0}
                milestone={activeMilestone}
                onClose={closeDetail}
                total={milestones.length}
              />
            ) : (
              <p className="journey-empty-state">{copy.empty}</p>
            )}
          </m.div>
        </div>

        <p aria-live="polite" className="sr-only">
          {activeMilestone
            ? `${copy.noteLabel} ${activeIndex! + 1} / ${milestones.length}: ${activeMilestone.title}`
            : copy.closed}
        </p>
      </div>
    </LazyMotion>
  );
}
