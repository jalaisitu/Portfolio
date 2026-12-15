import React from "react";
import Reveal from "./Reveal";
import Sfx from "./anime/Sfx";

export default function SectionHeading({
  id,
  number,
  label,
  title,
  aside,
  sfx,
}) {
  return (
    <Reveal className="section-head">
      <div className="section-head-main">
        {sfx && <Sfx word={sfx} className="section-sfx" />}
        <p className="eyebrow">
          {number} / {label}
        </p>
        <h2 id={id}>{title}</h2>
      </div>
      {aside && <p className="section-aside">{aside}</p>}
    </Reveal>
  );
}
