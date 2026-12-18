"use client";

import { SkillConstellation } from "@/components/motion/SkillConstellation";
import { ViewportEntrance } from "@/components/motion/ViewportEntrance";
import { useLanguage } from "@/components/LanguageProvider";
import { getLocalizedSkills } from "@/data/localizedPortfolio";
import { skills } from "@/data/skills";
import { siteCopy } from "@/data/siteCopy";

export function SkillsSection() {
  const { language } = useLanguage();
  const copy = siteCopy[language].skills;
  const localizedSkills = getLocalizedSkills(skills, language);

  return (
    <section aria-labelledby="skills-title" className="skills-section" id="skills">
      <div className="skills-heading">
        <div className="skills-index" aria-hidden="true">
          <span>03</span>
          <span>{copy.indexLabel}</span>
        </div>
        <ViewportEntrance className="skills-heading-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="skills-title">
            {copy.title[0]}
            <br />
            <em>{copy.title[1]}</em>
          </h2>
        </ViewportEntrance>
        <ViewportEntrance className="skills-introduction" delay={100}>
          <p>{copy.introduction}</p>
          <span className="skills-proof-note">{copy.proof}</span>
        </ViewportEntrance>
      </div>
      <ViewportEntrance className="skills-playground" delay={120}>
        <SkillConstellation skills={localizedSkills} />
      </ViewportEntrance>
      <div aria-hidden="true" className="skills-footer-mark">
        {copy.footerMark.map((word) => <span key={word}>{word}</span>)}
      </div>
    </section>
  );
}
