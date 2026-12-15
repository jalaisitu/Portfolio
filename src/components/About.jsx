import React from "react";
import Reveal from "./Reveal";
import { profile } from "../data/portfolio";
import { useI18n } from "../i18n";
import Sfx from "./anime/Sfx";
import { InkApple } from "./anime/DeathNoteNods";

export default function About() {
  const { t } = useI18n();
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="shell about-grid">
        <Reveal>
          <Sfx word="バッ" className="about-sfx" />
          <p className="eyebrow">01 / {t("ABOUT ME")}</p>
          <h2 id="about-title">
            {t("Curious by nature.")}
            <br />
            <em>{t("Always figuring things out.")}</em>
          </h2>
          <ul className="fun-facts">
            <li>{t("Started coding to find out how games are made.")}</li>
            <li>{t("Away from the screen: gym, running and hiking.")}</li>
            <li>{t("And yes, I am a Death Note fan.")}</li>
          </ul>
          <InkApple className="about-apple" />
          <div className="about-orbit" aria-hidden="true">
            <span className="orbit-ring orbit-ring-outer" />
            <span className="orbit-ring orbit-ring-inner" />
            <span className="orbit-dot orbit-dot-one" />
            <span className="orbit-dot orbit-dot-two" />
            <span className="orbit-center">J</span>
            <span className="orbit-label orbit-label-top">AI</span>
            <span className="orbit-label orbit-label-right">MATH</span>
            <span className="orbit-label orbit-label-bottom">BUILD</span>
          </div>
        </Reveal>
        <Reveal className="about-copy">
          <p className="lead">
            {t(
              "I got into programming out of curiosity. I wanted to understand how the games I played were made. I already liked maths and building things, so code felt like a place where both could meet.",
            )}
          </p>
          <p>
            {t(
              "What interests me most now is artificial intelligence and understanding difficult problems: breaking them down, experimenting and finding an answer that makes sense.",
            )}
          </p>
          <p>
            {t(
              "I see myself as curious and self-taught. Training has taught me to keep showing up even when results take time. Doing difficult things today makes me feel better and gives me hope that the effort will be worth it.",
            )}
          </p>
          <a className="text-link" href={profile.github}>
            {t("View my GitHub profile")} <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
