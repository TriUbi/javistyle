import { useContext } from 'react';
import { LanguageContext, languages, useCopy, type Language } from '../i18n/index';

export default function LanguageSwitcher() {
  const { language, select } = useContext(LanguageContext);
  const t = useCopy();
  if (!select) return null;
  return (
    <label className="language-switch">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <ellipse cx="12" cy="12" rx="4.5" ry="10" />
        <path d="M2 12h20" />
      </svg>
      <span aria-hidden="true">{language.toUpperCase()}</span>
      <select aria-label={t.language} value={language}
        onChange={event => select(event.currentTarget.value as Language)}>
        {Object.entries(languages).map(([code, name]) => (
          <option key={code} value={code} lang={code}>{name}</option>
        ))}
      </select>
    </label>
  );
}
