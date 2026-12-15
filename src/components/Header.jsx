import React, { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";
import { changeWithTransition } from "../utils/viewTransition";

const languages = {
  en: { label: "English", short: "EN" },
  ca: { label: "Català", short: "CA" },
  es: { label: "Español", short: "ES" },
  bn: { label: "বাংলা", short: "বাংলা" },
};

export default function Header({ theme, toggleTheme }) {
  const { language, changeLanguage, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  // On phones the navigation collapses into a menu. Escape closes it and
  // returns focus to the button that opened it.
  useEffect(() => {
    if (!menuOpen) return;
    const header = menuButton.current.closest("header");
    const closeOutside = (event) => {
      if (!header.contains(event.target)) setMenuOpen(false);
    };
    header.querySelector("nav a").focus({ preventScroll: true });
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [menuOpen]);

  return (
    <header className="shell topbar" data-menu={menuOpen ? "open" : "closed"}>
      <a
        className="header-name"
        href="#main"
        onClick={() => setMenuOpen(false)}
        translate="no"
      >
        Jalal Hazi Miah
      </a>
      <nav id="site-menu" aria-label={t("Main navigation")}>
        <a href="#experience" onClick={() => setMenuOpen(false)}>
          {t("Experience")}
        </a>
        <a href="#projects" onClick={() => setMenuOpen(false)}>
          {t("Projects")}
        </a>
        <a href="#about" onClick={() => setMenuOpen(false)}>
          {t("About me")}
        </a>
        <a
          href="#contact"
          className="nav-contact"
          onClick={() => setMenuOpen(false)}
        >
          {t("Contact")} <span aria-hidden="true">↗</span>
        </a>
        <div
          className="language-picker"
          role="group"
          aria-label={t("Language")}
        >
          {Object.entries(languages).map(([code, { label, short }]) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={label}
              aria-pressed={language === code}
              onClick={(event) => {
                if (language !== code)
                  changeWithTransition(event, () => changeLanguage(code));
              }}
            >
              {short}
            </button>
          ))}
        </div>
      </nav>
      <div className="topbar-actions">
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {t("Menu")}
        </button>
        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={t(
            theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
          )}
          aria-pressed={theme === "dark"}
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>
      </div>
    </header>
  );
}
