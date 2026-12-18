"use client";

import { AboutReveal } from "@/components/motion/AboutReveal";
import { Reveal } from "@/components/motion/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { homepageContent } from "@/data/homepage";
import { profile } from "@/data/profile";

export function AboutSection() {
  const { language } = useLanguage();
  const content = homepageContent[language];

  return (
    <section aria-labelledby="about-title" className="about-section" id="about">
      <div className="about-index" aria-hidden="true">
        <span>02</span>
        <span>{content.aboutIndexLabel}</span>
      </div>
      <Reveal className="about-intro">
        <p className="eyebrow">{content.aboutEyebrow}</p>
        <h2 id="about-title">
          {content.aboutTitle[0]}
          <br />
          <em>{content.aboutTitle[1]}</em>
        </h2>
      </Reveal>
      <Reveal className="about-body" delay={0.1}>
        <div className="about-identity">
          <strong>{profile.name}</strong>
          <span>{content.identity}</span>
        </div>
        <p>{content.aboutCopy}</p>
        <dl className="about-facts">
          <div>
            <dt>{content.educationLabel}</dt>
            <dd>
              SMK Taruna Bhakti
              <span>{content.educationProgram}</span>
              <span>{content.educationStatus}</span>
            </dd>
          </div>
          <div>
            <dt>{content.experienceLabel}</dt>
            <dd>
              {content.experienceTitle}
              <span>{content.experienceOrganization}</span>
              <span>{content.experienceStatus}</span>
            </dd>
          </div>
        </dl>
        <AboutReveal
          closeLabel={content.aboutRevealClose}
          note={content.aboutNote}
          openLabel={content.aboutRevealOpen}
        />
      </Reveal>
      <div aria-hidden="true" className="about-decoration">
        <span>{content.aboutDecoration[0]}</span>
        <span>{content.aboutDecoration[1]}</span>
      </div>
    </section>
  );
}
