import { createContext, useContext } from 'react';
import es from './es';
import en from './en';
import sv from './sv';

export const languages = { es: 'Español', en: 'English', sv: 'Svenska' };
export type Language = keyof typeof languages;
export type Copy = typeof es;

export const LanguageContext = createContext<{
  language: Language;
  select?: (language: Language) => void;
}>({ language: 'es' });

function localize(copy: Copy, language: Language) {
  return {
    ...copy,
    link(path: string) {
      if (language === 'es') return path;
      const url = new URL(path, location.href);
      url.searchParams.set('lang', language);
      return url.pathname + url.search + url.hash;
    },
  };
}

const translations = { es: localize(es, 'es'), en: localize(en, 'en'), sv: localize(sv, 'sv') };

export function useCopy() {
  return translations[useContext(LanguageContext).language];
}
