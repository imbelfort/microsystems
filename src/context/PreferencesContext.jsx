import React, { createContext, useContext, useState, useEffect } from 'react';

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('microsystems_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('microsystems_lang') || 'es';
    } catch {
      return 'es';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('microsystems_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('microsystems_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => setLang((prev) => (prev === 'es' ? 'en' : 'es'));
  const t = (es, en) => (lang === 'en' ? en : es);

  return (
    <PreferencesContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        isDark: theme === 'dark',
        lang,
        setLang,
        toggleLang,
        t,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return ctx;
}
