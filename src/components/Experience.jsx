import React, { useEffect, useRef } from "react";
import { experience, profile } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { useI18n } from "../i18n";

// Marks an element with data-seen="true" the first time it reaches the
// screen, so its one-off flourishes (swing, stamp, ticks) play where they can
// be seen. Without IntersectionObserver, or with reduced motion, nothing is
// marked and everything simply shows in its final state.
function useSeen() {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    element.dataset.seen = "false";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.seen = "true";
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// A doodled face for the badge photo. It winks when the badge is hovered.
function Doodle() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d="M17 22 C 19 12, 27 9, 32 13 C 36 8, 45 10, 47 21" />
      <circle cx="32" cy="34" r="17" />
      <circle className="doodle-eye" cx="25.5" cy="31" r="1.9" />
      <circle
        className="doodle-eye doodle-eye-open"
        cx="38.5"
        cy="31"
        r="1.9"
      />
      <path className="doodle-eye-wink" d="M35.5 31.5 Q 38.5 29, 41.5 31.5" />
      <path d="M24.5 39 Q 32 46, 39.5 39" />
    </svg>
  );
}

// A hand-drawn tick, drawn in when the list reaches the screen.
function Tick() {
  return (
    <svg
      className="done-tick"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        pathLength="1"
        d="M3.5 13 C 6 14.5, 8 17, 9.5 20 C 12 13, 16 7.5, 21 3.5"
      />
    </svg>
  );
}

export default function Experience() {
  const { t } = useI18n();
  const badgeStage = useSeen();
  const notes = useSeen();

  return (
    <section
      id="experience"
      className="shell section experience-section"
      aria-labelledby="experience-title"
    >
      <SectionHeading
        id="experience-title"
        number="02"
        label={t("EXPERIENCE")}
        title={
          <>
            {t("From the classroom")}
            <br />
            <em>{t("to a real codebase.")}</em>
          </>
        }
        aside={t(
          "My internship: management software for a gym, built by a team of two people.",
        )}
      />
      <div className="experience-grid">
        <Reveal className="badge-reveal">
          <div className="badge-stage" ref={badgeStage}>
            <span
              className="badge-sparkle badge-sparkle-one"
              aria-hidden="true"
            />
            <span
              className="badge-sparkle badge-sparkle-two"
              aria-hidden="true"
            />
            <div className="badge-swing">
              <span className="badge-strap" aria-hidden="true" />
              <span className="badge-clip" aria-hidden="true" />
              <article className="badge" aria-labelledby="badge-role">
                <header className="badge-head">
                  <span className="badge-slot" aria-hidden="true" />
                  <p>{t(experience.kind)}</p>
                </header>
                <div className="badge-photo">
                  <Doodle />
                </div>
                <p className="badge-name" translate="no">
                  {profile.name}
                </p>
                <h3 id="badge-role" className="badge-role">
                  {t(experience.role)}
                </h3>
                <dl className="badge-meta">
                  <div>
                    <dt>{t("Since")}</dt>
                    <dd>{t(experience.since)}</dd>
                  </div>
                  <div>
                    <dt>{t("Where")}</dt>
                    <dd>{experience.place}</dd>
                  </div>
                  <div>
                    <dt>{t("Team")}</dt>
                    <dd>{t(experience.team)}</dd>
                  </div>
                </dl>
                <span className="badge-barcode" aria-hidden="true" />
                <span className="badge-stamp" aria-hidden="true">
                  {t("INTERN")}
                </span>
              </article>
            </div>
          </div>
        </Reveal>
        <Reveal className="experience-notes-reveal" delay={90}>
          <div className="experience-notes" ref={notes}>
            <p className="experience-notes-title">{t("What I did")}</p>
            <ul className="done-list">
              {experience.work.map((item, index) => (
                <li key={item} style={{ "--i": index }}>
                  <Tick />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
            <ul className="tags sticker-tags" aria-label={t("Technologies")}>
              {experience.tags.map((tag) => (
                <li key={tag} data-highlight={tag === "AWS" || undefined}>
                  {tag}
                </li>
              ))}
            </ul>
            <p className="experience-note">
              {t(
                "Psst: the code is private and belongs to the company, so there is no public link.",
              )}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
