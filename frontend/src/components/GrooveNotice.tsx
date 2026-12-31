import Icon from './Icon';
import { LanguageContext, useCopy } from "../i18n/index";
import { useContext, useEffect, useState } from 'react';
const consultationClose = {
  es: 'Cerrar recordatorio de consulta',
  en: 'Dismiss consultation reminder',
  sv: 'Stäng påminnelsen om samtalet',
};

const adviceCopy = {
  es: ['También te ofrezco', 'Asesorías de Imagen', 'Descubre las asesorías', 'Cerrar aviso de asesorías'],
  en: ['I also offer', 'Image consultations', 'Explore consultations', 'Close consultation notice'],
  sv: ['Jag erbjuder även', 'Stilrådgivning', 'Utforska rådgivningen', 'Stäng meddelandet om stilrådgivning'],
};

export default function GrooveNotice({ advice = false }: { advice?: boolean }) {
  const dismissedKey = advice ? 'advice-notice-dismissed' : 'consultation-notice-dismissed';
  const t = useCopy();
  const { language } = useContext(LanguageContext);
  const [visible, setVisible] = useState(false);

  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(dismissedKey)) return;
    } catch { /* El navegador puede bloquear el almacenamiento. */ }

    const timer = window.setTimeout(() => setVisible(true), 3000);
    const end = document.querySelectorAll(advice ? '.site-footer' : '#contacto, .site-footer');
    const visibleSections = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleSections.add(entry.target);
        else visibleSections.delete(entry.target);
      }
      setFooterVisible(visibleSections.size > 0);
    });
    end.forEach(section => observer.observe(section));
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [advice, dismissedKey]);

  function dismiss() {
    setVisible(false);
    try {
      sessionStorage.setItem(dismissedKey, '1');
    } catch { /* El cierre sigue funcionando en esta página. */ }
  }

  if (!visible || footerVisible) return null;

  const [label, title, action, close] = adviceCopy[language];
  return (
    <aside className={advice ? "groove-notice" : "groove-notice consultation-notice"} aria-label={advice ? title : t.initial} onKeyDown={event => {
      if (event.key === 'Escape') dismiss();
    }}>
      <button type="button" aria-label={advice ? close : consultationClose[language]} onClick={dismiss}><Icon name="close" /></button>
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
        <a href="#contacto">
          <small className="eyebrow">{t.talkStyle}</small>
          <p>{t.initial}</p>
          <span>{t.book} <Icon /></span>
        </a>
      )}
    </aside>
  );
}
