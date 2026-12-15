import React from "react";
import small from "../../assets/musashi-panel-320.webp";
import large from "../../assets/musashi-panel-555.webp";

export default function HeroBackdrop() {
  return (
    <div className="hero-panel" aria-hidden="true">
      <img
        src={large}
        srcSet={`${small} 320w, ${large} 555w`}
        sizes="(max-width: 760px) 90vw, (max-width: 1300px) 34vw, 430px"
        alt=""
        fetchPriority="high"
      />
    </div>
  );
}
