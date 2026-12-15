import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Interests from "./components/Interests";
import QuickFacts from "./components/QuickFacts";
import Projects from "./components/Projects";
import Cybersecurity from "./components/Cybersecurity";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import ScrollEffects from "./components/ScrollEffects";
import SmoothScroll from "./components/SmoothScroll";
import Petals from "./components/anime/Petals";
import ThemeCurtain from "./components/anime/ThemeCurtain";
import InkIntro from "./components/anime/InkIntro";
import useTheme from "./hooks/useTheme";
import useThemeSwitch from "./hooks/useThemeSwitch";
import { I18nProvider, useI18n } from "./i18n";

function Portfolio() {
  const { theme, toggleTheme } = useTheme();
  const { curtain, switchTheme, onCurtainStart } = useThemeSwitch(
    theme,
    toggleTheme,
  );
  const { t } = useI18n();

  return (
    <>
      <ScrollEffects />
      <SmoothScroll />
      <div className="screentone" aria-hidden="true" />
      <Petals />
      <div className="scroll-rail" aria-hidden="true">
        <span />
      </div>
      <a className="skip" href="#main">
        {t("Skip to content")}
      </a>
      <Header theme={theme} toggleTheme={switchTheme} />
      {curtain && (
        <ThemeCurtain
          key={curtain.id}
          kind={curtain.kind}
          onStart={onCurtainStart}
        />
      )}
      <InkIntro />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Interests />
        <QuickFacts />
        <About />
        <Experience />
        <Projects />
        <Cybersecurity />
        <Skills />
        <Contact />
      </main>
      <footer className="shell footer">
        <p>
          <span translate="no">Jalal Hazi Miah</span>
          <br />
          {t("Full stack developer | CS student")}
        </p>
        <a href="#main">{t("Back to top")} ↑</a>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <Portfolio />
    </I18nProvider>
  );
}
