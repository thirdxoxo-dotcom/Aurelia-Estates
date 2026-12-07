import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { TRANSLATIONS, type TranslationBundle } from '../i18n/translations';
import type { Locale } from '../types/realestate';

interface ThemeLanguageContextValue {
  darkMode: boolean;
  toggleDarkMode: () => void;
  locale: Locale;
  setLocale: (lang: Locale) => void;
  t: TranslationBundle;
  isRtl: boolean;
}

const ThemeLanguageContext = createContext<ThemeLanguageContextValue | null>(null);

export function ThemeLanguageProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('aurelia_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem('aurelia_locale') as Locale | null;
    if (saved && saved in TRANSLATIONS) return saved;
    return 'en';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', darkMode);
    window.localStorage.setItem('aurelia_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = 'ltr';
    window.localStorage.setItem('aurelia_locale', locale);
  }, [locale]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);
  const setLocale = (lang: Locale) => setLocaleState(lang);

  return (
    <ThemeLanguageContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        locale,
        setLocale,
        t: TRANSLATIONS[locale],
        isRtl: false,
      }}
    >
      {children}
    </ThemeLanguageContext.Provider>
  );
}

export function useThemeLanguage() {
  const ctx = useContext(ThemeLanguageContext);
  if (!ctx) {
    throw new Error('useThemeLanguage must be used within ThemeLanguageProvider');
  }
  return ctx;
}
