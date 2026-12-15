import { useEffect, useRef } from "react";

// Marks an element with data-seen="true" the first time it reaches the
// screen, so its one-off flourishes (the art popping in, the ticks) play where they can
// be seen. Without IntersectionObserver, or with reduced motion, nothing is
// marked and everything simply shows in its final state.
export default function useSeen(threshold = 0.35) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    element.dataset.seen = "false";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.seen = "true";
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
}
