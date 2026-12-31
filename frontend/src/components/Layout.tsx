import { useCopy } from "../i18n/index";
import LanguageSwitcher from "./LanguageSwitcher";
import { email } from "../data/services";
import { grooveCatalog, grooveInstagram } from "../data/groove";
import { blogEnabled } from "../features";
import React, { useRef, useState } from "react";
import ContactModal from "./ContactModal";
import PageMotion from "./PageMotion";
import Icon from "./Icon";

function navigation(t: ReturnType<typeof useCopy>) {
  return [
  ['/servicios/', t.services], ['/mi-historia/', t.story],
  ['/asesoria/', t.advice],
  ...(blogEnabled ? [['/blog/', 'Blog']] : []),
  ];
}

function NavigationLinks({ groove, onSelect }: { groove: boolean; onSelect?: () => void }) {
  const t = useCopy();
  return <>
    {navigation(t).map(([url, label]) => <a key={url} href={t.link(url)} onClick={onSelect}>{label}</a>)}
    <a href={t.link("/groove/")} aria-current={groove ? "page" : undefined} onClick={onSelect}>Groove Studios</a>
    {groove
      ? <a href={grooveInstagram} target="_blank" rel="noopener noreferrer" onClick={onSelect}>{t.start} <Icon /></a>
      : <a href="#contacto" onClick={onSelect}>{t.start} <Icon /></a>}
  </>;
}

export function Header({ overlay = false, founder = false, groove = false }) {
  const t = useCopy();
  const home = founder ? "#inicio" : t.link(import.meta.env.BASE_URL);
  const brand = groove
    ? <img src="/img/groove-studios.jpg" alt="Groove Studios" width="986" height="1401" />
    : <>La Javi Paz<span> {founder ? t.brand.toLowerCase() : t.consulting.toLowerCase()}</span></>;
  const menu = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const closeMenu = () => menu.current?.close();
  return <header id="arriba" className={`header${overlay ? ' header-overlay' : ''}`}>
    <a className="brand" href={home} aria-label={groove ? t.home : undefined}>{brand}</a>
    <nav className="desktop-nav" aria-label={t.primary}><NavigationLinks groove={groove} /></nav>
    <LanguageSwitcher />
    <button className="menu-toggle" ref={toggle} type="button" aria-label={t.open} aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={open} onClick={() => { menu.current?.showModal(); setOpen(true); }}><Icon name="menu" /></button>
    <dialog className="mobile-menu" id="mobile-menu" ref={menu} aria-labelledby="mobile-menu-title" onClose={() => { setOpen(false); toggle.current?.focus(); }} onClick={(event) => { if (event.target === menu.current) closeMenu(); }}>
      <div className="mobile-menu-panel">
        {!groove && <div className="mobile-menu-collage" aria-hidden="true">
          {['DSC02274', 'DSC02554', 'DSC02443', 'DSC02299'].map((photo) => <img key={photo} src={`/img/${photo}.jpg`} alt="" width="1280" height="1600" loading="lazy" decoding="async" />)}
        </div>}
        <div className="mobile-menu-heading"><a id="mobile-menu-title" className="brand" href={home} onClick={closeMenu}>{brand}</a><button type="button" className="menu-close" aria-label={t.close} onClick={closeMenu}><Icon name="close" /></button></div>
        <p className="eyebrow">{groove ? "GROOVE STUDIOS" : t.tagline}</p>
        <nav aria-label={t.mobile}><NavigationLinks groove={groove} onSelect={closeMenu} /></nav>
        <p className="mobile-menu-note">{groove ? "@studiosgroove" : t.where}</p>
      </div>
    </dialog>
  </header>;
}

export function Footer() {
  const t = useCopy();
  return <>
    <footer className="site-footer">
      <div className="section">
        <div className="footer-main">
          <div className="footer-identity">
            <a href={t.link(import.meta.env.BASE_URL)} className="footer-name">La Javi <em>Paz</em></a>
            <p>{t.brand}</p>
          </div>
          <nav aria-label={t.footerNav}>
            <h2>{t.exploreNav}</h2>
            {navigation(t).map(([url, label]) => <a key={url} href={t.link(url)}>{label}</a>)}
          </nav>
          <div className="footer-groove">
            <h2>Groove Studios</h2>
            <a href={grooveCatalog} target="_blank" rel="noopener noreferrer">{t.viewCatalog} <Icon /></a>
            <a href={grooveInstagram} target="_blank" rel="noopener noreferrer">@studiosgroove <Icon /></a>
          </div>
          <div className="footer-contact">
            <h2>{t.contact}</h2>
            <p>Javiera Paz</p>
            <p>{t.city}</p>
            <a href={`mailto:${email}`}>{email}</a>
            <a href="https://www.instagram.com/javierapaz.style/" target="_blank" rel="noopener noreferrer" aria-label={t.insta}>@javierapaz.style <Icon /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2027 La Javi Paz. {t.rights}</span>
          <span>{t.powered} <a href="https://kvinnogrow.se/" target="_blank" rel="noopener noreferrer">Kvinnogrow <Icon /></a></span>
          <a href="#arriba">{t.top} <Icon name="arrow-up" /></a>
        </div>
      </div>
    </footer>
    <ContactModal key={t.language} />
    <PageMotion />
  </>;
}
