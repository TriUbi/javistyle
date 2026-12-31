import { useCopy } from "../i18n/index";
import Icon from "../components/Icon";
import React from "react";
import { getServices, contactLink } from "../data/services";

export default function AsesoriaDetalles() {
  const t = useCopy();
  const services = getServices(t);
  React.useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
        <div className="section services-details" id="detalles">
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
    </>
  );
}
