import React, { useEffect } from "react";
import { sfx } from "../../data/sfx";
import useScrollProgress from "../../hooks/useScrollProgress";

// A manga sound effect in brush ink with a red stamp shadow. It lands with a
// thump the first time it reaches the screen, then drifts a little with the
// scroll. Purely decorative, so screen readers skip it.
export default function Sfx({ word, className = "" }) {
  const ref = useScrollProgress();
  const glyphs = sfx[word];

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    element.dataset.shown = "false";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.shown = "true";
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  if (!glyphs) return null;
  return (
    <span ref={ref} className={`sfx ${className}`} aria-hidden="true">
      <svg viewBox={glyphs.viewBox} focusable="false">
        <path className="sfx-shadow" d={glyphs.d} />
        <path className="sfx-ink" d={glyphs.d} />
      </svg>
    </span>
  );
}
