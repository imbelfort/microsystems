import React, { createContext, useContext, useState, useEffect } from 'react';

const PreferencesContext = createContext(null);

function getThemeByLocalTime() {
  const hour = new Date().getHours();
  return hour >= 6 && hour < 19 ? 'light' : 'dark';
}

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('microsystems_theme') || getThemeByLocalTime();
    } catch {
      return getThemeByLocalTime();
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
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('microsystems_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('microsystems_theme', next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };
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
