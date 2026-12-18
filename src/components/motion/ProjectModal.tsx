"use client";

import { m } from "motion/react";
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { useEffect, useRef } from "react";

import { useLanguage } from "@/components/LanguageProvider";
import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { ProjectGallery } from "@/components/motion/ProjectGallery";
import { siteCopy } from "@/data/siteCopy";
import type { Project } from "@/types/portfolio";

type ProjectModalProps = {
  project: Project;
  projects: readonly Project[];
  onClose: () => void;
  onNavigate: (index: number) => void;
};

type CaseStudyBlockProps = {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
  className?: string;
};

function CaseStudyBlock({ id, index, title, children, className }: CaseStudyBlockProps) {
  return (
    <section className={`case-study-block${className ? ` ${className}` : ""}`} id={id}>
      <p className="case-study-block-index">{index}</p>
      <div>
        <h3>{title}</h3>
        {children}
      </div>
    </section>
  );
}

export function ProjectModal({ project, projects, onClose, onNavigate }: ProjectModalProps) {
  const { language } = useLanguage();
  const projectCopy = siteCopy[language].projects;
  const copy = projectCopy.modal;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useStableReducedMotion();
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const previousProject = projects[currentIndex - 1];
  const nextProject = projects[currentIndex + 1];
  const caseId = `case-${project.slug}`;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }

    if (event.key !== "Tab" || !dialogRef.current) {
      return;
    }

    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!first || !last) {
      event.preventDefault();
      dialogRef.current.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  function navigateProject(direction: -1 | 1) {
    const nextIndex = currentIndex + direction;
    if (nextIndex >= 0 && nextIndex < projects.length) {
      onNavigate(nextIndex);
    }
  }

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { damping: 28, stiffness: 230, type: "spring" as const };

  return (
    <m.div
      animate={{ opacity: 1 }}
      className="project-modal-backdrop"
      exit={{ opacity: 0 }}
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      onClick={handleBackdropClick}
      translate="no"
      transition={transition}
    >
      <m.div
        aria-describedby={`${caseId}-summary`}
        aria-labelledby={`${caseId}-title`}
        aria-modal="true"
        className="project-modal"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.975, y: 22 }}
        onKeyDown={handleKeyDown}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
        transition={transition}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.985, y: 12 }}
      >
        <header className="project-modal-header">
          <a className="project-modal-wordmark" href="#projects" onClick={onClose}>
            MY-PORTFOLIO <span aria-hidden="true">✳</span>
          </a>
          <div aria-label={copy.navigation} className="project-modal-navigation">
            <button
              aria-label={previousProject ? `${copy.previous}: ${previousProject.name}` : copy.noPrevious}
              disabled={!previousProject}
              onClick={() => navigateProject(-1)}
              type="button"
            >
              <span aria-hidden="true">←</span>
              <span className="project-modal-nav-label">{copy.previousShort}</span>
            </button>
            <span className="project-modal-count">0{currentIndex + 1} / 0{projects.length}</span>
            <button
              aria-label={nextProject ? `${copy.next}: ${nextProject.name}` : copy.noNext}
              disabled={!nextProject}
              onClick={() => navigateProject(1)}
              type="button"
            >
              <span className="project-modal-nav-label">{copy.nextShort}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <button
            aria-label={copy.close}
            className="project-modal-close"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            <span>{language === "en" ? "Close" : "Tutup"}</span>
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <div className="project-modal-content">
          <div className={`project-modal-intro project-modal-intro--${project.slug}`}>
            <p className="project-modal-kicker">
              {copy.caseStudy} / 0{currentIndex + 1} · {project.status === "published" ? projectCopy.statusDevelopment : projectCopy.statusInternship}
            </p>
            <p className="project-modal-category">{project.category}</p>
            <h2 id={`${caseId}-title`}>{project.name}</h2>
            <p className="project-modal-summary" id={`${caseId}-summary`}>
              {project.summary}
            </p>
            <p className="project-context-status">
              <span aria-hidden="true">●</span> {copy.featureStatus}
            </p>
          </div>

          <nav aria-label={copy.contents} className="project-case-index">
            <a href={`#${caseId}-overview`}>{copy.overview}</a>
            <a href={`#${caseId}-need`}>{copy.need}</a>
            <a href={`#${caseId}-approach`}>{copy.approach}</a>
            <a href={`#${caseId}-contribution`}>{copy.contribution}</a>
            <a href={`#${caseId}-stack`}>{copy.stack}</a>
            <a href={`#${caseId}-features`}>{copy.features}</a>
            {project.caseStudy.developmentProcess.length > 0 ? (
              <a href={`#${caseId}-process`}>{copy.process}</a>
            ) : null}
            {project.caseStudy.links.length > 0 ? (
              <a href={`#${caseId}-links`}>{copy.links}</a>
            ) : null}
          </nav>

          <ProjectGallery project={project} />

          <div className="project-case-grid">
            <CaseStudyBlock id={`${caseId}-overview`} index="01" title={copy.overview}>
              <p>{project.caseStudy.overview}</p>
              <ul className="project-context-list">
                {project.caseStudy.knownContext.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseStudyBlock>
            <CaseStudyBlock id={`${caseId}-need`} index="02" title={copy.need}>
              <p>{project.caseStudy.need}</p>
            </CaseStudyBlock>
            <CaseStudyBlock id={`${caseId}-approach`} index="03" title={copy.approach}>
              <p>{project.caseStudy.approach}</p>
            </CaseStudyBlock>
            <CaseStudyBlock id={`${caseId}-contribution`} index="04" title={copy.contribution}>
              <p>{project.caseStudy.contribution}</p>
            </CaseStudyBlock>
            <CaseStudyBlock id={`${caseId}-stack`} index="05" title={copy.stack}>
              <ul className="project-chip-list">
                {project.caseStudy.stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </CaseStudyBlock>
            <CaseStudyBlock id={`${caseId}-features`} index="06" title={copy.features}>
              <div className="project-feature-groups">
                {project.caseStudy.featureGroups.map((group) => (
                  <div className="project-feature-group" key={group.status}>
                    <h4>{copy[group.status === "implemented" ? "implemented" : group.status === "in-progress" ? "inProgress" : "planned"]}</h4>
                    {group.items.length > 0 ? (
                      <ul className="project-context-list">
                        {group.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    ) : group.note ? (
                      <p>{group.note}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </CaseStudyBlock>
            {project.caseStudy.developmentProcess.length > 0 ? (
              <CaseStudyBlock id={`${caseId}-process`} index="07" title={copy.process}>
                <ol className="project-process-list">
                  {project.caseStudy.developmentProcess.map((item) => <li key={item}>{item}</li>)}
                </ol>
              </CaseStudyBlock>
            ) : null}
            {project.caseStudy.links.length > 0 ? (
              <CaseStudyBlock className="case-study-links" id={`${caseId}-links`} index="08" title={copy.links}>
                <ul className="project-link-list">
                  {project.caseStudy.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} rel="noreferrer" target="_blank">{link.label} ↗</a>
                    </li>
                  ))}
                </ul>
              </CaseStudyBlock>
            ) : null}
          </div>

          <footer className="project-modal-footer">
            <span>{copy.visuals}</span>
            <span>{copy.facts}</span>
          </footer>
        </div>
      </m.div>
    </m.div>
  );
}
