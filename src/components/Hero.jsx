import React from "react";
import { profile } from "../data/portfolio";
import DitherField from "./DitherField";
import { useI18n } from "../i18n";

// Each word rises out of its own mask. Splitting on spaces (never on letters)
// keeps Bengali conjuncts intact and screen readers reading whole words.
function Words({ text, start = 0 }) {
  return text.split(" ").map((word, index) => (
    <React.Fragment key={`${word}-${index}`}>
      <span className="word">
        <span className="word-inner" style={{ "--i": start + index }}>
          {word}
        </span>
      </span>{" "}
    </React.Fragment>
  ));
}

export default function Hero() {
  const { t } = useI18n();
  return (
    <section
      className="shell hero"
      aria-labelledby="hero-title"
      data-scroll-scene="hero"
    >
      <div className="hero-copy">
        <DitherField className="hero-dither" />
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Barcelona
        </p>
        <h1 id="hero-title">
          <span className="hero-name" translate="no">
            <Words text="Jalal Hazi Miah" />
          </span>
          <span className="hero-title-line hero-title-primary">
            <Words text={t("Full stack developer.")} start={3} />
          </span>
          <span className="hero-title-line hero-title-accent">
            <em>
              <Words text={t("Ideas that work.")} start={6} />
            </em>
            <svg
              className="hero-scribble"
              viewBox="0 0 320 18"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                pathLength="1"
                d="M3 11 C 52 3, 96 16, 150 8 S 252 4, 317 10"
              />
            </svg>
          </span>
        </h1>
        <p className="hero-intro">
          {t(
            "I'm a web development student in Barcelona. I like building interfaces with JavaScript and React, and poking around AI with small prototypes.",
          )}
        </p>
        <div className="actions">
          <a href="#projects" className="button primary">
            {t("See what I've built")} <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${profile.email}`} className="text-link">
            {t("Say hi by email")} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="hero-proof" aria-label={t("Project experience")}>
          <span>{t("Full stack internship")}</span>
          <span>React & JavaScript</span>
          <span>{t("Team prototypes")}</span>
          <span>{t("Security labs")}</span>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span>{t("Keep scrolling")}</span>
          <span className="scroll-cue-line" />
        </div>
      </div>
    </section>
  );
}
