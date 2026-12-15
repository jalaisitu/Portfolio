import React, { useEffect, useRef } from "react";

// Falling columns of characters in three depth layers: small, dim and blurred
// at the back, large and glowing at the front. Decoration only. It sleeps off
// screen and draws one still frame when reduced motion is requested.
const glyphs =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789£$%&()+=<>?ÀÁÄÉÍÑÓÖÚÜçøœæđ";
const layers = [
  { size: 11, alpha: 0.32, speed: 0.55, blur: 1.6, share: 0.45 },
  { size: 15, alpha: 0.6, speed: 0.85, share: 0.35 },
  { size: 21, alpha: 0.95, speed: 1.2, glow: true, share: 0.2 },
];
// Card colours per theme: black and red at night, deep pink by day.
const palettes = {
  dark: { background: "#090506", tail: "#b91c1c", head: "#ffe6dc" },
  light: { background: "#8a1749", tail: "#f9a8c9", head: "#ffffff" },
};
const palette = () =>
  palettes[
    document.documentElement.dataset.theme === "dark" ? "dark" : "light"
  ];
const frameInterval = 1000 / 30;

const randomGlyph = () => glyphs[Math.floor(Math.random() * glyphs.length)];

export default function CodeRain({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const backCanvas = document.createElement("canvas");
    const back = backCanvas.getContext("2d");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ratio = 1;
    let width = 0;
    let height = 0;
    let streams = [];
    let frame = 0;
    let lastDraw = 0;
    let visible = false;

    function makeStream(layer, x, scatter) {
      const length = 8 + Math.floor(Math.random() * 18);
      return {
        layer,
        x,
        y: scatter
          ? Math.random() * (height + length * layer.size)
          : -Math.random() * height * 0.6,
        speed: layer.speed * (0.7 + Math.random() * 0.6),
        chars: Array.from({ length }, randomGlyph),
      };
    }

    function resize() {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      backCanvas.width = canvas.width;
      backCanvas.height = canvas.height;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      streams = [];
      for (const layer of layers) {
        const gap = layer.size * 1.6;
        for (let x = gap / 2; x < width; x += gap) {
          if (Math.random() < layer.share * 2.2) {
            streams.push(makeStream(layer, x + Math.random() * 6, true));
          }
        }
      }
      draw(0);
    }

    let colors = palette();
    function drawLayer(target, layer, elapsed) {
      target.font = `${layer.size}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;
      target.textAlign = "center";
      target.textBaseline = "top";
      for (const stream of streams) {
        if (stream.layer !== layer) continue;
        stream.y += stream.speed * elapsed * 0.06 * layer.size;
        const { chars } = stream;
        if (stream.y - chars.length * layer.size > height) {
          Object.assign(stream, makeStream(layer, stream.x, false));
        }
        if (Math.random() < 0.04) {
          chars[Math.floor(Math.random() * chars.length)] = randomGlyph();
        }
        for (let index = chars.length - 1; index >= 0; index -= 1) {
          const y = stream.y - index * layer.size;
          if (y < -layer.size || y > height) continue;
          const head = index === 0;
          target.globalAlpha = layer.alpha * (1 - index / chars.length);
          target.fillStyle = head ? colors.head : colors.tail;
          // Only the leading character of the front layer glows: a shadow on
          // every glyph is the most expensive part of drawing text.
          target.shadowBlur = head && layer.glow ? 12 : 0;
          target.fillText(chars[index], stream.x, y);
        }
      }
      target.globalAlpha = 1;
      target.shadowBlur = 0;
    }

    function draw(elapsed) {
      colors = palette();
      // The far layer is drawn sharp on its own canvas, then blurred once as
      // a whole, which is far cheaper than blurring every character.
      back.setTransform(1, 0, 0, 1, 0, 0);
      back.clearRect(0, 0, backCanvas.width, backCanvas.height);
      back.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawLayer(back, layers[0], elapsed);

      context.fillStyle = colors.background;
      context.fillRect(0, 0, width, height);
      context.filter = `blur(${layers[0].blur}px)`;
      context.drawImage(backCanvas, 0, 0, width, height);
      context.filter = "none";
      context.shadowColor = "#ef4444";
      drawLayer(context, layers[1], elapsed);
      drawLayer(context, layers[2], elapsed);
    }

    function loop(now) {
      frame = 0;
      if (!visible || motion.matches || document.hidden) return;
      const elapsed = Math.min(now - lastDraw, 100) / frameInterval;
      if (now - lastDraw >= frameInterval) {
        lastDraw = now;
        draw(elapsed);
      }
      frame = window.requestAnimationFrame(loop);
    }

    function start() {
      if (!frame && visible && !motion.matches && !document.hidden) {
        lastDraw = performance.now();
        frame = window.requestAnimationFrame(loop);
      }
    }

    const sizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    sizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    motion.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);

    return () => {
      window.cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      motion.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`code-rain ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
