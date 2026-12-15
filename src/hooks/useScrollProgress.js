import { useEffect, useRef } from "react";

// One scroll listener for every decoration that moves with the page.
// Each registered element gets --p: 0 when its top meets the bottom of the
// screen, 1 when its bottom leaves the top. CSS turns --p into movement, so
// things only move while the reader scrolls and stop when they stop.
const elements = new Set();
let frame = 0;
let listening = false;

const clamp = (value) => Math.min(Math.max(value, 0), 1);

function update() {
  frame = 0;
  const viewport = window.innerHeight;
  elements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    const progress = (viewport - rect.top) / (viewport + rect.height);
    element.style.setProperty("--p", clamp(progress).toFixed(4));
  });
}

function requestUpdate() {
  if (!frame) frame = window.requestAnimationFrame(update);
}

function start() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
}

function stop() {
  if (!listening || elements.size) return;
  listening = false;
  window.removeEventListener("scroll", requestUpdate);
  window.removeEventListener("resize", requestUpdate);
  window.cancelAnimationFrame(frame);
  frame = 0;
}

export default function useScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    // With reduced motion --p is never set, and the CSS fallback keeps every
    // decoration still in its resting place.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    elements.add(element);
    start();
    requestUpdate();
    return () => {
      elements.delete(element);
      stop();
    };
  }, []);
  return ref;
}
