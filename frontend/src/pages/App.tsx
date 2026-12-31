import Questions from "../components/Questions";
import AsesoriaDetalles from "./AsesoriaDetalles";
import { useCopy } from "../i18n/index";
import Icon from "../components/Icon";
import React from "react";
import HeroSlideshow from "../components/HeroSlideshow";
import { Header, Footer } from "../components/Layout";

import { getServices, email, contactLink } from "../data/services";

import { grooveCatalog, grooveInstagram } from "../data/groove";

export default function App({ founder = false }: { founder?: boolean }) {
  const t = useCopy();
  const services = getServices(t);
  return (
    <>
      <a className="skip-link" href="#contenido">{t.skip}</a>
      <Header overlay founder={founder} />
      <main id="contenido">
        <section className={founder ? "hero founder-hero" : "hero"} id="inicio" aria-labelledby="hero-title">
          <HeroSlideshow founder={founder} />
          {founder ? (
            <div className="hero-copy">
              <p className="eyebrow">{t.role}</p>
              <h1 id="hero-title">La Javi <em>Paz</em></h1>
              <p className="intro">{t.intro}</p>
              <a className="discover-projects" href="#emprendimientos">{t.discover} <Icon name="arrow-down" /></a>
            </div>
          ) : (
            <div className="hero-copy">
              <p className="eyebrow">{t.advisoryLabel}</p>
              <h1 id="hero-title">{t.feel}<br />{t.yourself} <em>{t.again}</em></h1>
              <p className="intro">{t.advisoryIntro}</p>
              <a className="button" href="#contacto">{t.findStyle} <Icon name="arrow-up-right" /></a>
              <p className="hero-note">{t.freeStart}</p>
            </div>
          )}
        </section>
        <section id={founder ? "emprendimientos" : undefined} className="philosophy" aria-labelledby="philosophy-title">
          <div className="philosophy-collage" aria-hidden="true">
            {['DSC02261', 'DSC02278', 'DSC02299', 'DSC02503', 'DSC02649'].map((photo) => (
              <img key={photo} src={`/img/${photo}.jpg`} alt="" loading="lazy" decoding="async" />
            ))}
          </div>
          {founder ? (
            <div className="philosophy-content">
              <h2 id="philosophy-title">{t.founder}</h2>
              <p className="project-prompt">{t.prompt}</p>
              <div className="project-cards">
                <div className="project-card groove-card">
                  <a className="groove-catalog" href={grooveCatalog} target="_blank" rel="noopener noreferrer">
                    <div className="groove-logo"><img src="/img/groove-studios.jpg" alt="GROOVE Studios" width="986" height="1401" loading="lazy" /></div>
                    <small>{t.catalog} <Icon /></small>
                  </a>
                  <a className="groove-instagram" href={grooveInstagram} target="_blank" rel="noopener noreferrer" aria-label={t.instagram}>
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                </div>
                <a className="project-card" href={t.link("/asesoria/")}>
                  <span>{t.consulting}</span>
                  <small>{t.project} <Icon /></small>
                </a>
              </div>
            </div>
          ) : (
            <div className="philosophy-content">
              <p className="eyebrow">{t.personal}</p>
              <h2 id="philosophy-title">{t.change}<br />{t.recognise}</h2>
              <hr className="philosophy-divider" />
              <p className="philosophy-description">{t.evolve}</p>
              <a className="philosophy-link" href="#contacto">{t.findStart} <Icon name="arrow-up-right" /></a>
            </div>
          )}
        </section>
        {founder ? (
          <section className="founder-quote section" aria-label={t.words}>
            <img src="/img/DSC02875.jpg" alt={t.portrait} width="1280" height="1600" loading="lazy" decoding="async" />
            <figure>
              <blockquote>
                {t.quote}<em>{t.quoteEnd}</em>{t.closing}
              </blockquote>
              <figcaption className="eyebrow">JAVIERA PAZ</figcaption>
            </figure>
          </section>
        ) : (
          <section className="services services-preview section" id="servicios" aria-labelledby="services-title">
            <div className="section-heading">
              <div><p className="eyebrow">{t.five}</p><h2 id="services-title">{t.nothing}<br />{t.mine}</h2></div>
              <p>{t.unsure}<br />{t.togetherFirst}</p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => (
                <a href={`#${service.id}`} aria-label={`${t.seeService}: ${service.name}`} className="service" data-service={service.id} key={service.id}>
                  <div className="service-visual">
                    <img className="service-photo" src={`/img/${service.photo}.jpg`} alt={service.alt} width={service.photo === 'DSC02503' ? 1067 : 1280} height="1600" loading="lazy" decoding="async" />
                    <span className="service-image-button">{service.name}</span>
                  </div>
                  <span className="service-number">0{index + 1} {t.startingPoint}</span>
                  <h3>{service.name}</h3>
                  <span className="service-tag">{service.benefit}</span>
                </a>
              ))}
            </div>
            <a className="button" href="#detalles">{t.seeServices} <Icon name="arrow-up-right" /></a>
          </section>
        )}
        {!founder && <AsesoriaDetalles />}
        {founder ? <Questions includeGroove /> : (
          <section className="meet-javi" aria-labelledby="meet-javi-title">
            <div className="meet-javi-inner">
              <img className="meet-javi-portrait" src="/img/DSC02274.jpg" alt={t.smile} width="1280" height="1600" loading="lazy" decoding="async" />
              <div className="meet-javi-copy">
                <p className="eyebrow">{t.about}</p>
                <h2 id="meet-javi-title">{t.meet}<em>Javi.</em></h2>
                <p>{t.bio}</p>
                <p>{t.approach}</p>
                <a className="button" href={t.link("/mi-historia/")}>{t.readStory} <Icon name="arrow-up-right" /></a>
              </div>
              <div className="meet-javi-moments" aria-hidden="true">
                <img src="/img/DSC02278.jpg" alt="" width="1280" height="1600" loading="lazy" decoding="async" />
                <img src="/img/DSC02554.jpg" alt="" width="1280" height="1600" loading="lazy" decoding="async" />
              </div>
            </div>
          </section>
        )}
        <section className="method section" id="metodo" aria-labelledby="method-title">
          <p className="eyebrow">{t.process}</p>
          <h2 id="method-title">{t.listen}<br />{t.build}</h2>
          <div className="method-grid">
            <article><span className="service-number">{t.stepOne}</span><h3>{t.life}</h3><p>{t.routine}</p></article>
            <article><span className="service-number">{t.stepTwo}</span><h3>{t.possibilities}</h3><p>{t.explore}</p></article>
            <article><span className="service-number">{t.stepThree}</span><h3>{t.everyday}</h3><p>{t.outfits}</p></article>
          </div>
          <a className="text-link" href={t.link("/metodo/")}>{t.method} <Icon name="arrow-up-right" /></a>
        </section>
        <section className="contact section" id="contacto" aria-labelledby="contact-title">
          <p className="eyebrow">{t.first}</p>
          <h2 id="contact-title">{t.room}<br />{t.who}<em>{t.today}</em></h2>
          <p>{t.tell}<br />{t.call}</p>
          <a className="button button-free-consultation" href={contactLink(t.callSubject)}>{t.book} <Icon name="arrow-up-right" /></a>
          <p className="contact-note">{t.location}</p>
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
        </section>
        {founder && (
          <section className="groove-band" aria-labelledby="home-groove-title">
            <div className="story-groove section">
              <div className="groove-logo">
                <img src="/img/groove-studios.jpg" alt="GROOVE Studios" width="986" height="1401" loading="lazy" decoding="async" />
              </div>
              <div>
                <p className="eyebrow">{t.creative}</p>
                <h2 id="home-groove-title">{t.create}<em>{t.together}</em></h2>
                <p>{t.gifts}</p>
                <div className="groove-actions">
                  <a className="button" href={grooveInstagram} target="_blank" rel="noopener noreferrer">{t.idea} <Icon /></a>
                  <a className="text-link" href={grooveCatalog} target="_blank" rel="noopener noreferrer">{t.viewCatalog} <Icon /></a>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
