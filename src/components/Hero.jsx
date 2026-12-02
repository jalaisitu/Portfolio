import React from "react";
import { profile } from "../data/portfolio";
import { useI18n } from "../i18n";

export default function Hero() {
  const { t } = useI18n();
  return (
    <section
      className="shell hero"
      aria-labelledby="hero-title"
      data-scroll-scene="hero"
    >
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Barcelona
        </p>
        <h1 id="hero-title">
          <span className="hero-name" translate="no">
            Jalal Hazi Miah
          </span>
          <span className="hero-title-line hero-title-primary">
            {t("Frontend development.")}
          </span>
          <span className="hero-title-line hero-title-accent">
            <em>{t("Ideas that work.")}</em>
          </span>
        </h1>
        <p className="hero-intro">
          {t(
            "I am a web development student based in Barcelona. I build interfaces with JavaScript and React and explore AI through prototypes.",
          )}
        </p>
        <div className="actions">
          <a href="#projects" className="button primary">
            {t("View projects and code")} <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${profile.email}`} className="text-link">
            {t("Contact me by email")} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="hero-proof" aria-label={t("Project experience")}>
          <span>React & JavaScript</span>
          <span>{t("Team prototypes")}</span>
          <span>{t("Security labs")}</span>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span>{t("Scroll to explore")}</span>
          <span className="scroll-cue-line" />
        </div>
      </div>
    </section>
  );
}
