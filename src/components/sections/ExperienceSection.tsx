"use client";

import { ExperienceJourney } from "@/components/motion/ExperienceJourney";
import { ViewportEntrance } from "@/components/motion/ViewportEntrance";
import { useLanguage } from "@/components/LanguageProvider";
import { getLocalizedExperience } from "@/data/localizedPortfolio";
import { experience } from "@/data/experience";
import { siteCopy } from "@/data/siteCopy";

export function ExperienceSection() {
  const { language } = useLanguage();
  const copy = siteCopy[language].experience;

  return (
    <section aria-labelledby="experience-title" className="experience-section" id="experience">
      <div className="experience-heading">
        <div aria-hidden="true" className="experience-index">
          <span>05</span>
          <span>{copy.indexLabel}</span>
        </div>

        <ViewportEntrance className="experience-heading-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="experience-title">
            {copy.title[0]}
            <br />
            <em>{copy.title[1]}</em>
          </h2>
        </ViewportEntrance>

        <ViewportEntrance className="experience-heading-note" delay={100}>
          <p>
            {copy.introduction}
          </p>
          <span>{copy.proof}</span>
        </ViewportEntrance>
      </div>

      <ExperienceJourney milestones={getLocalizedExperience(experience, language)} />

      <div className="experience-endnote">
        <span aria-hidden="true">✳</span>
        <p>{copy.endnote}</p>
        <span>{copy.reflection}</span>
      </div>
    </section>
  );
}
