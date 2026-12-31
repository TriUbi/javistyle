import { useCopy } from "../i18n/index";
import Icon from "../components/Icon";
import React from "react";
import { Header, Footer } from "../components/Layout";
import { contactLink } from "../data/services";

export default function Metodo() {
  const t = useCopy();
  const steps = [
    { id: 'conversacion', title: t.conversation, description: t.conversationText, photo: 'DSC02261', alt: t.clientTalkAlt, detail: t.conversationDetail },
    { id: 'analisis', title: t.analysis, description: t.analysisText, photo: 'DSC02704', alt: t.measuring, detail: t.analysisDetail },
    { id: 'construccion', title: t.creation, description: t.creationText, photo: 'DSC02830', alt: t.sketches, detail: t.creationDetail },
  ];
  return (
    <>
      <a className="skip-link" href="#contenido">{t.skip}</a>
      <Header />
      <main id="contenido" className="method-page">
        <section className="method-page-intro section" aria-labelledby="method-page-title">
          <div>
            <p className="eyebrow">{t.methodLabel}</p>
            <h1 id="method-page-title">{t.threeSteps}<br />{t.revealing} <em>{t.image}</em></h1>
            <p className="method-page-lead">{t.gentle}</p>
            <p>{t.methodIntro}</p>
            <a className="button" href="#conversacion">{t.seeProcess} <Icon name="arrow-down" /></a>
          </div>
          <img src="/img/DSC02723.jpg" alt={t.inspiration} width="1067" height="1600" fetchPriority="high" />
        </section>
        <nav className="method-page-nav section" aria-label={t.methodSteps}>
          {steps.map((step, index) => <a href={`#${step.id}`} key={step.id} style={{ '--button-photo': `url("/img/${step.photo}.jpg")` }}><span>0{index + 1}</span>{step.title}<Icon name="arrow-down" /></a>)}
        </nav>
        <div className="section method-page-steps">
          {steps.map((step, index) => (
            <section className="method-page-step" id={step.id} key={step.id} aria-labelledby={`${step.id}-title`}>
              <div className="method-page-step-copy">
                <p className="eyebrow">{t.step}{index + 1}</p>
                <h2 id={`${step.id}-title`}>{step.title}</h2>
                <p className="method-step-description">{step.description}</p>
                <p className="method-step-detail">{step.detail}</p>
              </div>
              <img src={`/img/${step.photo}.jpg`} alt={step.alt} width={step.photo === 'DSC02704' ? 1280 : 1600} height={step.photo === 'DSC02704' ? 1600 : 1067} loading="lazy" decoding="async" />
            </section>
          ))}
        </div>
        <section className="method-tools" aria-labelledby="method-tools-title">
          <div className="section">
            <p className="eyebrow">{t.closer}</p>
            <h2 id="method-tools-title">{t.tools}<br /><em>{t.individuality}</em></h2>
            <p>{t.observe}</p>
            <div className="method-tools-photos">
              <figure><img src="/img/DSC02643.jpg" alt={t.tape} width="1280" height="1600" loading="lazy" decoding="async" /><figcaption>{t.proportions}</figcaption></figure>
              <figure><img src="/img/DSC02494.jpg" alt={t.swatches} width="1067" height="1600" loading="lazy" decoding="async" /><figcaption>{t.personalPalette}</figcaption></figure>
              <figure><img src="/img/DSC02401.jpg" alt={t.earringAlt} width="1280" height="1600" loading="lazy" decoding="async" /><figcaption>{t.faceDetails}</figcaption></figure>
            </div>
          </div>
        </section>
        <section className="contact section" aria-labelledby="method-contact-title">
          <p className="eyebrow">{t.hear}</p>
          <h2 id="method-contact-title">{t.firstStep}<br />{t.article} <em>{t.conversationEnd}</em></h2>
          <p>{t.introSession}<br />{t.goals}</p>
          <a className="button button-free-consultation" href={contactLink(t.callSubject)}>{t.book} <Icon name="arrow-up-right" /></a>
          <p className="contact-note">{t.location}</p>
          <a className="text-link" href={t.link("/asesoria/#servicios")}>{t.viewOptions} <Icon name="arrow-up-right" /></a>
        </section>
      </main>
      <Footer />
    </>
  );
}
