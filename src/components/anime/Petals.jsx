import React, { useEffect, useRef } from "react";

// Sakura petals that fall while the reader scrolls (and rise if they scroll
// back up). They never move on their own: when the page stops, so do they.
// Values come from a fixed seed so the layout is the same on every visit.
const PETALS = Array.from({ length: 12 }, (_, index) => {
  const seed = (n) => {
    const x = Math.sin(index * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    x: 0.04 + seed(1) * 0.92,
    y: seed(2),
    speed: 0.35 + seed(3) * 0.45,
    sway: 18 + seed(4) * 34,
    swayRate: 0.002 + seed(5) * 0.003,
    spin: 0.08 + seed(6) * 0.22,
    phase: seed(7) * Math.PI * 2,
    size: 0.7 + seed(8) * 0.6,
  };
});

export default function Petals() {
  const layer = useRef(null);

  useEffect(() => {
    const nodes = [...layer.current.children];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const place = () => {
      frame = 0;
      const scroll = reducedMotion.matches ? 0 : window.scrollY;
      const width = window.innerWidth;
      const travel = window.innerHeight + 120;
      nodes.forEach((node, index) => {
        const petal = PETALS[index];
        const fall =
          ((((petal.y * travel + scroll * petal.speed) % travel) + travel) %
            travel) -
          60;
        const sway =
          Math.sin(scroll * petal.swayRate + petal.phase) * petal.sway;
        const spin = scroll * petal.spin + petal.phase * 57;
        node.style.transform = `translate3d(${(petal.x * width + sway).toFixed(1)}px, ${fall.toFixed(1)}px, 0) rotate(${spin.toFixed(1)}deg) scale(${petal.size})`;
      });
    };
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(place);
    };

    place();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reducedMotion.addEventListener("change", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      reducedMotion.removeEventListener("change", request);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="petals" ref={layer} aria-hidden="true">
      {PETALS.map((_, index) => (
        <svg
          className="petal"
          viewBox="0 0 20 20"
          focusable="false"
          key={index}
        >
          <path d="M10 19 C4 15 2 9 5 4 C6 2 8 1 9 3 L10 5 L11 3 C12 1 14 2 15 4 C18 9 16 15 10 19 Z" />
          <path className="petal-vein" d="M10 17 C10 13 10 10 10 7" />
        </svg>
      ))}
    </div>
  );
}
