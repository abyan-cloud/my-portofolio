"use client";

import { PlaygroundExperiments } from "@/components/motion/PlaygroundExperiments";
import { ViewportEntrance } from "@/components/motion/ViewportEntrance";
import { useLanguage } from "@/components/LanguageProvider";
import { siteCopy } from "@/data/siteCopy";

export function PlaygroundSection() {
  const { language } = useLanguage();
  const copy = siteCopy[language].playground;

  return (
    <section aria-labelledby="playground-title" className="playground-section" id="playground">
      <div className="playground-heading">
        <div aria-hidden="true" className="playground-index">
          <span>06</span>
          <span>{copy.indexLabel}</span>
        </div>

        <ViewportEntrance className="playground-heading-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="playground-title">
            {copy.title[0]}
            <br />
            <em>{copy.title[1]}</em>
          </h2>
        </ViewportEntrance>

        <ViewportEntrance className="playground-heading-note" delay={100}>
          <p>
            {copy.introduction}
          </p>
          <span>NO SCORE / NO WRONG WAY</span>
        </ViewportEntrance>
      </div>

      <PlaygroundExperiments />

      <div className="playground-endnote">
        <span aria-hidden="true">✳</span>
        <p>{copy.endnote}</p>
        <span>{copy.takeaway}</span>
        <a className="playground-next-link" href="#contact">
          {copy.keepGoing} <span aria-hidden="true">↘</span>
        </a>
      </div>
    </section>
  );
}
