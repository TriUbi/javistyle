import { StrictMode, useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LanguageContext, updateMetadata, type Language } from './i18n/index';
import App from './pages/App';
import './styles.css';

function Home() {
  const [language, setLanguage] = useState<Language>("es");
  useLayoutEffect(() => updateMetadata(language), [language]);


  return (
    <LanguageContext.Provider value={{ language, select: setLanguage }}>
      <App founder />
    </LanguageContext.Provider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><Home /></StrictMode>
);
