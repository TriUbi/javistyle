import { useCopy } from "../i18n/index";
import GrooveNotice from "../components/GrooveNotice";
import Icon from "../components/Icon";
import React from "react";
import { Header, Footer } from "../components/Layout";
import { getServices, contactLink } from "../data/services";

export default function Servicios() {
  const t = useCopy();
  const services = getServices(t);
  React.useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenido">{t.skip}</a>
      <Header />
      <main id="contenido" className="services-page">
        <section className="services-intro section" aria-labelledby="services-page-title">
          <p className="eyebrow">{t.stockholm}</p>
          <h1 id="services-page-title">{t.grooveFounder}<br />&amp; <em>{t.stylist}</em></h1>
          <p>{t.unlock}</p>
          <div className="services-hero-collage">
            <img src="/img/DSC02261.jpg" alt={t.clientTalk} width="1600" height="1066" fetchPriority="high" />
            <img src="/img/DSC02554.jpg" alt={t.clientSmile} width="1280" height="1600" />
            <img src="/img/DSC02390.jpg" alt={t.clientMirror} width="1280" height="1600" />
          </div>
          <a className="button" href="#asesorias">{t.browse} <Icon name="arrow-down" /></a>
        </section>
        <section className="services-belief" aria-labelledby="services-belief-title">
          <p className="eyebrow">{t.reflect}</p>
          <h2 id="services-belief-title">{t.styleIdentity}<br />{t.feelHome} <em>{t.atHome}</em></h2>
          <p>{t.nextChapter}</p>
        </section>
        <section className="services-approach section" aria-labelledby="services-approach-title">
          <img src="/img/DSC02364.jpg" alt={t.accessories} width="1280" height="1600" loading="lazy" decoding="async" />
          <div>
            <p className="eyebrow">{t.personalApproach}</p>
            <h2 id="services-approach-title">{t.storyFirst}<br />{t.then} <em>{t.yourStyle}</em></h2>
            <p>{t.myPath}</p>
            <p>{t.startListening}</p>
            <a className="text-link" href={t.link("/mi-historia/")}>{t.meetJavi} <Icon name="arrow-up-right" /></a>
          </div>
        </section>
        <section className="services-selector section" id="asesorias" aria-labelledby="services-selector-title">
          <p className="eyebrow">{t.findStart}</p>
          <h2 id="services-selector-title">{t.needs} <em>{t.todayQuestion}</em></h2>
          <p>{t.focus}</p>
          <nav className="services-index" aria-label={t.browseLabel}>
            {services.map((service, index) => <a key={service.id} href={`#${service.id}`}><span>0{index + 1}</span>{service.name}<Icon name="arrow-down" /></a>)}
          </nav>
        </section>
        <div className="section services-details">
          {services.map((service, index) => (
            <section className="service-detail" key={service.id} id={service.id} aria-labelledby={`${service.id}-title`}>
              <img className="service-detail-photo" src={`/img/${service.photo}.jpg`} alt={service.alt} width={service.photo === 'DSC02503' ? 1067 : 1280} height="1600" loading="lazy" decoding="async" />
              <div className="service-detail-copy">
                <p className="eyebrow">0{index + 1} {t.startingPoint}</p>
                <h2 id={`${service.id}-title`}>{service.name}</h2>
                <p className="service-detail-need">{service.need}</p>
                <h3 className="service-copy-label">{t.transformation}</h3>
                <p>{service.description}</p>
                <h3 className="service-copy-label">{t.feeling}</h3>
                <p className="service-detail-benefit">{service.benefit}</p>
                <a className="button" data-service-id={service.id} href={contactLink(service.subject)}>{t.getStarted} <Icon name="arrow-up-right" /></a>
              </div>
            </section>
          ))}
        </div>
        <section className="services-process section" aria-labelledby="services-process-title">
          <p className="eyebrow">{t.steps}</p>
          <h2 id="services-process-title">{t.talkDiscover}<br /><em>{t.shape}</em></h2>
          <div className="method-grid">
            <article><span className="service-number">{t.talkStep}</span><h3>{t.youFirst}</h3><p>{t.learn}</p></article>
            <article><span className="service-number">{t.analysisStep}</span><h3>{t.individual}</h3><p>{t.analyse}</p></article>
            <article><span className="service-number">{t.practiceStep}</span><h3>{t.daily}</h3><p>{t.palette}</p></article>
          </div>
          <a className="text-link" href={t.link("/metodo/")}>{t.discoverMethod} <Icon name="arrow-up-right" /></a>
        </section>
        <section className="services-faq section" aria-labelledby="services-faq-title">
          <div className="services-faq-heading"><p className="eyebrow">{t.before}</p><h2 id="services-faq-title">{t.questions}<br />{t.clarity} <em>{t.next}</em></h2></div>
          <img className="services-faq-photo" src="/img/DSC02626.jpg" alt={t.consultationNotes} width="1280" height="1600" loading="lazy" decoding="async" />
          <div className="services-faq-list">
            <details><summary>{t.faqChoose}</summary><p>{t.answerChoose}</p></details>
            <details><summary>{t.faqWhere}</summary><p>{t.answerWhere}</p></details>
            <details><summary>{t.faqFull}</summary><p>{t.answerFull}</p></details>
            <details><summary>{t.faqWardrobe}</summary><p>{t.answerWardrobe}</p></details>
            <details><summary>{t.faqBook}</summary><p>{t.answerBook}</p></details>
          </div>
        </section>
        <section className="services-help" aria-labelledby="services-help-title">
          <p className="eyebrow">{t.decide}</p>
          <h2 id="services-help-title">{t.whereStart} <em>{t.beginQuestion}</em></h2>
          <p>{t.decideCall}</p>
          <a className="button button-free-consultation" href={contactLink(t.callSubject)}>{t.talkStyle} <Icon name="arrow-up-right" /></a>
          <p className="services-help-note">{t.location}</p>
        </section>
      </main>
      <Footer />
      <GrooveNotice />
    </>
  );
}
