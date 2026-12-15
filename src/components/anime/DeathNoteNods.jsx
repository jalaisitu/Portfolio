import React from "react";
import useScrollProgress from "../../hooks/useScrollProgress";

// Two quiet nods for a Death Note fan: a red apple and a black notebook with
// a crow-feather quill. Generic objects drawn from scratch, with no title,
// logo or character from the series.
export function InkApple({ className = "" }) {
  const ref = useScrollProgress();
  return (
    <span ref={ref} className={`ink-apple ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 112" focusable="false">
        <path
          className="apple-body"
          d="M50 32 C35 19 9 23 8 52 C7 80 27 106 44 102 C48 101 52 101 56 102 C73 106 93 80 92 52 C91 23 65 19 50 32 Z"
        />
        <path
          className="apple-hatch"
          d="M70 88 l11 -12 M63 95 l15 -16 M77 93 l8 -9"
        />
        <path className="apple-shine" d="M24 46 C24 37 30 31 37 29" />
        <path className="apple-stem" d="M50 32 C50 23 52 15 57 9" />
        <path
          className="apple-leaf"
          d="M55 19 C62 6 79 5 86 12 C77 23 63 25 55 19 Z"
        />
      </svg>
    </span>
  );
}

export function InkNotebook({ className = "" }) {
  const ref = useScrollProgress();
  return (
    <span ref={ref} className={`ink-notebook ${className}`} aria-hidden="true">
      <svg viewBox="0 0 170 130" focusable="false">
        <g className="notebook-book">
          <path
            className="notebook-pages"
            d="M132 14 L139 17 L149 104 L142 103 Z"
          />
          <path
            className="notebook-cover"
            d="M22 22 L132 13 L142 103 L32 111 Z"
          />
          <path className="notebook-spine" d="M30 22 L39 110" />
          <path
            className="notebook-ribbon"
            d="M98 106 L100 124 L105 117 L110 122 L106 104 Z"
          />
        </g>
        <g className="notebook-quill">
          <path
            className="quill-vane"
            d="M70 112 C88 82 112 46 160 6 C150 30 128 60 104 82 C96 89 84 100 70 112 Z"
          />
          <path className="quill-shaft" d="M58 126 C90 82 120 42 160 6" />
        </g>
      </svg>
    </span>
  );
}
