"use client";

import { SocialLinks } from "@/components/ui/SocialLinks";
import { useLanguage } from "@/components/LanguageProvider";
import { profile } from "@/data/profile";
import { siteCopy } from "@/data/siteCopy";

const sectionHrefs = ["#intro", "#about", "#skills", "#projects", "#experience", "#playground", "#contact"] as const;

export function SiteFooter() {
  const { language } = useLanguage();
  const copy = siteCopy[language].footer;
  const year = new Date().getFullYear();
  const email = profile.email?.trim();
  const verifiedEmail =
    email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;
  const whatsappDigits = profile.whatsapp?.replace(/\D/g, "");
  const whatsapp =
    whatsappDigits?.startsWith("0")
      ? `62${whatsappDigits.slice(1)}`
      : whatsappDigits;
  const footerSocialLinks = [
    ...profile.socialLinks,
    ...(profile.contact?.instagram
      ? [{ label: "Instagram", href: profile.contact.instagram }]
      : []),
    ...(profile.contact?.linkedin
      ? [{ label: "LinkedIn", href: profile.contact.linkedin }]
      : []),
  ];
  const sectionLinks = sectionHrefs.map((href, index) => ({
    href,
    label: copy.navigation[index],
  }));

  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <a aria-label={copy.brand} className="site-footer-brand" href="#intro">
          <span>MY—PORTFOLIO</span>
          <span>{profile.name}</span>
          <small>{copy.tagline}</small>
          {profile.availability ? <small>{copy.availability}</small> : null}
        </a>

        <nav aria-label={copy.ariaLabel} className="site-footer-navigation">
          {sectionLinks.map(({ href, label }) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="site-footer-links">
          <SocialLinks className="site-footer-socials" links={footerSocialLinks} />
          {verifiedEmail || whatsapp ? (
            <nav aria-label={copy.contactChannels} className="site-footer-contact-links">
              {verifiedEmail ? (
                <a href={`mailto:${verifiedEmail}`}>
                  <span>Email</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ) : null}
              {whatsapp ? (
                <a href={`https://wa.me/${whatsapp}`} rel="noreferrer noopener" target="_blank">
                  <span>WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </nav>
          ) : null}
        </div>
      </div>

      <div className="site-footer-bottom">
        <p>© {year} MY-PORTFOLIO · {copy.madeWithCuriosity}</p>
        <a className="site-footer-top" href="#intro">
          <span>{copy.backToTop}</span>
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
