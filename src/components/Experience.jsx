import React, { useEffect, useRef } from "react";
import { experience } from "../data/portfolio";
import artLarge from "../assets/internship-scene-1000.webp";
import artSmall from "../assets/internship-scene-560.webp";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { useI18n } from "../i18n";
import Crows from "./anime/Crows";

// Marks an element with data-seen="true" the first time it reaches the
// screen, so its one-off flourishes (the art popping in, the ticks) play where they can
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
  const art = useSeen();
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
        sfx="ドン"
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
      <Crows className="crows-experience" />
      <div className="experience-grid">
        <Reveal className="experience-art-reveal">
          {/* Decorative: a laptop with a booking calendar, a phone, a
              dumbbell and a cloud. Everything it hints at is in the note. */}
          <div className="experience-art" ref={art}>
            <img
              src={artLarge}
              srcSet={`${artSmall} 560w, ${artLarge} 1000w`}
              sizes="(max-width: 760px) min(440px, 92vw), 42vw"
              width="1000"
              height="901"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>
        <Reveal className="experience-notes-reveal" delay={90}>
          <div className="experience-notes" ref={notes}>
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              {t(experience.kind)}
            </p>
            <h3 className="experience-role">{t(experience.role)}</h3>
            <dl className="experience-facts">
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
