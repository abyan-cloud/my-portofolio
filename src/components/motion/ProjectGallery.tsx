"use client";

import { AnimatePresence, m } from "motion/react";
import Image from "next/image";
import type { KeyboardEvent } from "react";
import { useState } from "react";

import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { useLanguage } from "@/components/LanguageProvider";
import { siteCopy } from "@/data/siteCopy";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import type { Project } from "@/types/portfolio";

type ProjectGalleryProps = {
  project: Project;
};

export function ProjectGallery({ project }: ProjectGalleryProps) {
  const { language } = useLanguage();
  const copy = siteCopy[language].projects.gallery;
  const [frameIndex, setFrameIndex] = useState(0);
  const shouldReduceMotion = useStableReducedMotion();
  const frame = project.caseStudy.gallery[frameIndex];
  const hasScreenshot = Boolean(frame.src);

  function moveFrame(direction: -1 | 1) {
    setFrameIndex(
      (current) =>
        (current + direction + project.caseStudy.gallery.length) %
        project.caseStudy.gallery.length,
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveFrame(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <section
      aria-label={`${project.name} ${copy.ariaLabel}`}
      className="project-gallery"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      translate="no"
    >
      <div className={`project-gallery-stage${hasScreenshot ? " project-gallery-stage--image" : ""}`}>
        <AnimatePresence initial={false} mode="wait">
          <m.figure
            animate={{ opacity: 1, scale: 1, x: 0 }}
            className="project-gallery-frame"
            exit={{ opacity: 0, scale: 0.985, x: -12 }}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985, x: 12 }}
            key={`${project.slug}-${frameIndex}`}
            transition={shouldReduceMotion ? { duration: 0 } : { damping: 22, stiffness: 190, type: "spring" }}
          >
            {frame.src ? (
              <Image
                alt={frame.alt ?? frame.label}
                className="project-gallery-image"
                fill
                sizes="(max-width: 700px) 100vw, 72vw"
                src={frame.src}
              />
            ) : (
              <ProjectVisual frameIndex={frameIndex} project={project} />
            )}
            <figcaption>
              <span>{frame.label}</span>
              <span>{frame.note}</span>
            </figcaption>
          </m.figure>
        </AnimatePresence>
        {!hasScreenshot ? (
          <span aria-hidden="true" className="project-gallery-placeholder-stamp">
            VISUAL PLACEHOLDER
          </span>
        ) : null}
      </div>

      <div className="project-gallery-controls">
        <button
          aria-label={copy.previous}
          className="project-gallery-arrow"
          onClick={() => moveFrame(-1)}
          type="button"
        >
          <span aria-hidden="true">←</span>
        </button>
        <div className="project-gallery-pagination">
          <span aria-live="polite">
            0{frameIndex + 1} <span aria-hidden="true">/</span> 0{project.caseStudy.gallery.length}
          </span>
          <span className="project-gallery-dots">
            {project.caseStudy.gallery.map((item, index) => (
              <button
                aria-current={index === frameIndex ? "true" : undefined}
                aria-label={`${copy.show} ${index + 1}: ${item.label}`}
                className={index === frameIndex ? "project-gallery-dot project-gallery-dot-active" : "project-gallery-dot"}
                key={item.label}
                onClick={() => setFrameIndex(index)}
                type="button"
              />
            ))}
          </span>
        </div>
        <button
          aria-label={copy.next}
          className="project-gallery-arrow"
          onClick={() => moveFrame(1)}
          type="button"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
      {!project.caseStudy.gallery.every((item) => item.src) ? (
        <p className="project-gallery-disclaimer">{copy.disclaimer}</p>
      ) : null}
    </section>
  );
}
