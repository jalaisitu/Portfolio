import React, { useEffect, useRef } from "react";

// Ordered (Bayer 8×8) dithering of a slowly drifting field, drawn at a low
// resolution and scaled up with crisp pixels. Pure decoration: it reads the
// theme colour from CSS, follows the pointer, sleeps off screen and renders a
// single still frame when reduced motion is requested.
const bayer = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36,
  14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
  61, 29, 53, 21,
].map((value) => (value + 0.5) / 64);

const cellSize = 5;
const frameInterval = 1000 / 24;

function readColour(element) {
  const probe = document.createElement("canvas").getContext("2d");
  probe.fillStyle = getComputedStyle(element).getPropertyValue("--green");
  probe.fillRect(0, 0, 1, 1);
  return probe.getImageData(0, 0, 1, 1).data;
}

export default function DitherField({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let colour = readColour(canvas);
    let image = null;
    let columns = 0;
    let rows = 0;
    let frame = 0;
    let lastDraw = 0;
    let visible = false;
    const pointer = { x: -1, y: -1, strength: 0, target: 0 };

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      columns = Math.max(1, Math.ceil(bounds.width / cellSize));
      rows = Math.max(1, Math.ceil(bounds.height / cellSize));
      canvas.width = columns;
      canvas.height = rows;
      image = context.createImageData(columns, rows);
      draw(performance.now());
    }

    function field(x, y, time) {
      const u = x / columns;
      const v = y / rows;
      const blobA = Math.hypot(
        u - (0.62 + 0.18 * Math.sin(time * 0.21)),
        v - (0.42 + 0.2 * Math.cos(time * 0.17)),
      );
      const blobB = Math.hypot(
        u - (0.88 + 0.08 * Math.cos(time * 0.29)),
        v - (0.78 + 0.12 * Math.sin(time * 0.23)),
      );
      const waves =
        0.12 * Math.sin(u * 9 + time * 0.7) * Math.cos(v * 7 - time * 0.4);
      return (
        Math.max(0, 0.95 - blobA * 1.9) + Math.max(0, 0.6 - blobB * 2.2) + waves
      );
    }

    function draw(now) {
      if (!image) return;
      const time = motion.matches ? 0 : now / 1000;
      pointer.strength += (pointer.target - pointer.strength) * 0.12;
      const data = image.data;
      const [red, green, blue] = colour;
      const radius = Math.max(columns, rows) * 0.16;

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < columns; x += 1) {
          let value = field(x, y, time);
          if (pointer.strength > 0.01) {
            const distance = Math.hypot(x - pointer.x, y - pointer.y) / radius;
            value += pointer.strength * Math.exp(-distance * distance) * 0.8;
          }
          const index = (y * columns + x) * 4;
          const on = value > bayer[(y & 7) * 8 + (x & 7)];
          data[index] = red;
          data[index + 1] = green;
          data[index + 2] = blue;
          data[index + 3] = on ? 255 : 0;
        }
      }
      context.putImageData(image, 0, 0);
    }

    function loop(now) {
      frame = 0;
      if (!visible || motion.matches || document.hidden) return;
      if (now - lastDraw >= frameInterval) {
        lastDraw = now;
        draw(now);
      }
      frame = window.requestAnimationFrame(loop);
    }

    function start() {
      if (!frame && visible && !motion.matches) {
        frame = window.requestAnimationFrame(loop);
      }
    }

    function onPointerMove(event) {
      if (event.pointerType !== "mouse" || motion.matches) return;
      const bounds = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;
      pointer.target = inside ? 1 : 0;
      if (inside) {
        pointer.x = (event.clientX - bounds.left) / cellSize;
        pointer.y = (event.clientY - bounds.top) / cellSize;
      }
    }

    const sizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    const themeObserver = new MutationObserver(() => {
      colour = readColour(canvas);
      draw(performance.now());
    });
    const onMotionChange = () => {
      draw(performance.now());
      start();
    };

    sizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    motion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", start);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      themeObserver.disconnect();
      motion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`dither-field ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
