import React, { useEffect, useRef } from "react";

// One entrance per block, the first time it reaches the screen.
// Blocks that start below the fold are hidden before they can be seen, so
// the entrance never flashes from visible to hidden. Without JavaScript,
// IntersectionObserver or the Web Animations API, content stays visible.
export default function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!window.IntersectionObserver || !element.animate || motion.matches)
      return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    let animation;
    const show = () => {
      delete element.dataset.reveal;
    };
    element.dataset.reveal = "pending";

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        show();
        if (motion.matches || element.contains(document.activeElement)) return;
        animation = element.animate(
          [
            { opacity: 0, translate: "0 20px" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: 600,
            delay,
            // Same curve as --ease-out in styles.css.
            easing: "cubic-bezier(0.23, 1, 0.32, 1)",
            fill: "backwards",
          },
        );
      },
      { threshold: 0.08 },
    );
    const cancel = () => {
      show();
      animation?.cancel();
    };
    const focus = () => {
      if (element.contains(document.activeElement)) cancel();
    };
    motion.addEventListener("change", cancel);
    element.addEventListener("focusin", focus);
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancel();
      motion.removeEventListener("change", cancel);
      element.removeEventListener("focusin", focus);
    };
  }, [delay]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
