import { useCopy } from "../i18n/index";
import { useEffect, useState } from 'react';
import { grooveCatalog } from '../data/groove';
import Icon from './Icon';

const dismissedKey = 'groove-notice-dismissed';

export default function GrooveNotice() {
  const t = useCopy();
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
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      sessionStorage.setItem(dismissedKey, '1');
    } catch { /* El cierre sigue funcionando en esta página. */ }
  }

  if (!visible || footerVisible) return null;

  return (
    <aside className="groove-notice" aria-label="GROOVE Studios" onKeyDown={event => {
      if (event.key === 'Escape') dismiss();
    }}>
      <button type="button" aria-label={t.closeNotice} onClick={dismiss}><Icon name="close" /></button>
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
    </aside>
  );
}
