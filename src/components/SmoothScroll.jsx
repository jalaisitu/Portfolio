import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let lenis;

    const createScroller = () => {
      if (reducedMotion.matches || lenis) return;

      // Keep anchors clear of the sticky header: 88px on desktop, the shorter
      // collapsed header on phones.
      const headerHeight = window.matchMedia("(max-width: 760px)").matches
        ? 72
        : 88;

      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.075,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
        anchors: {
          offset: -headerHeight,
          duration: 1.15,
        },
      });
    };

    const handleMotionChange = () => {
      lenis?.destroy();
      lenis = undefined;
      createScroller();
    };

    createScroller();
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      reducedMotion.removeEventListener("change", handleMotionChange);
      lenis?.destroy();
    };
  }, []);

  return null;
}
