import { useContext } from 'react';
import { LanguageContext, useCopy } from '../i18n/index';
import { grooveCatalog, grooveInstagram } from '../data/groove';

// Groove Studios catalogue, pages 2–5.
const grooveQuestions = {
  es: {
    heading: 'Asesoría de Imagen',
    design: '¿Qué detalles de mi agenda puedo personalizar?',
    options: 'Puedes poner tu nombre o tus iniciales en la portada y elegir los colores, el anillo, la liga y el interior. Hay opciones en español, inglés y sueco. Los detalles disponibles dependen del modelo.',
    order: '¿Cómo hago y confirmo mi pedido?',
    write: 'Escríbeme por Instagram a',
    payment: 'Con un anticipo del 50 % confirmas tu pedido. El resto se paga antes del envío. Puedes pagar por transferencia bancaria o por Swish si estás en Suecia.',
    shipping: '¿Cuándo se envía mi agenda y cuánto tarda en llegar?',
    dispatch: 'Una vez confirmado el pedido y recibido el pago completo, envío las agendas prediseñadas en 2 a 3 días hábiles. La entrega depende del destino y de la empresa de transporte. El envío se cobra aparte. Si quieres una agenda personalizada, consúltame el plazo por Instagram.',
  },
  en: {
    heading: 'Image consulting',
    design: 'Which parts of my planner can I personalise?',
    options: 'You can add your name or initials to the cover and choose the colours, binding, elastic band and page layout. Planners are available in Spanish, English and Swedish. Options vary by design.',
    order: 'How do I place and confirm my order?',
    write: 'Send me a message on Instagram at',
    payment: 'A 50% deposit confirms your order. The balance is due before dispatch. You can pay by bank transfer or, in Sweden, by Swish.',
    shipping: 'When will my planner ship and how long will delivery take?',
    dispatch: 'Once your order is confirmed and paid in full, I dispatch ready-designed planners within 2–3 working days. Delivery time depends on the carrier and destination. Shipping costs extra. For a personalised planner, message me on Instagram to check the timing.',
  },
  sv: {
    heading: 'Stilrådgivning',
    design: 'Hur kan jag göra min kalender personlig?',
    options: 'Du kan få ditt namn eller dina initialer på omslaget och välja färger, spiral, resårband och inlaga. Kalendern finns på spanska, engelska och svenska. Valmöjligheterna varierar beroende på modell.',
    order: 'Hur beställer och betalar jag?',
    write: 'Skriv till mig på Instagram via',
    payment: 'Du bekräftar beställningen genom att betala 50 % i förskott. Resten betalar du innan jag skickar kalendern. Du kan betala via banköverföring eller med Swish i Sverige.',
    shipping: 'När skickas min kalender och hur lång tid tar leveransen?',
    dispatch: 'För kalendrar med färdig design skickar jag beställningen inom 2–3 arbetsdagar efter att den har bekräftats och betalats i sin helhet. Leveranstiden beror på fraktbolaget och vart paketet ska. Frakt tillkommer. Fråga mig på Instagram om du vill veta hur lång tid en kalender med personlig design tar.',
  },
};

export default function Questions({ includeGroove = false }) {
  const t = useCopy();
  const { language } = useContext(LanguageContext);
  const copy = grooveQuestions[language];
  return (
    <section className={includeGroove ? "services-faq section home-faq" : "services-faq section"} aria-labelledby="services-faq-title">
      <div className="services-faq-heading"><p className="eyebrow">{t.before}</p><h2 id="services-faq-title">{t.questions}<br />{t.clarity} <em>{t.next}</em></h2></div>
      <img className="services-faq-photo" src="/img/DSC02626.jpg" alt={t.consultationNotes} width="1280" height="1600" loading="lazy" decoding="async" />
      <div className="services-faq-list">
        {includeGroove && <h3 className="eyebrow">{copy.heading}</h3>}
        <details><summary>{t.faqChoose}</summary><p>{t.answerChoose}</p></details>
        <details><summary>{t.faqWhere}</summary><p>{t.answerWhere}</p></details>
        <details><summary>{t.faqFull}</summary><p>{t.answerFull}</p></details>
        <details><summary>{t.faqWardrobe}</summary><p>{t.answerWardrobe}</p></details>
        <details><summary>{t.faqBook}</summary><p>{t.answerBook}</p></details>
        {includeGroove && <>
          <h3 className="eyebrow">Groove Studios</h3>
          <details><summary>{copy.design}</summary><p>{copy.options} <a href={grooveCatalog} target="_blank" rel="noopener noreferrer">{t.viewCatalog} ↗</a></p></details>
          <details><summary>{copy.order}</summary><p>{copy.write} <a href={grooveInstagram} target="_blank" rel="noopener noreferrer">@studiosgroove</a>. {copy.payment}</p></details>
          <details><summary>{copy.shipping}</summary><p>{copy.dispatch}</p></details>
        </>}
      </div>
    </section>
  );
}
