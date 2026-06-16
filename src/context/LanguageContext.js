import React, { createContext, useContext, useState, useEffect } from 'react';
import { ui } from '../data/content';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const saved = window.localStorage.getItem('galexmart_hub_lang');
    if (saved === 'en' || saved === 'hi') setLang(saved);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('galexmart_hub_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = () => setLang((l) => (l === 'en' ? 'hi' : 'en'));

  // t('nav.about') -> looks up ui.nav.about[lang]
  const t = (path) => {
    const parts = path.split('.');
    let node = ui;
    for (const p of parts) {
      node = node?.[p];
      if (node === undefined) return path;
    }
    return node[lang] ?? node.en ?? path;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
