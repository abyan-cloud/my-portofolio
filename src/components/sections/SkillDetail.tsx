"use client";

import type { Skill } from "@/types/portfolio";
import { useLanguage } from "@/components/LanguageProvider";
import { siteCopy } from "@/data/siteCopy";

type SkillDetailProps = {
  skill: Skill;
};

export function SkillDetail({ skill }: SkillDetailProps) {
  const { language } = useLanguage();
  const copy = siteCopy[language].skills.detail;

  return (
    <article className="skill-detail" id="skill-detail">
      <div className="skill-detail-topline">
        <span>{copy.contextLabel}</span>
        <span aria-hidden="true" className="skill-detail-star">
          ✳
        </span>
      </div>
      <p className="skill-detail-category">{skill.category}</p>
      <h3>{skill.name}</h3>
      <p className="skill-detail-description">{skill.description}</p>
      <dl className="skill-detail-meta">
        <div>
          <dt>{copy.context}</dt>
          <dd>{skill.usageContext}</dd>
        </div>
        <div>
          <dt>{copy.project}</dt>
          <dd>{skill.relatedWork}</dd>
        </div>
      </dl>
      <p className="skill-detail-note">{copy.note}</p>
    </article>
  );
}
