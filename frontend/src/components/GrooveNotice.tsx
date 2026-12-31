import { LanguageContext, useCopy } from "../i18n/index";
import { useContext, useEffect, useState } from 'react';
import { grooveCatalog } from '../data/groove';
import Icon from './Icon';

const adviceCopy = {
  es: ['También te ofrezco', 'Asesorías de Imagen', 'Descubre las asesorías', 'Cerrar aviso de asesorías'],
  en: ['I also offer', 'Image consultations', 'Explore consultations', 'Close consultation notice'],
  sv: ['Jag erbjuder även', 'Stilrådgivning', 'Utforska rådgivningen', 'Stäng meddelandet om stilrådgivning'],
};

export default function GrooveNotice({ advice = false }: { advice?: boolean }) {
  const dismissedKey = advice ? 'advice-notice-dismissed' : 'groove-notice-dismissed';
  const t = useCopy();
  const { language } = useContext(LanguageContext);
  const [visible, setVisible] = useState(false);

  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(dismissedKey)) return;
    } catch { /* El navegador puede bloquear el almacenamiento. */ }

    const timer = window.setTimeout(() => setVisible(true), 3000);
    const footer = document.querySelector('.site-footer');
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    if (footer) observer.observe(footer);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [dismissedKey]);

  function dismiss() {
    setVisible(false);
    try {
      sessionStorage.setItem(dismissedKey, '1');
    } catch { /* El cierre sigue funcionando en esta página. */ }
  }

  if (!visible || footerVisible) return null;

  const [label, title, action, close] = adviceCopy[language];
  return (
    <aside className="groove-notice" aria-label={advice ? title : "GROOVE Studios"} onKeyDown={event => {
      if (event.key === 'Escape') dismiss();
    }}>
      <button type="button" aria-label={advice ? close : t.closeNotice} onClick={dismiss}><Icon name="close" /></button>
      {advice ? (
        <a href={t.link('/asesoria/')}>
          <img src="/img/DSC02503.jpg" alt="" />
          <div>
            <small className="eyebrow">{label}</small>
            <p>{title}</p>
            <span>{action} <Icon /></span>
          </div>
        </a>
      ) : (
        <a href={grooveCatalog} target="_blank" rel="noopener noreferrer">
          <div className="groove-logo">
            <img src="/img/groove-studios.jpg" alt="GROOVE Studios" width="986" height="1401" />
          </div>
          <div>
            <small className="eyebrow">{t.alsoFounder}</small>
            <p>{t.giftQuestion}</p>
            <span>{t.discoverGroove} <Icon /></span>
          </div>
        </a>
      )}
    </aside>
  );
}
