import React from "react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import CodeRain from "./CodeRain";
import { useI18n } from "../i18n";

export default function Contact() {
  const { t } = useI18n();
  return (
    <section
      id="contact"
      className="shell contact-section"
      aria-labelledby="contact-title"
    >
      <Reveal className="contact-inner">
        <CodeRain />
        <div>
          <h2 id="contact-title" className="sr-only">
            {t("Professional contact")}
          </h2>
          <p className="eyebrow">05 / {t("PROFESSIONAL CONTACT")}</p>
          <p>
            {t("Want to talk about my projects,")}
            <br />
            {t("my studies or something you're building? Write me.")}
          </p>
          <div className="actions">
            <a href={`mailto:${profile.email}`} className="button light">
              {t("Say hi by email")} <span aria-hidden="true">↗</span>
            </a>
            <a href={profile.linkedin} className="text-link">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={profile.github} className="text-link">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
          <a className="email-note" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
