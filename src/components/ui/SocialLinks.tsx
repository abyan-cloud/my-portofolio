"use client";

import type { ExternalLink } from "@/types/portfolio";
import { useLanguage } from "@/components/LanguageProvider";
import { siteCopy } from "@/data/siteCopy";

type SocialLinksProps = {
  className?: string;
  links: readonly ExternalLink[];
};

function isSafeSocialLink(link: ExternalLink) {
  if (!link.label.trim()) {
    return false;
  }

  try {
    return new URL(link.href).protocol === "https:";
  } catch {
    return false;
  }
}

export function SocialLinks({ className = "", links }: SocialLinksProps) {
  const { language } = useLanguage();
  const ariaLabel = siteCopy[language].contact.socialProfiles;
  const availableLinks = links.filter(isSafeSocialLink);
  if (availableLinks.length === 0) {
    return null;
  }

  return (
    <nav aria-label={ariaLabel} className={`social-links ${className}`.trim()}>
      {availableLinks.map(({ href, label }) => (
        <a href={href} key={href} rel="noreferrer noopener" target="_blank">
          <span>{label}</span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  );
}
