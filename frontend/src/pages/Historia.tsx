import { contactLink } from "../data/services";
import { useCopy } from "../i18n/index";
import { grooveCatalog, grooveInstagram } from "../data/groove";
import Icon from "../components/Icon";
import React, { useEffect, useRef } from "react";
import { Header, Footer } from "../components/Layout";

function StoryPhoto({ photo, alt, caption, className = '' }: { photo: string; alt: string; caption?: string; className?: string }) {
  return (
    <figure className={`story-photo ${className}`} data-reveal>
      <div className="story-photo-frame">
        <img src={`/img/${photo}.jpg`} alt={alt} loading="lazy" decoding="async" onLoad={(event) => {
          const figure = event.currentTarget.closest('figure');
          if (figure?.dataset.entered === 'true') figure.classList.add('photo-captured');
        }} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function Historia() {
  const t = useCopy();
  const page = useRef<HTMLElement>(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!page.current) return;
    const elements = [...page.current.querySelectorAll<HTMLElement>('[data-reveal]')];
    if (!('IntersectionObserver' in window)) return;
    let observer: IntersectionObserver | undefined;
    const configure = () => {
      observer?.disconnect();
      elements.forEach((element) => { element.classList.remove('reveal-pending', 'photo-captured'); delete element.dataset.entered; });
      if (preference.matches) return;
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            if (entry.target.classList.contains('story-photo')) {
              entry.target.setAttribute('data-entered', 'true');
              const image = entry.target.querySelector('img');
              if (image?.complete && image.naturalWidth > 0) entry.target.classList.add('photo-captured');
            }
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      elements.forEach((element) => {
        if (element.getBoundingClientRect().top >= window.innerHeight) {
          element.classList.add('reveal-pending');
          observer?.observe(element);
        }
      });
    };
    configure();
    preference.addEventListener('change', configure);
    return () => {
      observer?.disconnect();
      preference.removeEventListener('change', configure);
      elements.forEach((element) => { element.classList.remove('reveal-pending', 'photo-captured'); delete element.dataset.entered; });
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenido">{t.skip}</a>
      <Header />
      <main id="contenido" className="history-page" ref={page}>
        <div className="section history-back"><a className="text-link" href={t.link(import.meta.env.BASE_URL)}><Icon name="arrow-left" /> {t.home}</a></div>
        <section className="story-intro section" aria-labelledby="story-title">
          <div className="story-intro-copy">
            <p className="eyebrow">{t.myStory}</p>
            <h1 id="story-title">{t.ocean}<br />{t.journey}<br /><em>{t.lost}</em></h1>
            <p className="story-lead">{t.potential}</p>
            <p className="story-location">{t.chile}</p>
          </div>
          <img className="story-intro-portrait" src="/img/DSC02274.jpg" alt={t.stylePhoto} width="1280" height="1600" fetchPriority="high" />
        </section>
        <section className="story-chapter section" aria-labelledby="story-origin-title">
          <div className="story-chapter-copy" data-reveal>
            <p className="eyebrow">{t.move}</p>
            <h2 id="story-origin-title">{t.newLanguage}<br />{t.newLight}<br /><em>{t.newEyes}</em></h2>
            <p>{t.migration}</p>
            <p>{t.mirror}</p>
          </div>
          <div className="story-pair">
            <StoryPhoto photo="DSC02875" alt={t.plants} caption={t.identity} className="story-pair-main" />
            <StoryPhoto photo="DSC02626" alt={t.notesPhoto} caption={t.listening} className="story-pair-detail" />
          </div>
        </section>
        <section className="groove-band" aria-labelledby="story-groove-title" data-reveal>
          <div className="story-groove section">
            <div className="groove-logo">
              <img src="/img/groove-studios.jpg" alt="GROOVE Studios" width="986" height="1401" loading="lazy" />
            </div>
            <div>
              <p className="eyebrow">GROOVE STUDIOS</p>
              <h2 id="story-groove-title">{t.createAgain} <em>{t.creativeAgain}</em></h2>
              <p>{t.grooveStory}</p>
              <a className="text-link" href={grooveCatalog} target="_blank" rel="noopener noreferrer">{t.grooveCatalog} <Icon /></a>
            </div>
          </div>
        </section>
        <section className="story-quote" aria-label={t.philosophy} data-reveal>
          <p className="eyebrow">{t.stylist}</p>
          <blockquote>{t.eleganceQuote} <em>{t.elegance}</em>{t.closing}</blockquote>
          <p className="story-signature">Javiera Paz</p>
        </section>
        <section className="story-discovery section" aria-labelledby="story-discovery-title">
          <div className="story-discovery-copy" data-reveal>
            <p className="eyebrow">{t.rediscover}</p>
            <h2 id="story-discovery-title">{t.presence}<br />{t.way} <em>{t.back}</em></h2>
            <p>{t.studying}</p>
            <p>{t.quiet}</p>
          </div>
          <div className="story-collage">
            <StoryPhoto photo="DSC02494" alt={t.wheel} caption={t.colourCaption} className="story-collage-color" />
            <StoryPhoto photo="DSC02443" alt={t.fabric} caption={t.connection} className="story-collage-session" />
            <StoryPhoto photo="DSC02401" alt={t.earring} caption={t.detailCaption} className="story-collage-detail" />
          </div>
        </section>
        <section className="story-today section" aria-labelledby="story-today-title">
          <StoryPhoto photo="DSC02566" alt={t.wardrobePhoto} className="story-today-photo" />
          <div className="story-chapter-copy" data-reveal>
            <p className="eyebrow">{t.support}</p>
            <h2 id="story-today-title">{t.yourStory}<br />{t.ourStart} <em>{t.starting}</em></h2>
            <p>{t.guide}</p>
            <p>{t.startingTalk}</p>
            <a className="button" href={t.link("/asesoria/#servicios")}>{t.match} <Icon name="arrow-up-right" /></a>
          </div>
        </section>
        <section className="contact section" aria-labelledby="history-contact-title" data-reveal>
          <p className="eyebrow">{t.hearStory}</p>
          <h2 id="history-contact-title">{t.stage} <em>{t.now}</em></h2>
          <p>{t.meetCall}<br />{t.rightFit}</p>
          <a className="button" href={contactLink(t.historySubject)}>{t.beginTalk} <Icon name="arrow-up-right" /></a>
          <p className="contact-note">{t.location}</p>
        </section>
        <section className="groove-band" aria-labelledby="gift-title" data-reveal>
          <div className="contact section story-gift">
            <h2 id="gift-title">{t.personalGift} <em>{t.withYou}</em></h2>
            <a className="button" href={grooveInstagram} target="_blank" rel="noopener noreferrer">{t.grooveTalk} <Icon /></a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
