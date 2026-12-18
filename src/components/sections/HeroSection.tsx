"use client";

import { HeroPlayground } from "@/components/motion/HeroPlayground";
import { MagneticAnchor } from "@/components/motion/MagneticAnchor";
import { LanguageSwitcher, useLanguage } from "@/components/LanguageProvider";
import { homepageContent } from "@/data/homepage";
import { profile } from "@/data/profile";

export function HeroSection() {
  const { language } = useLanguage();
  const content = homepageContent[language];

  return (
    <section aria-labelledby="hero-title" className="hero-section" id="intro">
      <div aria-hidden="true" className="hero-rules" />
      <div className="hero-topline">
        <span>MY-PORTFOLIO</span>
        <div className="hero-topline-tools">
          <span>{content.readyToPlay}</span>
          <LanguageSwitcher />
        </div>
      </div>

      <div className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <p className="hero-identity-name">{profile.name}</p>
          <p className="hero-position">{content.identity}</p>
          <h1 className="hero-title" id="hero-title">
            {content.title.map((line, index) => (
              <span className={index === 1 ? "hero-title-accent" : undefined} key={line}>
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-introduction">{content.introduction}</p>
          <div className="hero-actions">
            <MagneticAnchor className="magnetic-anchor" href="#about">
              <span>{content.heroCta}</span>
              <span aria-hidden="true">↓</span>
            </MagneticAnchor>
            <span className="hero-action-note hero-availability">
              <span aria-hidden="true">●</span> {content.availability}
            </span>
          </div>
        </div>

        <HeroPlayground
          exploreAriaLabel={content.exploreAriaLabel}
          exploreLabel={content.exploreLabel}
          heroRegionLabel={content.heroRegionLabel}
          profileLabel={content.profileLabel}
          profileName={profile.name}
          profileRole={content.profileRole}
          profileTagline={content.profileTagline}
          stickerKeyboardStatus={content.stickerKeyboardStatus}
          stickerReadyStatus={content.stickerReadyStatus}
          stickerRestStatus={content.stickerRestStatus}
        />
      </div>

      <a className="scroll-cue" href="#about">
        <span>{content.scrollCue} ↓</span>
        <span aria-hidden="true" className="scroll-cue-line" />
      </a>
    </section>
  );
}
