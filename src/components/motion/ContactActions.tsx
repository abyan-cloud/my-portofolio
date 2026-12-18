"use client";

import { domAnimation, LazyMotion, m } from "motion/react";
import { useState } from "react";

import { useLanguage } from "@/components/LanguageProvider";
import { useStableReducedMotion } from "@/hooks/useStableReducedMotion";
import { interactionSpring } from "@/lib/motion";
import { siteCopy } from "@/data/siteCopy";

type ContactActionsProps = {
  email?: string;
  whatsapp?: string;
};

export function ContactActions({ email, whatsapp }: ContactActionsProps) {
  const { language } = useLanguage();
  const copy = siteCopy[language].contact;
  const shouldReduceMotion = useStableReducedMotion();
  const [status, setStatus] = useState<"copied" | "clipboardUnavailable" | "copyFailed" | "missingEmail" | "">("");
  const statusMessages = {
    copied: copy.copied,
    clipboardUnavailable: copy.clipboardUnavailable,
    copyFailed: copy.copyFailed,
    missingEmail: copy.missingEmail,
    "": "",
  };

  async function copyEmail() {
    if (!email) {
      return;
    }

    if (!navigator.clipboard?.writeText) {
      setStatus("clipboardUnavailable");
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("copyFailed");
    }
  }

  const hoverMotion = shouldReduceMotion ? undefined : { scale: 1.025, y: -3 };
  const tapMotion = shouldReduceMotion ? undefined : { scale: 0.97 };

  return (
    <LazyMotion features={domAnimation}>
      <div className="contact-actions" translate="no">
        {email ? (
          <>
            <m.a
              className="contact-cta"
              href={`mailto:${email}`}
              transition={interactionSpring}
              whileHover={hoverMotion}
              whileTap={tapMotion}
            >
              <span>{copy.email}</span>
              <span aria-hidden="true">↗</span>
            </m.a>
            <span className="contact-email">{email}</span>
            <m.button
              className="contact-copy-button"
              onClick={copyEmail}
              transition={interactionSpring}
              type="button"
              whileHover={hoverMotion}
              whileTap={tapMotion}
            >
              {copy.copyEmail}
              <span aria-hidden="true">COPY</span>
            </m.button>
            {whatsapp ? (
              <m.a
                className="contact-copy-button"
                href={`https://wa.me/${whatsapp}`}
                rel="noreferrer"
                target="_blank"
                transition={interactionSpring}
                whileHover={hoverMotion}
                whileTap={tapMotion}
              >
                WhatsApp
                <span aria-hidden="true">CHAT</span>
              </m.a>
            ) : null}
          </>
        ) : (
          <m.button
            aria-describedby="contact-action-status"
            className="contact-cta contact-cta--pending"
            onClick={() =>
              setStatus("missingEmail")
            }
            transition={interactionSpring}
            type="button"
            whileHover={hoverMotion}
            whileTap={tapMotion}
          >
            <span>{copy.contactPending}</span>
            <span aria-hidden="true">↗</span>
          </m.button>
        )}
        <span className="contact-action-status" id="contact-action-status" role="status">
          {statusMessages[status]}
        </span>
      </div>
    </LazyMotion>
  );
}
