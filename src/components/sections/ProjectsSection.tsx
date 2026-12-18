"use client";

import { ProjectShowcase } from "@/components/motion/ProjectShowcase";
import { ViewportEntrance } from "@/components/motion/ViewportEntrance";
import { useLanguage } from "@/components/LanguageProvider";
import { getLocalizedProjects } from "@/data/localizedPortfolio";
import { projects } from "@/data/projects";
import { siteCopy } from "@/data/siteCopy";

export function ProjectsSection() {
  const { language } = useLanguage();
  const copy = siteCopy[language].projects;

  return (
    <section aria-labelledby="projects-title" className="projects-section" id="projects">
      <div className="projects-heading">
        <div className="projects-index" aria-hidden="true">
          <span>04</span>
          <span>{copy.indexLabel}</span>
        </div>
        <ViewportEntrance className="projects-heading-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="projects-title">
            {copy.title[0]}
            <br />
            <em>{copy.title[1]}</em>
          </h2>
        </ViewportEntrance>
        <ViewportEntrance className="projects-heading-note" delay={100}>
          <p>
            {copy.introduction}
          </p>
          <span>{copy.proof}</span>
        </ViewportEntrance>
      </div>

      <ProjectShowcase projects={getLocalizedProjects(projects, language)} />

      <div className="projects-endnote">
        <span aria-hidden="true">✳</span>
        <p>{copy.endnote}</p>
        <a href="#intro">{copy.returnTop} <span aria-hidden="true">↑</span></a>
      </div>
    </section>
  );
}
