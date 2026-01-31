import { createContext, useState, useEffect } from "react";
import tr from "../data/locales/tr.json";
import en from "../data/locales/en.json";

const languages = { tr, en };

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(localStorage.getItem("language") || "tr");

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key) => {
    const keys = key.split(".");
    
    let value = languages[language];

    keys.forEach((k) => {
      value = value ? value[k] : null;
    });

    return value || key;
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "tr" ? "en" : "tr"));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};