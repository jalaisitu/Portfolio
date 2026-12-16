import React from "react";
import Reveal from "./Reveal";
import { profile } from "../data/portfolio";
import { useI18n } from "../i18n";
import Sfx from "./anime/Sfx";
import { InkApple } from "./anime/DeathNoteNods";
import VagabondQuote from "./anime/VagabondQuote";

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
              "I started coding to understand how the games I played were made. Code joins two things I like: maths and building.",
            )}
          </p>
          <p>
            {t(
              "Now I'm into AI and hard problems. Training taught me to keep going when results take time.",
            )}
          </p>
          <a className="text-link" href={profile.github}>
            {t("View my GitHub profile")} <span aria-hidden="true">↗</span>
          </a>
          <VagabondQuote />
        </Reveal>
      </div>
    </section>
  );
}
