"use client";

import type { Experience, ProjectSlug } from "@/types/portfolio";
import { useLanguage } from "@/components/LanguageProvider";
import { siteCopy } from "@/data/siteCopy";

type MilestoneDetailProps = {
  milestone: Experience;
  index: number;
  total: number;
  onClose: () => void;
};

const projectNames: Record<ProjectSlug, string> = {
  "rw-kita": "RW KITA",
  stagepass: "StagePass",
};

export function MilestoneDetail({ milestone, index, total, onClose }: MilestoneDetailProps) {
  const { language } = useLanguage();
  const copy = siteCopy[language].experience;
  const statusPeriod = [milestone.status, milestone.period].filter(Boolean).join(" · ");

  return (
    <div className={`journey-detail journey-detail--${milestone.visualReference}`}>
      <div className="journey-detail-heading">
        <div>
          <p className="journey-detail-kicker">
            {copy.noteLabel} / 0{index + 1} · {copy.categories[milestone.category]}
          </p>
          <h3 id={`journey-detail-title-${milestone.id}`}>{milestone.title}</h3>
          <p className="journey-detail-description">{milestone.description}</p>
        </div>
        <button aria-label={copy.closeDetail} className="journey-detail-close" onClick={onClose} type="button">
          <span aria-hidden="true">×</span>
          <span>{copy.close}</span>
        </button>
      </div>

      <div className="journey-detail-body">
        <div className="journey-detail-facts">
          <div>
            <span>{copy.scope}</span>
            <strong>{milestone.organization}</strong>
          </div>
          <div>
            <span>{copy.statusPeriod}</span>
            <strong>{statusPeriod}</strong>
          </div>
        </div>

        <div className="journey-detail-notes">
          <p className="journey-detail-label">{copy.notes}</p>
          <ul>
            {milestone.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </div>

        {milestone.relatedProjects.length > 0 ? (
          <div className="journey-detail-related">
            <span>{copy.related}</span>
            <div>
              {milestone.relatedProjects.map((slug) => (
                <a href="#projects" key={slug}>
                  {projectNames[slug]} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <p className="journey-detail-count">
        0{index + 1} <span>/</span> 0{total}
      </p>
    </div>
  );
}
