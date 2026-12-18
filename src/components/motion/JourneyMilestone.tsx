"use client";

import { m } from "motion/react";

import { ViewportEntrance } from "@/components/motion/ViewportEntrance";
import { useLanguage } from "@/components/LanguageProvider";
import { siteCopy } from "@/data/siteCopy";
import type { Experience } from "@/types/portfolio";

type JourneyMilestoneProps = {
  milestone: Experience;
  index: number;
  isActive: boolean;
  reduceMotion: boolean;
  buttonRef: (node: HTMLButtonElement | null) => void;
  onSelect: () => void;
};

const milestoneMarks: Record<Experience["category"], string> = {
  education: "01",
  internship: "✳",
  development: "↗",
};

export function JourneyMilestone({
  milestone,
  index,
  isActive,
  reduceMotion,
  buttonRef,
  onSelect,
}: JourneyMilestoneProps) {
  const { language } = useLanguage();
  const copy = siteCopy[language].experience;
  const statusPeriod = [milestone.status, milestone.period].filter(Boolean).join(" · ");

  return (
    <li className={`journey-stop journey-stop--${milestone.visualReference}`}>
      <ViewportEntrance className="journey-milestone-entrance" delay={index * 110}>
        <m.button
          aria-controls="journey-detail"
          aria-expanded={isActive}
          aria-label={`${isActive ? copy.closeNote : copy.openNote} ${index + 1}: ${milestone.title}`}
          className={`journey-milestone${isActive ? " journey-milestone--active" : ""}`}
          id={`journey-milestone-${milestone.id}`}
          onClick={onSelect}
          ref={buttonRef}
          type="button"
          whileHover={reduceMotion ? undefined : { y: -5, scale: 1.018 }}
          whileTap={reduceMotion ? undefined : { scale: 0.975 }}
        >
          <span aria-hidden="true" className="journey-milestone-mark">
            {milestoneMarks[milestone.category]}
          </span>
          <span className="journey-milestone-topline">
            <span>MILESTONE / 0{index + 1}</span>
            <span>{copy.categories[milestone.category]}</span>
          </span>
          <span className="journey-milestone-title">{milestone.title}</span>
          <span className="journey-milestone-organization">{milestone.organization}</span>
          <span className="journey-milestone-period">{statusPeriod}</span>
          <span aria-hidden="true" className="journey-milestone-action">
            {isActive ? copy.closeNote : copy.openNote} <span>↗</span>
          </span>
        </m.button>
      </ViewportEntrance>
    </li>
  );
}
