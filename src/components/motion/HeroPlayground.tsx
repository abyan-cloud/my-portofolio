"use client";

import { domMax, LazyMotion } from "motion/react";
import Image from "next/image";

import { DraggableSticker } from "@/components/motion/DraggableSticker";
import { TiltSurface } from "@/components/motion/TiltSurface";

type HeroPlaygroundProps = {
  profileLabel: string;
  profileName: string;
  heroRegionLabel: string;
  profileRole: string;
  profileTagline: string;
  exploreLabel: string;
  exploreAriaLabel: string;
  stickerReadyStatus: string;
  stickerKeyboardStatus: string;
  stickerRestStatus: string;
};

/** The visual playground bundles only browser-only hero interactions. */
export function HeroPlayground({
  profileLabel,
  profileName,
  heroRegionLabel,
  profileRole,
  profileTagline,
  exploreLabel,
  exploreAriaLabel,
  stickerReadyStatus,
  stickerKeyboardStatus,
  stickerRestStatus,
}: HeroPlaygroundProps) {
  return (
    <LazyMotion features={domMax}>
      <div aria-label={heroRegionLabel} className="hero-playground" role="group" translate="no">
        <span aria-hidden="true" className="orbit-line" />

        <TiltSurface className="profile-stage">
          <div className="profile-stage-topline">
            <span>{profileLabel}</span>
            <span aria-hidden="true" className="profile-stage-divider" />
            <span>01 / 01</span>
          </div>
          <span aria-hidden="true" className="profile-stage-orbit" />
          <div className="profile-photo-frame">
            <Image
              alt={`Portrait of ${profileName}`}
              className="profile-photo"
              fill
              preload
              sizes="(max-width: 560px) 70vw, 288px"
              src="/images/profile-transparent.png"
            />
          </div>
          <div className="profile-stage-identity">
            <p className="profile-stage-role">{profileRole}</p>
            <p className="profile-stage-name">{profileName}</p>
            <p className="profile-stage-tagline">{profileTagline}</p>
            <span aria-hidden="true" className="profile-stage-identity-rule" />
          </div>
        </TiltSurface>

        <DraggableSticker
          ariaLabel={exploreAriaLabel}
          keyboardStatus={stickerKeyboardStatus}
          label={exploreLabel}
          readyStatus={stickerReadyStatus}
          restStatus={stickerRestStatus}
        />
      </div>
    </LazyMotion>
  );
}
