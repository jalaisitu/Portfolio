import React from "react";
import { Crow } from "./Crows";

// Full-screen curtain for the theme switch. A sheet in the colour of the
// theme being switched to sweeps right to left, with a dense swarm along
// both edges: sakura petals for the light theme, crows with red eyes and
// dark-red feathers for the dark one. Original drawings; decorative only.
const seeded = (index, n) => {
  const x = Math.sin(index * 91.7 + n * 47.3) * 24634.6345;
  return x - Math.floor(x);
};

// Swarm items cluster against the sheet, thinning out away from it.
function swarm(count, seed, side) {
  return Array.from({ length: count }, (_, index) => {
    const u = seeded(index, seed);
    const near = side === "lead" ? 1 - u * u : u * u;
    return {
      "--y": `${(((index + seeded(index, seed + 1) * 0.8) / count) * 100).toFixed(1)}vh`,
      "--x": `${(near * 100).toFixed(1)}%`,
      "--s": (0.7 + seeded(index, seed + 2) * 0.8).toFixed(2),
      "--r": `${Math.round(seeded(index, seed + 3) * 360)}deg`,
      "--d": `${-Math.round(seeded(index, seed + 4) * 180)}ms`,
    };
  });
}

const SWARMS = {
  light: { lead: swarm(24, 1, "lead"), trail: swarm(20, 11, "trail") },
  dark: { lead: swarm(12, 21, "lead"), trail: swarm(10, 31, "trail") },
};
const FEATHERS = {
  lead: swarm(16, 41, "lead"),
  trail: swarm(12, 51, "trail"),
};

function Petal() {
  return (
    <svg viewBox="0 0 20 20" focusable="false">
      <path d="M10 19 C4 15 2 9 5 4 C6 2 8 1 9 3 L10 5 L11 3 C12 1 14 2 15 4 C18 9 16 15 10 19 Z" />
      <path className="petal-vein" d="M10 17 C10 13 10 10 10 7" />
    </svg>
  );
}

function Feather() {
  return (
    <svg viewBox="0 0 24 10" focusable="false">
      <path d="M1 5 C6 0 15 0 23 4 C15 10 6 10 1 5 Z" />
    </svg>
  );
}

function Strip({ kind, side }) {
  const items = SWARMS[kind][side];
  return (
    <div className={`curtain-strip curtain-strip-${side}`}>
      {items.map((style, index) => (
        <span
          className={kind === "dark" ? "curtain-crow" : "curtain-petal"}
          style={style}
          key={`a${index}`}
        >
          {kind === "dark" ? <Crow glow /> : <Petal />}
        </span>
      ))}
      {kind === "dark" &&
        FEATHERS[side].map((style, index) => (
          <span className="curtain-feather" style={style} key={`f${index}`}>
            <Feather />
          </span>
        ))}
    </div>
  );
}

export default function ThemeCurtain({ kind, onStart }) {
  return (
    <div className={`theme-curtain theme-curtain-${kind}`} aria-hidden="true">
      <div className="curtain-sheet" onAnimationStart={onStart}>
        <Strip kind={kind} side="lead" />
        <Strip kind={kind} side="trail" />
      </div>
    </div>
  );
}
