import React from "react";
import panelLarge from "../../assets/musashi-panel-555.webp";
import panelSmall from "../../assets/musashi-panel-320.webp";
import { sfx } from "../../data/sfx";
import useScrollProgress from "../../hooks/useScrollProgress";
import useSeen from "../../hooks/useSeen";

// Musashi in a manga panel, from the image the site owner chose. The panel
// lands with a slight turn the first time it is seen; inside the frame the
// drawing drifts against the scroll. A red hanko seal marks the corner.
export default function MusashiPanel() {
  const progress = useScrollProgress();
  const seen = useSeen(0.3);
  const seal = sfx["武"];

  return (
    <figure className="musashi-panel" ref={progress}>
      <div className="musashi-card" ref={seen}>
        <div className="musashi-frame">
          <img
            src={panelLarge}
            srcSet={`${panelSmall} 320w, ${panelLarge} 555w`}
            sizes="(max-width: 760px) 200px, 230px"
            width="555"
            height="1110"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <svg
          className="musashi-seal"
          viewBox={seal.viewBox}
          aria-hidden="true"
          focusable="false"
        >
          <path d={seal.d} />
        </svg>
      </div>
      <figcaption translate="no">Vagabond · Takehiko Inoue</figcaption>
    </figure>
  );
}
