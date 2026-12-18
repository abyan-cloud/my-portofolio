"use client";

import { ContactActions } from "@/components/motion/ContactActions";
import { ViewportEntrance } from "@/components/motion/ViewportEntrance";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { useLanguage } from "@/components/LanguageProvider";
import { profile } from "@/data/profile";
import { siteCopy } from "@/data/siteCopy";

function getVerifiedEmail(email?: string) {
  const normalizedEmail = email?.trim();
  return normalizedEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
    ? normalizedEmail
    : undefined;
}

export function ContactSection() {
  const { language } = useLanguage();
  const copy = siteCopy[language].contact;
  const email = getVerifiedEmail(profile.email);
  const whatsappDigits = profile.whatsapp?.replace(/\D/g, "");
  const whatsapp =
    whatsappDigits?.startsWith("0")
      ? `62${whatsappDigits.slice(1)}`
      : whatsappDigits;

  return (
    <section aria-labelledby="contact-title" className="contact-section" id="contact">
      <div className="contact-heading">
        <div aria-hidden="true" className="contact-index">
          <span>07</span>
          <span>{copy.indexLabel}</span>
        </div>

        <ViewportEntrance className="contact-heading-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="contact-title">
            {copy.title[0]}
            <br />
            <em>{copy.title[1]}</em>
          </h2>
        </ViewportEntrance>

        <ViewportEntrance className="contact-heading-note" delay={100}>
          <p>
            {copy.introduction}
          </p>
          <span>{copy.topics}</span>
        </ViewportEntrance>
      </div>

      <div className="contact-card">
        <div className="contact-card-topline">
          <span>{copy.openEnding}</span>
          <span aria-hidden="true" className="contact-card-spark">
            ✳
          </span>
        </div>

        <div className="contact-card-content">
          <p className="contact-card-kicker">{copy.next}</p>
          <h3>{copy.cardTitle}</h3>
          <p className="contact-card-description">
            {email ? copy.available : copy.unavailable}
          </p>

          <ContactActions email={email} whatsapp={whatsapp} />

          {profile.socialLinks.length > 0 ? (
            <SocialLinks className="contact-social-links" links={profile.socialLinks} />
          ) : (
            <p className="contact-social-pending">{copy.socialPending}</p>
          )}
        </div>

        <span aria-hidden="true" className="contact-card-index">
          07
        </span>
      </div>

      <div aria-hidden="true" className="contact-endnote">
        <span>{copy.endnote[0]}</span>
        <span className="contact-endnote-line" />
        <span>{copy.endnote[1]}</span>
      </div>
    </section>
  );
}
