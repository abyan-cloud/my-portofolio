"use client";

import { useMemo, useRef, useState } from "react";

import { SkillDetail } from "@/components/sections/SkillDetail";
import { SkillObject } from "@/components/motion/SkillObject";
import { useLanguage } from "@/components/LanguageProvider";
import { siteCopy } from "@/data/siteCopy";
import type { Skill } from "@/types/portfolio";

type SkillConstellationProps = {
  skills: readonly Skill[];
};

export function SkillConstellation({ skills }: SkillConstellationProps) {
  const { language } = useLanguage();
  const copy = siteCopy[language].skills;
  const [selectedId, setSelectedId] = useState(skills[0]?.name ?? "");
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const selectedSkill = useMemo(
    () => skills.find((skill) => skill.name === selectedId) ?? skills[0],
    [selectedId, skills],
  );
  const activeSkill = hoveredSkill ?? selectedSkill;

  if (!activeSkill) {
    return null;
  }

  return (
    <div className="skills-experience" translate="no">
      <div className="skill-field" ref={fieldRef}>
        <div aria-hidden="true" className="skill-field-orbit skill-field-orbit-one" />
        <div aria-hidden="true" className="skill-field-orbit skill-field-orbit-two" />
        <div aria-hidden="true" className="skill-field-center">
          <span>{copy.inUse}</span>
          <strong>{copy.center}</strong>
        </div>
        <p className="skill-field-label">{copy.dragLabel}</p>
        {skills.map((skill, index) => (
          <SkillObject
            detailId="skill-detail"
            dragConstraints={fieldRef}
            index={index}
            isSelected={selectedId === skill.name}
            key={skill.name}
            onHover={setHoveredSkill}
            onSelect={(nextSkill) => setSelectedId(nextSkill.name)}
            skill={skill}
          />
        ))}
        <span className="sr-only" id="skill-play-instructions">
          {copy.selectHelp}
        </span>
      </div>

      <div className="skill-detail-wrap">
        <SkillDetail skill={activeSkill} />
        <p aria-live="polite" className="skill-selection-status" role="status">
          {copy.selected} {selectedSkill?.name}
        </p>
      </div>
    </div>
  );
}
