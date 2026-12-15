import React from "react";
import useScrollProgress from "../../hooks/useScrollProgress";

// A small flock of ink crows that crosses the screen while the reader
// scrolls through a section. Each wing beats with the scroll, so they hang
// still in the air when the page stops. Original silhouettes.
export function Crow({ glow = false }) {
  return (
    <svg className="crow-shape" viewBox="0 0 120 72" focusable="false">
      <path
        className="crow-wing crow-wing-far"
        d="M56 34 C53 24 47 15 37 8 C41 8 44 9 47 11 L45 4 C50 7 54 12 56 16 L57 8 C61 14 64 21 66 27 L69 20 C71 27 72 31 72 35 Z"
      />
      <path
        className="crow-body"
        d="M7 40 C16 38 26 37 34 36 C46 31 62 30 75 31 C82 31 87 28 92 26 C97 24 103 26 106 30 L117 34 L106 36.5 C103 41 96 45 87 47 C75 51 58 52 45 49 L34 47 C26 50 16 53 8 55 C5 52 4 48 5 46 C4 44 5 42 7 40 Z"
      />
      {glow && <circle className="crow-eye-glow" cx="99" cy="30" r="5" />}
      <circle className="crow-eye" cx="99" cy="30" r={glow ? 2.3 : 1.6} />
      <path
        className="crow-wing crow-wing-near"
        d="M48 36 C44 23 36 12 22 3 C27 3 31 4 35 6 L31 -2 C38 2 43 7 47 12 L47 3 C54 10 58 18 61 25 L64 16 C68 25 71 31 72 37 Z"
      />
    </svg>
  );
}

export default function Crows({
  count = 3,
  direction = "right",
  className = "",
}) {
  const ref = useScrollProgress();
  return (
    <div
      ref={ref}
      className={`crows ${className}`}
      data-direction={direction}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, index) => (
        <span className="crow" key={index} style={{ "--i": index }}>
          <Crow />
        </span>
      ))}
    </div>
  );
}
