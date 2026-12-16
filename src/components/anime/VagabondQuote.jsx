import React from "react";
import { columns } from "../../data/quote";
import { sfx } from "../../data/sfx";
import useSeen from "../../hooks/useSeen";
import { useI18n } from "../../i18n";

// "Invincible is just a word", from Vagabond, brushed in two vertical
// columns. They are written top to bottom, right then left, the first time
// the reader reaches them, and the seal is stamped last.
export default function VagabondQuote() {
  const { t } = useI18n();
  const seen = useSeen(0.3);
  const seal = sfx["武"];

  return (
    <figure className="vagabond-quote" ref={seen}>
      <blockquote>
        <div
          className="quote-brush"
          role="img"
          lang="ja"
          aria-label={columns.map((column) => column.text).join("")}
        >
          {columns.map((column) => (
            <svg
              key={column.text}
              className="quote-column"
              viewBox={column.viewBox}
              aria-hidden="true"
              focusable="false"
            >
              <path d={column.d} />
            </svg>
          ))}
          <svg
            className="quote-seal"
            viewBox={seal.viewBox}
            aria-hidden="true"
            focusable="false"
          >
            <path d={seal.d} />
          </svg>
        </div>
        <p className="quote-romaji" lang="ja-Latn" translate="no">
          Tenka musō to wa tada no kotoba
        </p>
        <p className="quote-meaning">{t("Invincible is just a word.")}</p>
      </blockquote>
      <figcaption translate="no">Vagabond · Takehiko Inoue</figcaption>
    </figure>
  );
}
