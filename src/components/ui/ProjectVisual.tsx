"use client";

import type { Project } from "@/types/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

type ProjectVisualProps = {
  project: Project;
  frameIndex?: number;
};

const visualLines: Record<Project["slug"], readonly [string, string, string]> = {
  "rw-kita": ["RUANG", "BERSAMA", "RW / KITA"],
  stagepass: ["LIVE", "IN MOTION", "STAGEPASS"],
};

/** Abstract editorial artwork, clearly labeled so it cannot be mistaken for a product screenshot. */
export function ProjectVisual({ project, frameIndex = 0 }: ProjectVisualProps) {
  const { language } = useLanguage();
  const lines =
    language === "en" && project.slug === "rw-kita"
      ? ["COMMUNITY", "TOGETHER", "RW / KITA"]
      : visualLines[project.slug];
  const artworkLabel =
    language === "en" ? "CARD ARTWORK · VIEW SCREENSHOTS" : "ARTWORK KARTU · LIHAT SCREENSHOT";
  const notProduct = language === "en" ? "NOT A PRODUCT SCREEN" : "BUKAN TAMPILAN PRODUK";
  const visualStudy = language === "en" ? "VISUAL STUDY" : "STUDI VISUAL";

  return (
    <span
      aria-hidden="true"
      className={`project-visual project-visual--${project.slug} project-visual-frame-${frameIndex + 1}`}
    >
      <span className="project-visual-header">
        <span>{visualStudy} / 0{frameIndex + 1}</span>
        <span>{notProduct}</span>
      </span>
      <span className="project-visual-orbit">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="project-visual-copy">
        <span>{lines[0]}</span>
        <em>{lines[1]}</em>
        <span>{lines[2]}</span>
      </span>
      <span className="project-visual-index">
        {project.slug === "rw-kita" ? "01" : "02"}
      </span>
      <span className="project-visual-disclaimer">{artworkLabel}</span>
    </span>
  );
}
