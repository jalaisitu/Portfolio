import React, { useEffect, useState } from "react";

// Opening flourish on every load: a red ensō is brushed, the seal is stamped
// and the paper lifts away. Purely decorative, gone in about 1.4 s; any click
// or key skips it, and reduced motion never shows it.
export default function InkIntro() {
  const [show, setShow] = useState(
    () =>
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (!show) return undefined;
    const done = () => setShow(false);
    const timer = setTimeout(done, 1450);
    window.addEventListener("keydown", done);
    window.addEventListener("pointerdown", done);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", done);
      window.removeEventListener("pointerdown", done);
    };
  }, [show]);

  if (!show) return null;
  return (
    <div className="ink-intro" aria-hidden="true">
      <svg className="ink-intro-enso" viewBox="0 0 200 200">
        <path
          pathLength="1"
          d="M118 30 C70 18 26 52 28 104 C30 152 76 178 118 170 C160 162 182 122 172 84 C166 62 150 46 132 40"
        />
      </svg>
      <span className="ink-intro-seal" translate="no">
        J
      </span>
    </div>
  );
}
