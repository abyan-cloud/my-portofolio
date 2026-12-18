"use client";

import { AnimatePresence, domAnimation, LazyMotion } from "motion/react";
import { createPortal } from "react-dom";
import { useRef, useState } from "react";

import { ProjectCard } from "@/components/motion/ProjectCard";
import { ProjectModal } from "@/components/motion/ProjectModal";
import type { Project } from "@/types/portfolio";

type ProjectShowcaseProps = {
  projects: readonly Project[];
};

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [hasOpenedModal, setHasOpenedModal] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const activeProject = activeIndex === null ? null : projects[activeIndex];

  function openProject(project: Project, trigger: HTMLButtonElement) {
    openerRef.current = trigger;
    setActiveIndex(projects.findIndex((item) => item.slug === project.slug));
    setHasOpenedModal(true);
  }

  function restoreFocus() {
    if (activeIndex === null) {
      openerRef.current?.focus();
    }
  }

  return (
    <LazyMotion features={domAnimation}>
      <div className="projects-list" translate="no">
        {projects.map((project, index) => (
          <ProjectCard index={index} key={project.slug} onOpen={openProject} project={project} />
        ))}
      </div>
      {hasOpenedModal
        ? createPortal(
            <AnimatePresence mode="wait" onExitComplete={restoreFocus}>
              {activeProject ? (
                <ProjectModal
                  key={activeProject.slug}
                  onClose={() => setActiveIndex(null)}
                  onNavigate={setActiveIndex}
                  project={activeProject}
                  projects={projects}
                />
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </LazyMotion>
  );
}
