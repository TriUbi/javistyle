import { StrictMode, useLayoutEffect, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { LanguageContext, type Language } from './index';
import '../styles.css';

const metadata = {
  home: {
    en: ['La Javi Paz · Founder & entrepreneur', 'Meet Javiera Paz, founder of GROOVE Studios and image consultant in Stockholm and online.'],
    sv: ['La Javi Paz · Grundare & entreprenör', 'Lär känna Javiera Paz, grundare av GROOVE Studios och stilrådgivare i Stockholm och online.'],
  },
  groove: {
    en: ['Groove Studios · Personalised gifts', 'Explore the Groove Studios catalogue and share your idea with Javi to create a personalised gift.'],
    sv: ['Groove Studios · Personliga presenter', 'Bläddra i katalogen från Groove Studios och berätta om din idé för Javi så skapar ni en personlig present tillsammans.'],
  },
  asesoria: {
    en: ['Image consulting · La Javi Paz', 'Discover the colours, cuts and details that feel like you. Personal image consulting in Stockholm and online.'],
    sv: ['Stilrådgivning · La Javi Paz', 'Hitta färger, snitt och detaljer som känns som du. Personlig stilrådgivning i Stockholm och online.'],
  },
  servicios: {
    en: ['Services · La Javi Paz', 'Explore colour analysis, personal style, face shape analysis and wardrobe consultations with Javiera Paz.'],
    sv: ['Tjänster · La Javi Paz', 'Utforska färganalys, personlig stil, ansiktsanalys och garderobsgenomgång med Javiera Paz.'],
  },
  historia: {
    en: ['My story · La Javi Paz', 'From Chile to Sweden, discover how Javiera Paz found her way back to herself through personal style and creativity.'],
    sv: ['Min historia · La Javi Paz', 'Från Chile till Sverige. Läs hur Javiera Paz hittade tillbaka till sig själv genom personlig stil och kreativitet.'],
  },
  metodo: {
    en: ['My approach · La Javi Paz', 'How Javi works with colour, shape and your own clothes to help you find a style that fits your life.'],
    sv: ['Min metod · La Javi Paz', 'Så arbetar Javi med färg, form och din garderob för att hjälpa dig hitta en stil som passar ditt liv.'],
  },
  testimonios: {
    en: ['Testimonials · La Javi Paz', 'Read what Selena Malvenda says about working with image consultant Javiera Paz.'],
    sv: ['Omdömen · La Javi Paz', 'Läs vad Selena Malvenda berättar om stilrådgivning med Javiera Paz.'],
  },
};

type PageName = keyof typeof metadata;
const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
const spanish = [document.title, description?.content ?? ''];

function initialLanguage(): Language {
  const value = new URLSearchParams(location.search).get('lang');
  return value === 'en' || value === 'sv' ? value : 'es';
}

function Page({ page, children }: { page: PageName; children: ReactNode }) {
  const [language, setLanguage] = useState(initialLanguage);
  useLayoutEffect(() => {
    const [title, summary] = language === 'es' ? spanish : metadata[page][language];
    document.documentElement.lang = language;
    document.title = title;
    if (description) description.content = summary;
  }, [page, language]);

  function select(next: Language) {
    const url = new URL(location.href);
    if (next === 'es') url.searchParams.delete('lang');
    else url.searchParams.set('lang', next);
    history.replaceState(history.state, '', url);
    setLanguage(next);
  }

  return <LanguageContext.Provider value={{ language, select }}>{children}</LanguageContext.Provider>;
}

export function renderPage(page: PageName, content: ReactNode) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode><Page page={page}>{content}</Page></StrictMode>
  );
}
