import Questions from "../components/Questions";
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
        <Questions />
    </>
  );
}
