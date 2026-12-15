import React, { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import Sfx from "./anime/Sfx";
import CodeRain from "./CodeRain";
import { useI18n } from "../i18n";
import StableLabel from "./StableLabel";

export default function Contact() {
  const { t } = useI18n();
  // Each attempt gets its own number, so copying twice restarts the timer
  // and the screen-reader message changes again.
  const [copy, setCopy] = useState({ state: "idle", attempt: 0 });
  const copyState = copy.state;

  useEffect(() => {
    if (copy.state === "idle") return;
    const timeout = window.setTimeout(
      () => setCopy((current) => ({ ...current, state: "idle" })),
      2200,
    );
    return () => window.clearTimeout(timeout);
  }, [copy]);

  async function copyEmail() {
    let state = "copied";
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      state = "failed";
    }
    setCopy((current) => ({ state, attempt: current.attempt + 1 }));
  }

  return (
    <section
      id="contact"
      className="shell contact-section"
      aria-labelledby="contact-title"
    >
      <Sfx word="シーン" className="contact-sfx" />
      <Reveal className="contact-inner">
        <CodeRain />
        <div>
          <h2 id="contact-title" className="sr-only">
            {t("Professional contact")}
          </h2>
          <p className="eyebrow">06 / {t("PROFESSIONAL CONTACT")}</p>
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
          <div className="email-row">
            <a className="email-note" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button type="button" className="copy-email" onClick={copyEmail}>
              <StableLabel
                labels={[t("Copy email"), t("Copied!"), t("Copy failed")]}
                current={t(
                  copyState === "copied"
                    ? "Copied!"
                    : copyState === "failed"
                      ? "Copy failed"
                      : "Copy email",
                )}
              />
            </button>
            <span className="sr-only" aria-live="polite">
              {copyState === "copied" ? t("Copied!") : ""}
              {copyState === "failed" ? t("Copy failed") : ""}
              {/* An alternating invisible space makes a repeat message new. */}
              {copyState !== "idle" && copy.attempt % 2 ? "\u00a0" : ""}
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
