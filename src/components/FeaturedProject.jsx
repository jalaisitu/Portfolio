import React, { useEffect, useRef, useState } from "react";
import { projects } from "../data/portfolio";
import { useI18n } from "../i18n";

// The flow mirrors the solution and decisions written in portfolio.js, which
// come from the team README. It describes the team's system, not my own work;
// my part is stated separately in the card.
const steps = [
  { title: "Classify the ticket", detail: "Triage by type of request" },
  {
    title: "Find similar past cases",
    detail: "Retrieval from previous cases and documentation",
  },
  { title: "Draft a suggested answer", detail: "Generated with Azure OpenAI" },
  {
    title: "An analyst reviews and edits it",
    detail: "Every suggestion can be edited",
  },
];

export default function FeaturedProject() {
  const { t } = useI18n();
  const project = projects.find((item) => item.id === "support");
  const flowRef = useRef(null);
  const [shown, setShown] = useState(false);

  // Light the steps up one after another the first time the flow is seen.
  useEffect(() => {
    const element = flowRef.current;
    if (!window.IntersectionObserver) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="featured" aria-labelledby="featured-title">
      <div className="featured-copy">
        <p className="featured-meta">
          <span className="featured-badge">{t("Featured project")}</span>
          {t(project.kind)}
        </p>
        <h3 id="featured-title">{t(project.name)}</h3>
        <p className="featured-tagline">
          {t(
            "Support tickets, sorted and answered, with a person reviewing every suggestion.",
          )}
        </p>
        <p>{t(project.description)}</p>
        <ul className="tags" aria-label={t("Technologies")}>
          {project.tags.map((tag) => (
            <li key={tag}>{t(tag)}</li>
          ))}
        </ul>
        <p className="featured-role">
          <strong>{t("My contribution")}</strong>
          {t(project.role)}
        </p>
        <a className="text-link" href={project.evidence.url}>
          {t(project.evidence.label)} <span aria-hidden="true">↗</span>
        </a>
      </div>

      <figure className="flow" ref={flowRef} data-shown={shown}>
        <div className="flow-bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <p translate="no">ai-support-agent / {t("How it works")}</p>
        </div>
        {/* role="list" keeps the sequence for VoiceOver, which drops list
            semantics from lists styled with list-style: none. */}
        <ol className="flow-steps" role="list">
          <li className="flow-input" style={{ "--step": 0 }}>
            {t("A support ticket arrives")}
          </li>
          {steps.map((step, index) => (
            <li
              className="flow-step"
              key={step.title}
              style={{ "--step": index + 1 }}
            >
              <span className="flow-number" aria-hidden="true">
                0{index + 1}
              </span>
              <span>
                <strong>{t(step.title)}</strong>
                <small>{t(step.detail)}</small>
              </span>
            </li>
          ))}
        </ol>
        <figcaption>{t("Flow described in the team README.")}</figcaption>
      </figure>
    </article>
  );
}
