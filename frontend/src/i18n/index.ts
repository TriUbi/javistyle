import { createContext, useContext } from 'react';
import es from './es';
import en from './en';
import sv from './sv';

export const languages = { es: 'Español', en: 'English', sv: 'Svenska' };
export type Language = keyof typeof languages;
const translations: Record<Language, typeof es> = { es, en, sv };

export const LanguageContext = createContext<{
  language: Language;
  select?: (language: Language) => void;
}>({ language: 'es' });

export function useCopy() {
  return translations[useContext(LanguageContext).language];
}

export function updateMetadata(language: Language) {
  const t = translations[language];
  document.documentElement.lang = language;
  document.title = `La Javi Paz · ${t.brand}`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
}
