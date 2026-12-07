import React, { createContext, useContext, useEffect, useState } from "react";
import { translations } from "./translations";

const I18nContext = createContext(null);
const languages = ["en", "ca", "es", "bn"];

function savedLanguage() {
  try {
    const saved = localStorage.getItem("portfolio-language");
    return languages.includes(saved) ? saved : "en";
  } catch {
    return "en";
  }
}

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState(savedLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "en"
        ? "Jalal Hazi Miah — Full stack developer | CS student"
        : language === "ca"
          ? "Jalal Hazi Miah — Desenvolupador full stack | Estudiant d'informàtica"
          : language === "es"
            ? "Jalal Hazi Miah — Desarrollador full stack | Estudiante de informática"
            : "জালাল হাজি মিয়া — ফুল স্ট্যাক ডেভেলপার | কম্পিউটার সায়েন্সের ছাত্র";
  }, [language]);

  function changeLanguage(next) {
    if (!languages.includes(next)) return;
    setLanguage(next);
    try {
      localStorage.setItem("portfolio-language", next);
    } catch {
      // The selected language still works for this session.
    }
  }

  const t = (source) => translations[language]?.[source] ?? source;

  return (
    <I18nContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used within I18nProvider");
  return context;
}
