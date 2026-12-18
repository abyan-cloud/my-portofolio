"use client";

import { m } from "motion/react";

import { useLanguage } from "@/components/LanguageProvider";
import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { TiltSurface } from "@/components/motion/TiltSurface";
import { ViewportEntrance } from "@/components/motion/ViewportEntrance";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { siteCopy } from "@/data/siteCopy";
import type { Project } from "@/types/portfolio";

type ProjectCardProps = {
  project: Project;
  index: number;
  onOpen: (project: Project, trigger: HTMLButtonElement) => void;
};

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const { language } = useLanguage();
  const copy = siteCopy[language].projects;
  const shouldReduceMotion = useStableReducedMotion();
  const projectHeadingId = `project-card-title-${project.slug}`;

  function openProject(trigger: HTMLButtonElement) {
    onOpen(project, trigger);
  }

  return (
    <ViewportEntrance className={`project-card-entrance project-card-entrance--${project.slug}`} delay={index * 100}>
      <TiltSurface className={`project-card-tilt project-card-tilt--${project.slug}`}>
        <article className={`project-card project-card--${project.slug}`}>
          <div className="project-card-copy">
            <div className="project-card-meta">
              <span>PROJECT / 0{index + 1}</span>
              <span className="project-status">
                {project.status === "published" ? copy.statusDevelopment : copy.statusInternship}
              </span>
            </div>
            <p className="project-card-category">{project.category}</p>
            <h3 id={projectHeadingId}>{project.name}</h3>
            <p className="project-card-summary">{project.summary}</p>
            <ul aria-label={`${copy.projectContext}: ${project.name}`} className="project-card-facts">
              {project.caseStudy.knownContext.slice(0, 3).map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
            <m.button
              aria-haspopup="dialog"
              aria-labelledby={projectHeadingId}
              className="project-open-button"
              onClick={(event) => openProject(event.currentTarget)}
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              <span>{copy.openCaseStudy}</span>
              <span aria-hidden="true">↗</span>
            </m.button>
          </div>

          <m.button
            aria-describedby={`${projectHeadingId}-visual-note`}
            aria-haspopup="dialog"
            aria-label={`${copy.exploreCaseStudy}: ${project.name}`}
            className="project-card-art-button"
            onClick={(event) => openProject(event.currentTarget)}
            type="button"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.012 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
          >
            <ProjectVisual project={project} />
            <span className="project-card-art-cta">{copy.artCta} <span aria-hidden="true">↗</span></span>
          </m.button>
          <span className="sr-only" id={`${projectHeadingId}-visual-note`}>
            {copy.placeholderNote}
          </span>
          <span aria-hidden="true" className="project-card-index">
            0{index + 1}
          </span>
        </article>
      </TiltSurface>
    </ViewportEntrance>
  );
}
