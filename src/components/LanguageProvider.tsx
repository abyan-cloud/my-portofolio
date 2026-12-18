"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";

import type { Language } from "@/types/homepage";

const languageStorageKey = "my-portfolio-language";
const languageChangeEvent = "my-portfolio-language-change";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  storageUnavailable: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
let fallbackLanguage: Language = "en";
let storageUnavailable = false;

function isLanguage(value: string | null): value is Language {
  return value === "en" || value === "id";
}

function getLanguageSnapshot() {
  try {
    const savedLanguage = window.localStorage.getItem(languageStorageKey);
    return `${isLanguage(savedLanguage) ? savedLanguage : "en"}|${storageUnavailable ? "1" : "0"}`;
  } catch {
    storageUnavailable = true;
    return `${fallbackLanguage}|1`;
  }
}

function getServerLanguageSnapshot() {
  return "en|0";
}

function subscribeToLanguageChanges(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(languageChangeEvent, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(languageChangeEvent, onChange);
  };
}

function saveLanguage(nextLanguage: Language) {
  fallbackLanguage = nextLanguage;

  try {
    window.localStorage.setItem(languageStorageKey, nextLanguage);
    storageUnavailable = false;
  } catch {
    storageUnavailable = true;
  }

  window.dispatchEvent(new Event(languageChangeEvent));
}

export function LanguageProvider({ children }: Readonly<{ children: ReactNode }>) {
  const snapshot = useSyncExternalStore(
    subscribeToLanguageChanges,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );
  const [savedLanguage, storageStatus] = snapshot.split("|");
  const language: Language = isLanguage(savedLanguage) ? savedLanguage : "en";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((nextLanguage: Language) => {
    saveLanguage(nextLanguage);
  }, []);

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, storageUnavailable: storageStatus === "1" }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return context;
}

export function LanguageSwitcher() {
  const { language, setLanguage, storageUnavailable } = useLanguage();

  return (
    <div
      aria-label={language === "en" ? "Language" : "Bahasa"}
      className="language-switcher"
      role="group"
    >
      <button
        aria-label="English"
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
        type="button"
      >
        EN
      </button>
      <button
        aria-label="Bahasa Indonesia"
        aria-pressed={language === "id"}
        onClick={() => setLanguage("id")}
        type="button"
      >
        ID
      </button>
      <span className="sr-only" role="status">
        {storageUnavailable
          ? language === "en"
            ? "Language preference could not be saved in this browser."
            : "Preferensi bahasa tidak dapat disimpan di browser ini."
          : ""}
      </span>
    </div>
  );
}

export function SkipLink() {
  const { language } = useLanguage();

  return (
    <a className="skip-link" href="#main-content">
      {language === "en" ? "Skip to main content" : "Lewati ke konten utama"}
    </a>
  );
}
