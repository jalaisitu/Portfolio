import React, { useEffect, useRef } from "react";
import { useI18n } from "../i18n";

// Things Jalal has said he likes. Nothing here is a claim about work or results.
const interests = [
  "Gym",
  "Running",
  "Hiking",
  "AI",
  "Maths",
  "Videogames",
  "Building things",
  "Death Note",
  "Green",
];

export default function Interests() {
  const { t } = useI18n();
  const band = useRef(null);

  // The loop only runs while the band is on screen.
  useEffect(() => {
    const element = band.current;
    if (!element || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.running = String(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="interests" aria-label={t("Things I like")}>
      <div className="interests-band" ref={band} data-running="false">
        <div className="interests-track">
          <ul className="interests-list">
            {interests.map((item) => (
              <li key={item}>{t(item)}</li>
            ))}
          </ul>
          <ul className="interests-list" aria-hidden="true">
            {interests.map((item) => (
              <li key={item}>{t(item)}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
