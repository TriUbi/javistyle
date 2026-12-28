import Icon from "../components/Icon";
import React from "react";
import HeroSlideshow from "../components/HeroSlideshow";
import { Header, Footer } from "../components/Layout";

import { services, email, contactLink } from "../data/services";

import { grooveCatalog, grooveInstagram } from "../data/groove";

export default function App({ founder = false }: { founder?: boolean }) {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header overlay founder={founder} />
      <main id="contenido">
        <section className={founder ? "hero founder-hero" : "hero"} id="inicio" aria-labelledby="hero-title">
          <HeroSlideshow founder={founder} />
          {founder ? (
            <div className="hero-copy">
              <p className="eyebrow">FUNDADORA &amp; EMPRENDEDORA</p>
              <h1 id="hero-title">La Javi <em>Paz</em></h1>
              <p className="intro">Soy una mujer creativa, didacta y comunicativa. No me encierro en un solo rol. Siempre estoy creando y todo lo que hago, lo hago con pasión.</p>
              <a className="discover-projects" href="#emprendimientos">Conoce mis emprendimientos <Icon name="arrow-down" /></a>
            </div>
          ) : (
            <div className="hero-copy">
              <p className="eyebrow">ASESORÍA DE IMAGEN · ESTOCOLMO Y ONLINE</p>
              <h1 id="hero-title">Vuelve a<br />sentirte <em>tú.</em></h1>
              <p className="intro">¿Tu imagen ya no refleja quién eres hoy? Te acompaño a descubrir los colores, las prendas y los detalles que te representan, para vestirte con intención y sentirte más segura en tu día a día.</p>
              <a className="button" href="#contacto">Quiero encontrar mi estilo <Icon name="arrow-up-right" /></a>
              <p className="hero-note">Empecemos con una conversación gratuita de 30 minutos.</p>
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
              <h2 id="philosophy-title">Fundadora de:</h2>
              <p className="project-prompt">¿Qué quieres descubrir?</p>
              <div className="project-cards">
                <div className="project-card groove-card">
                  <a className="groove-catalog" href={grooveCatalog} target="_blank" rel="noopener noreferrer">
                    <div className="groove-logo"><img src="/img/groove-studios.jpg" alt="GROOVE Studios" width="986" height="1401" loading="lazy" /></div>
                    <small>Catálogo <Icon /></small>
                  </a>
                  <a className="groove-instagram" href={grooveInstagram} target="_blank" rel="noopener noreferrer" aria-label="GROOVE Studios en Instagram">
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                </div>
                <a className="project-card" href="/asesoria/">
                  <span>Asesoría de Imagen</span>
                  <small>Ver proyecto <Icon /></small>
                </a>
              </div>
            </div>
          ) : (
            <div className="philosophy-content">
              <p className="eyebrow">UNA MIRADA MÁS PERSONAL</p>
              <h2 id="philosophy-title">No necesitas ser otra persona.<br />Necesitas reconocerte en lo que llevas.</h2>
              <hr className="philosophy-divider" />
              <p className="philosophy-description">Tu vida cambia. Tu imagen también puede acompañarte. Partimos de quién eres, de lo que te gusta y de cómo quieres sentirte para construir un estilo que tenga sentido para ti.</p>
              <a className="philosophy-link" href="#contacto">ENCUENTRA TU PUNTO DE PARTIDA <Icon name="arrow-up-right" /></a>
            </div>
          )}
        </section>
        {founder ? (
          <section className="founder-quote section" aria-label="En palabras de Javi">
            <img src="/img/DSC02875.jpg" alt="Javiera Paz mirando a cámara con los brazos cruzados" width="1280" height="1600" loading="lazy" decoding="async" />
            <figure>
              <blockquote>
                «No me gusta encasillarme en un solo rol. Mi creatividad me lleva a explorar caminos distintos y, cuando un proyecto me apasiona, <em>doy lo mejor de mí en cada detalle.</em>»
              </blockquote>
              <figcaption className="eyebrow">JAVIERA PAZ</figcaption>
            </figure>
          </section>
        ) : (
          <section className="services services-preview section" id="servicios" aria-labelledby="services-title">
            <div className="section-heading">
              <div><p className="eyebrow">CINCO FORMAS DE EMPEZAR</p><h2 id="services-title">De «no sé qué ponerme»<br />a «esto se siente mío».</h2></div>
              <p>No tienes que saber qué necesitas.<br />Lo descubrimos en la primera conversación.</p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => (
                <article className="service" data-service={service.id} key={service.id}>
                  <div className="service-visual">
                    <img className="service-photo" src={`/img/${service.photo}.jpg`} alt={service.alt} width={service.photo === 'DSC02503' ? 1067 : 1280} height="1600" loading="lazy" decoding="async" />
                    {service.id !== 'colorimetria' && (
                      <a className="service-image-button" href={`/servicios/#${service.id}`} aria-label={`Descubrir ${service.name}`}>{service.name}</a>
                    )}
                  </div>
                  <span className="service-number">0{index + 1} / TU PUNTO DE PARTIDA</span>
                  <h3>{service.name}</h3>
                  <span className="service-tag">{service.benefit}</span>
                </article>
              ))}
            </div>
            <a className="button" href="/servicios/">Explora los servicios <Icon name="arrow-up-right" /></a>
          </section>
        )}
        <section className="meet-javi" aria-labelledby="meet-javi-title">
          <div className="meet-javi-inner">
            <img className="meet-javi-portrait" src="/img/DSC02274.jpg" alt="Javiera Paz sonriendo durante una asesoría de imagen" width="1280" height="1600" loading="lazy" decoding="async" />
            <div className="meet-javi-copy">
              <p className="eyebrow">LA PERSONA DETRÁS DE LA JAVI PAZ</p>
              <h2 id="meet-javi-title">Conoce a <em>Javi.</em></h2>
              <p>Soy Javiera, chilena y hoy en Suecia. Al cambiar de país, también cambió la manera en que me veía. Volver a reconocerme fue el comienzo de mi camino en la asesoría de imagen.</p>
              <p>Por eso, antes de hablar de colores o prendas, quiero conocerte. Entender tu historia, tu momento y lo que te hace sentir tú. Desde ahí construimos un estilo que te acompañe.</p>
              <a className="button" href="/mi-historia/">Descubre mi historia <Icon name="arrow-up-right" /></a>
            </div>
            <div className="meet-javi-moments" aria-hidden="true">
              <img src="/img/DSC02278.jpg" alt="" width="1280" height="1600" loading="lazy" decoding="async" />
              <img src="/img/DSC02554.jpg" alt="" width="1280" height="1600" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>
        <section className="method section" id="metodo" aria-labelledby="method-title">
          <p className="eyebrow">ASÍ VAMOS A TRABAJAR</p>
          <h2 id="method-title">Primero te escucho.<br />Después construimos tu estilo.</h2>
          <div className="method-grid">
            <article><span className="service-number">01 / CONVERSAMOS</span><h3>Tu vida, antes que tu ropa.</h3><p>Hablamos de tu rutina, de lo que te gusta y de lo que hoy no te representa. Ese es nuestro punto de partida.</p></article>
            <article><span className="service-number">02 / DESCUBRIMOS</span><h3>Entiende tus posibilidades.</h3><p>Según el servicio que elijas, exploramos tus colores, proporciones, rasgos o armario. Cada decisión tiene una razón que puedes comprender.</p></article>
            <article><span className="service-number">03 / LO LLEVAMOS A TU DÍA A DÍA</span><h3>Un estilo que puedes vivir.</h3><p>Traducimos lo que descubrimos en elecciones concretas de prendas, combinaciones y detalles. Para que sepas cómo seguir al terminar la asesoría.</p></article>
          </div>
          <a className="text-link" href="/metodo/">Conoce el método de Javi <Icon name="arrow-up-right" /></a>
        </section>
        <section className="contact section" id="contacto" aria-labelledby="contact-title">
          <p className="eyebrow">TU PRIMER PASO EMPIEZA AQUÍ</p>
          <h2 id="contact-title">Hagamos espacio<br />para quien eres <em>hoy.</em></h2>
          <p>Cuéntame qué te gustaría cambiar y cómo quieres sentirte.<br />En una conversación inicial gratuita de 30 minutos, exploramos qué asesoría encaja contigo.</p>
          <a className="button button-free-consultation" href={contactLink('Quiero solicitar mi conversación inicial de 30 minutos')}>Solicitar mi conversación gratuita <Icon name="arrow-up-right" /></a>
          <p className="contact-note">Presencial en Estocolmo · Online desde donde estés</p>
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
        </section>
        {founder && (
          <section className="groove-band" aria-labelledby="home-groove-title">
            <div className="story-groove section">
              <div className="groove-logo">
                <img src="/img/groove-studios.jpg" alt="GROOVE Studios" width="986" height="1401" loading="lazy" decoding="async" />
              </div>
              <div>
                <p className="eyebrow">GROOVE STUDIOS · MI LADO CREATIVO</p>
                <h2 id="home-groove-title">¿Qué tal si creamos algo <em>juntos?</em></h2>
                <p>Me encanta cuando alguien me dice «esto es tan de ella». Por eso, antes de diseñar un regalo, quiero saber a quién se lo vas a dar. Cuéntame una anécdota, una frase que repite o ese chiste que solo ustedes entienden. Yo me encargo de darle forma.</p>
                <div className="groove-actions">
                  <a className="button" href={grooveInstagram} target="_blank" rel="noopener noreferrer">Cuéntame tu idea <Icon /></a>
                  <a className="text-link" href={grooveCatalog} target="_blank" rel="noopener noreferrer">Ver catálogo <Icon /></a>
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
