import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

// Theme switch behind a curtain. The curtain sweeps the screen in DURATION
// ms and holds fully closed around its midpoint; the theme changes there, so
// the reader never sees the swap, only the new interface being uncovered.
// The clock starts from the curtain's own animationstart event, not from the
// click, so the swap lands inside the hold. With reduced motion the theme
// simply changes.
const DURATION = 860;

export default function useThemeSwitch(theme, toggleTheme) {
  const [curtain, setCurtain] = useState(null);
  const busy = useRef(false);
  const swapped = useRef(false);
  const timers = useRef([]);
  const root = () => document.documentElement;

  useEffect(
    () => () => {
      timers.current.forEach(window.clearTimeout);
      root().classList.remove("theme-switching");
    },
    [],
  );

  function swap() {
    if (swapped.current) return;
    swapped.current = true;
    // Colour transitions would otherwise play out while the curtain opens.
    root().classList.add("theme-switching");
    flushSync(toggleTheme);
  }

  function finish() {
    timers.current.forEach(window.clearTimeout);
    root().classList.remove("theme-switching");
    setCurtain(null);
    swapped.current = false;
    busy.current = false;
  }

  function switchTheme() {
    if (busy.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      toggleTheme();
      return;
    }
    busy.current = true;
    setCurtain({ kind: theme === "dark" ? "light" : "dark", id: Date.now() });
    // Safety net in case the animation never starts.
    timers.current = [
      window.setTimeout(() => {
        swap();
        finish();
      }, DURATION * 2),
    ];
  }

  function onCurtainStart(event) {
    if (event.animationName !== "curtain-sweep") return;
    timers.current.forEach(window.clearTimeout);
    timers.current = [
      window.setTimeout(swap, DURATION / 2),
      window.setTimeout(finish, DURATION + 40),
    ];
  }

  return { curtain, switchTheme, onCurtainStart };
}
