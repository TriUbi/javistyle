import { useContext, useRef, useState } from 'react';
import { grooveCatalog, grooveInstagram } from '../data/groove';
import { giftCopy, models, prices } from '../data/grooveGifts';
import { LanguageContext, languages, type Language } from '../i18n/index';
import Icon from './Icon';

function Message({ text }: { text: string }) {
  const { language } = useContext(LanguageContext);
  const t = giftCopy[language];
  const [status, setStatus] = useState<'copy' | 'copied' | 'manual'>('copy');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }

  return (
    <div className="gift-message">
      <p>{text}</p>
      <button type="button" onClick={copy} aria-live="polite">{t[status]}</button>
    </div>
  );
}

export default function GrooveGifts() {
  const { language } = useContext(LanguageContext);
  const t = giftCopy[language];
  const gallery = useRef<HTMLDivElement>(null);
  const [model, setModel] = useState<typeof models[number]>(models[0]);
  const [design, setDesign] = useState<keyof typeof prices>('standard');
  const [size, setSize] = useState<80 | 100>(80);
  const [inside, setInside] = useState<Language>();
  const price = prices[design][size];
  const title = `Nº ${model.id} · ${model[language]}`;
  const message = `${t.hello} ${title}. ${t.design}: ${t[design]}, ${size} ${t.unit}. ${t.language}: ${languages[inside ?? language]}. ${t.ask}`;

  function move(direction: number) {
    const row = gallery.current;
    if (!row) return;
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    row.scrollBy({ left: direction * step * Math.max(1, Math.round(row.clientWidth / step)) });
  }

  return <>
    <section id="coleccion" className="gift-collection" aria-labelledby="collection-title">
      <div className="section">
        <p className="eyebrow">01 / {t.collection}</p>
        <div className="gift-row">
          <h2 id="collection-title">{t.choose}</h2>
          <div className="gift-arrows">
            <button type="button" aria-label={t.prev} onClick={() => move(-1)}><Icon name="arrow-left" /></button>
            <button type="button" aria-label={t.next} onClick={() => move(1)}><Icon name="arrow-left" /></button>
          </div>
        </div>
        <p className="gift-intro">{t.intro}</p>
        <div className="gift-gallery" ref={gallery}>
          {models.map(item => (
            <button type="button" key={item.id} aria-pressed={model.id === item.id} onClick={() => setModel(item)}>
              <img src={`/img/groove-covers/${item.id}.jpg`} width="540" height="767" alt="" loading="lazy" />
              <span>Nº {item.id} {model.id === item.id && <b aria-hidden="true">✓</b>}</span>
              {item[language]}
            </button>
          ))}
        </div>
        <div className="gift-row">
          <a href="#detalles">{t.selected} · {title} <Icon name="arrow-down" /></a>
          <a href={grooveCatalog} target="_blank" rel="noopener noreferrer">{t.inside} <Icon /></a>
        </div>
      </div>
    </section>
    <section className="gift-details section" id="detalles" aria-labelledby="details-title">
      <div className="gift-preview">
        <img src={`/img/groove-covers/${model.id}.jpg`} alt={title} width="540" height="767" loading="lazy" />
      </div>
      <div>
        <p className="eyebrow">02 / {t.details}</p>
        <h2 id="details-title">{t.title}</h2>
        <p className="gift-model" aria-live="polite">{title}</p>
        <fieldset>
          <legend>{t.design}</legend>
          {(['standard', 'custom'] as const).map(value => (
            <button type="button" key={value} aria-pressed={design === value} onClick={() => setDesign(value)}>{t[value]}</button>
          ))}
        </fieldset>
        <p className="gift-hint">{design === 'standard' ? t.standardHint : t.customHint}</p>
        <fieldset>
          <legend>{t.size}</legend>
          {([80, 100] as const).map(value => (
            <button type="button" key={value} aria-pressed={size === value} onClick={() => setSize(value)}>{value}</button>
          ))}
        </fieldset>
        <fieldset>
          <legend>{t.language}</legend>
          {(Object.keys(languages) as Language[]).map(code => (
            <button type="button" key={code} lang={code} aria-pressed={(inside ?? language) === code} onClick={() => setInside(code)}>{languages[code]}</button>
          ))}
        </fieldset>
        <div className="gift-row gift-price">
          <strong aria-live="polite">{price} kr</strong>
          <a href="#mensaje">{t.contact} <Icon name="arrow-down" /></a>
        </div>
        <p className="gift-hint">{t.shipping}</p>
      </div>
    </section>
    <section id="mensaje" className="gift-contact" aria-labelledby="message-title">
      <div className="section">
        <p className="eyebrow">03 / {t.availability}</p>
        <h2 id="message-title">{t.finish}</h2>
        <p className="gift-intro">{t.explain}</p>
        <Message key={message} text={message} />
        <a href={grooveInstagram} target="_blank" rel="noopener noreferrer">{t.action} <Icon /></a>
      </div>
    </section>
  </>;
}
