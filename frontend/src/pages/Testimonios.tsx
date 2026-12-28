import { useCopy } from "../i18n/index";
import Icon from "../components/Icon";
import React from "react";
import { Header, Footer } from "../components/Layout";
import { contactLink } from "../data/services";

export default function Testimonios() {
  const t = useCopy();
  const examples = [
    { name: 'Camila', photo: 'DSC02443', service: t.colorimetria, quote: t.camila },
    { name: 'Valentina', photo: 'DSC02566', service: t.armario, quote: t.valentina },
    { name: 'Antonia', photo: 'DSC02390', service: t.integral, quote: t.antonia },
  ];
  return (
    <>
      <a className="skip-link" href="#contenido">{t.skip}</a>
      <Header />
      <main id="contenido" className="testimonials-page">
        <section className="testimonials-intro section" aria-labelledby="testimonials-title">
          <p className="eyebrow">{t.storiesLabel}</p>
          <h1 id="testimonials-title">{t.dressing}<br /><em>{t.feelingYou}</em></h1>
          <p>{t.storiesIntro}</p>
        </section>
        <section className="testimonial-section" aria-label={t.testimonial}>
          <figure className="testimonial-quote section">
            <span className="testimonial-mark" aria-hidden="true">“</span>
            <blockquote>{t.selena}</blockquote>
            <figcaption><strong>Selena Malvenda</strong><span>Viña del Mar</span></figcaption>
          </figure>
        </section>
        <section className="testimonial-examples section" aria-labelledby="testimonial-examples-title">
          <p className="eyebrow">{t.examples}</p>
          <h2 id="testimonial-examples-title">{t.preview}<br />{t.nextStory} <em>{t.stories}</em></h2>
          <p className="testimonial-demo-notice">{t.disclaimer}</p>
          <div className="testimonial-cards">
            {examples.map((example) => (
              <figure className="testimonial-card" key={example.name}>
                <figcaption>
                  <img src={`/img/${example.photo}.jpg`} alt={t.samplePhoto} width="80" height="80" loading="lazy" />
                  <div><strong>{example.name}</strong><span>{example.service}</span><small>{t.fictional}</small></div>
                </figcaption>
                <div className="testimonial-stars" aria-label={t.stars}><span className="star-icons" aria-hidden="true">{[1,2,3,4,5].map((star) => <Icon key={star} name="star" />)}</span><small>{t.sample}</small></div>
                <blockquote>{t.opening}{example.quote}{t.closing}</blockquote>
                <span className="testimonial-demo-tag">{t.sampleLabel}</span>
              </figure>
            ))}
          </div>
        </section>
        <section className="testimonials-next section" aria-labelledby="testimonials-next-title">
          <p className="eyebrow">{t.continuing}</p>
          <h2 id="testimonials-next-title">{t.transformations}<br />{t.coming} <em>{t.soon}</em></h2>
          <p>{t.soonText}</p>
        </section>
        <section className="contact section" aria-labelledby="testimonials-contact-title">
          <p className="eyebrow">{t.nowYou}</p>
          <h2 id="testimonials-contact-title">{t.storyStarts}<br />{t.with} <em>{t.conversationEnd}</em></h2>
          <p>{t.anotherSession}<br />{t.anotherGoals}</p>
          <a className="button button-free-consultation" href={contactLink(t.callSubject)}>{t.book} <Icon name="arrow-up-right" /></a>
          <p className="contact-note">{t.location}</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
