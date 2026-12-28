import { email } from "../data/services";
import { grooveCatalog, grooveInstagram } from "../data/groove";
import { blogEnabled } from "../features";
import React, { useRef, useState } from "react";
import ContactModal from "./ContactModal";
import PageMotion from "./PageMotion";
import Icon from "./Icon";

const links = [
  ['/servicios/', 'Servicios'], ['/mi-historia/', 'Mi Historia'],
  ['/asesoria/', 'Asesoría'],
  ...(blogEnabled ? [['/blog/', 'Blog']] : []),
];

function NavigationLinks({ onSelect }: { onSelect?: () => void }) {
  return <>{links.map(([url, label]) => <a key={url} href={url} onClick={onSelect}>{label}</a>)}<a href="#contacto" onClick={onSelect}>Empecemos <Icon /></a></>;
}

export function Header({ overlay = false, founder = false }) {
  const menu = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const closeMenu = () => menu.current?.close();
  return <header id="arriba" className={`header${overlay ? ' header-overlay' : ''}`}>
    <a className="brand" href={founder ? "#inicio" : "/asesoria/"}>La Javi Paz<span> {founder ? "fundadora & emprendedora" : "asesoría de imagen"}</span></a>
    <nav className="desktop-nav" aria-label="Navegación principal"><NavigationLinks /></nav>
    <button className="menu-toggle" ref={toggle} type="button" aria-label="Abrir menú" aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={open} onClick={() => { menu.current?.showModal(); setOpen(true); }}><Icon name="menu" /></button>
    <dialog className="mobile-menu" id="mobile-menu" ref={menu} aria-labelledby="mobile-menu-title" onClose={() => { setOpen(false); toggle.current?.focus(); }} onClick={(event) => { if (event.target === menu.current) closeMenu(); }}>
      <div className="mobile-menu-panel">
        <div className="mobile-menu-collage" aria-hidden="true">
          {['DSC02274', 'DSC02554', 'DSC02443', 'DSC02299'].map((photo) => <img key={photo} src={`/img/${photo}.jpg`} alt="" width="1280" height="1600" loading="lazy" decoding="async" />)}
        </div>
        <div className="mobile-menu-heading"><span id="mobile-menu-title" className="brand">La Javi Paz<span> asesoría de imagen</span></span><button type="button" className="menu-close" aria-label="Cerrar menú" onClick={closeMenu}><Icon name="close" /></button></div>
        <p className="eyebrow">UN ESTILO QUE SE SIENTE TUYO</p>
        <nav aria-label="Navegación móvil"><NavigationLinks onSelect={closeMenu} /></nav>
        <p className="mobile-menu-note">Estocolmo y online</p>
      </div>
    </dialog>
  </header>;
}

export function Footer() {
  return <>
    <footer className="site-footer">
      <div className="section">
        <div className="footer-main">
          <div className="footer-identity">
            <a href={import.meta.env.BASE_URL} className="footer-name">La Javi <em>Paz</em></a>
            <p>Fundadora &amp; emprendedora</p>
          </div>
          <nav aria-label="Explora La Javi Paz">
            <h2>Explora</h2>
            {links.map(([url, label]) => <a key={url} href={url}>{label}</a>)}
          </nav>
          <div className="footer-groove">
            <h2>Groove Studios</h2>
            <a href={grooveCatalog} target="_blank" rel="noopener noreferrer">Ver catálogo <Icon /></a>
            <a href={grooveInstagram} target="_blank" rel="noopener noreferrer">@studiosgroove <Icon /></a>
          </div>
          <div className="footer-contact">
            <h2>Contacto</h2>
            <p>Javiera Paz</p>
            <p>Estocolmo, Suecia · Online</p>
            <a href={`mailto:${email}`}>{email}</a>
            <a href="https://www.instagram.com/javierapaz.style/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Javiera Paz, @javierapaz.style">@javierapaz.style <Icon /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2027 La Javi Paz. Todos los derechos reservados.</span>
          <span>Impulsado por <a href="https://kvinnogrow.se/" target="_blank" rel="noopener noreferrer">Kvinnogrow <Icon /></a></span>
          <a href="#arriba">Volver arriba <Icon name="arrow-up" /></a>
        </div>
      </div>
    </footer>
    <ContactModal />
    <PageMotion />
  </>;
}
