import { useContext } from 'react';
import { Header } from '../components/Layout';
import Icon from '../components/Icon';
import GrooveGifts from '../components/GrooveGifts';
import { giftCopy } from '../data/grooveGifts';
import { grooveCatalog, grooveInstagram } from '../data/groove';
import { LanguageContext, useCopy } from '../i18n/index';

const copy = {
  es: {
    label: 'Creaciones de Javi',
    title: 'Un regalo con',
    emphasis: 'historia.',
    text: 'Soy Javi. Me encanta cuando alguien abre un regalo y dice «¡esto es tan yo!». Por eso diseñé esta colección de agendas, diarios y cuadernos. Tú me cuentas qué hace única a esa persona y, si eliges personalizarlo, diseño una portada solo para ella.',
  },
  en: {
    label: 'Created by Javi',
    title: 'A gift with',
    emphasis: 'a story.',
    text: 'I’m Javi. I love watching someone unwrap a gift and say, “This is so me!” That’s why I designed this collection of planners, journals and notebooks. Tell me what makes them special and I can design a personalised cover just for them.',
  },
  sv: {
    label: 'Skapat av Javi',
    title: 'En present med',
    emphasis: 'en historia.',
    text: 'Jag heter Javi. Jag älskar när någon öppnar ett paket och säger ”Det här är så jag!” Därför har jag tagit fram en kollektion med kalendrar, dagböcker och anteckningsböcker. Berätta vad som gör personen unik så låter jag det synas på omslaget.',
  },
};

export default function Groove() {
  const t = useCopy();
  const { language } = useContext(LanguageContext);
  const studio = copy[language];

  return (
    <div className="studio">
      <a className="skip-link" href="#contenido">{t.skip}</a>
      <Header groove />
      <main id="contenido">
        <section className="section studio-hero">
          <div className="studio-copy">
            <p className="eyebrow">{studio.label}</p>
            <h1>{studio.title}<br /><em>{studio.emphasis}</em></h1>
            <p className="studio-intro">{studio.text}</p>
            <div className="studio-actions">
              <a href="#coleccion">{giftCopy[language].explore} <Icon name="arrow-down" /></a>
              <a href={grooveCatalog} target="_blank" rel="noopener noreferrer">{t.viewCatalog} <Icon /></a>
            </div>
          </div>
          <div className="studio-print">
            <div className="groove-logo">
              <img src="/img/groove-studios.jpg" alt="Groove Studios" width="986" height="1401" fetchPriority="high" />
            </div>
          </div>
        </section>
        <GrooveGifts />
      </main>
      <footer>
        <div className="section studio-footer">
          <a href={t.link(import.meta.env.BASE_URL)}><Icon name="arrow-left" /> La Javi Paz</a>
          <span>© 2027 Groove Studios</span>
          <a href={grooveInstagram} target="_blank" rel="noopener noreferrer">@studiosgroove <Icon /></a>
        </div>
      </footer>
    </div>
  );
}
