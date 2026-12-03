import React, { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";
import { useI18n } from "../i18n";

// The whole portfolio as one small object, for people with thirty seconds.
// Every value repeats something stated elsewhere on the page; nothing new is
// claimed here. Keys stay in English because they are code.
const lines = [
  // Birth year instead of an age, so the line never goes out of date.
  { key: "born", value: 2007 },
  { key: "based_in", value: "Barcelona", raw: true },
  { key: "studying", value: "Web development" },
  { key: "likes_building", value: ["Interfaces", "AI prototypes"] },
  {
    key: "stack",
    value: ["JavaScript", "React", "TypeScript", "Python"],
    raw: true,
  },
  {
    key: "team_hackathons",
    value: ["FME Datathon 2026", "Swiss AI Weeks 2026"],
    raw: true,
  },
  { key: "solo_project", value: "Image classifier with TensorFlow.js" },
  { key: "off_screen", value: ["Gym", "Running", "Hiking"] },
  { key: "origin_story", value: "Wanted to know how games are made" },
];

function Value({ value, raw, t }) {
  if (typeof value === "number")
    return <span className="tok-number">{value}</span>;
  const quote = (text, index) => (
    <span className="tok-string" key={index}>
      {`"${raw ? text : t(text)}"`}
    </span>
  );
  if (!Array.isArray(value)) return quote(value);
  return (
    <>
      <span className="tok-punct">[</span>
      {value.map((item, index) => (
        <React.Fragment key={item}>
          {index > 0 && <span className="tok-punct">, </span>}
          {quote(item, index)}
        </React.Fragment>
      ))}
      <span className="tok-punct">]</span>
    </>
  );
}

export default function QuickFacts() {
  const { t } = useI18n();
  const windowRef = useRef(null);
  const [shown, setShown] = useState(false);

  // Type the lines in once the window is on screen.
  useEffect(() => {
    const element = windowRef.current;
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
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // A gentle 3D tilt that follows a mouse; touch and reduced motion keep it flat.
  function tilt(event) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty(
      "--tilt-x",
      `${(-y * 8).toFixed(2)}deg`,
    );
    event.currentTarget.style.setProperty(
      "--tilt-y",
      `${(x * 10).toFixed(2)}deg`,
    );
  }

  function resetTilt(event) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }

  return (
    <section className="shell quick-facts" aria-labelledby="quick-facts-title">
      <div className="quick-facts-copy">
        <p className="eyebrow">{t("For recruiters in a hurry")}</p>
        <h2 id="quick-facts-title">
          {/* A non-breaking hyphen keeps "30-second" on one line. */}
          {t("The 30-second version.").replace("-", "\u2011")}
        </h2>
        <p>
          {t(
            "No time to scroll? Here I am as a JavaScript object. The long version, with the details of what I did and what the team did, comes right after.",
          )}
        </p>
      </div>
      <div
        className="mock-stage"
        onPointerMove={tilt}
        onPointerLeave={resetTilt}
      >
        <div className="mock-ghost" aria-hidden="true" />
        <figure ref={windowRef} className="mock-window" data-shown={shown}>
          <div className="mock-bar" aria-hidden="true">
            <span />
            <span />
            <span />
            <p>jalal.js</p>
          </div>
          <pre className="mock-code" translate="no">
            <code>
              <span className="mock-line" style={{ "--line": 0 }}>
                <span className="tok-keyword">const</span>{" "}
                <span className="tok-name">jalal</span>{" "}
                <span className="tok-punct">= {"{"}</span>
              </span>
              {lines.map(({ key, value, raw }, index) => (
                <span
                  className="mock-line"
                  style={{ "--line": index + 1 }}
                  key={key}
                >
                  {"  "}
                  <span className="tok-key">{key}</span>
                  <span className="tok-punct">: </span>
                  <Value value={value} raw={raw} t={t} />
                  <span className="tok-punct">,</span>
                </span>
              ))}
              <span
                className="mock-line"
                style={{ "--line": lines.length + 1 }}
              >
                {"  "}
                <span className="tok-comment">
                  {"// "}
                  {t("favourite colour: green (you may have noticed)")}
                </span>
              </span>
              <span
                className="mock-line"
                style={{ "--line": lines.length + 2 }}
              >
                <span className="tok-punct">{"};"}</span>
              </span>
              <span
                className="mock-line"
                style={{ "--line": lines.length + 3 }}
              >
                {" "}
              </span>
              <span
                className="mock-line"
                style={{ "--line": lines.length + 4 }}
              >
                <a
                  className="mock-run"
                  href={`mailto:${profile.email}`}
                  aria-label={`jalal.sayHi(): ${t("Say hi by email")}`}
                >
                  <span className="tok-name">jalal</span>
                  <span className="tok-punct">.</span>
                  <span className="tok-fn">sayHi</span>
                  <span className="tok-punct">()</span>
                </a>{" "}
                <span className="tok-comment">
                  {"// "}
                  {t("click to run (it opens your email)")}
                </span>
                <span className="mock-caret" aria-hidden="true" />
              </span>
            </code>
          </pre>
        </figure>
      </div>
    </section>
  );
}
