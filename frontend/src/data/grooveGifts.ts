// The model numbers match the order in the Groove Studios catalogue, pages 6–60.
export const models = [
  { id: 1, es: 'Agenda devocional', en: 'Devotional planner', sv: 'Andaktsdagbok' },
  { id: 2, es: 'Diario de gratitud', en: 'Gratitude journal', sv: 'Tacksamhetsdagbok' },
  { id: 3, es: 'Agenda diaria y semanal', en: 'Daily and weekly planner', sv: 'Dag- och veckoplanering' },
  { id: 4, es: 'Diario de introspección', en: 'Self-reflection journal', sv: 'Reflektionsdagbok' },
  { id: 5, es: 'Agenda semanal', en: 'Weekly planner', sv: 'Veckoplanering' },
  { id: 6, es: 'Diario de emociones', en: 'Emotional wellness journal', sv: 'Känslodagbok' },
  { id: 7, es: 'Agenda diaria', en: 'Daily planner', sv: 'Dagsplanering' },
  { id: 8, es: 'Cuaderno de puntos', en: 'Dotted notebook', sv: 'Punktad anteckningsbok' },
  { id: 9, es: 'Cuaderno cuadriculado', en: 'Squared notebook', sv: 'Rutad anteckningsbok' },
  { id: 10, es: 'Cuaderno de líneas', en: 'Lined notebook', sv: 'Linjerad anteckningsbok' },
] as const;

// SEK, excluding shipping. See page 4 of the catalogue.
export const prices = {
  standard: { 80: 219, 100: 289 },
  custom: { 80: 339, 100: 399 },
} as const;

export const giftCopy = {
  es: {
    explore: 'Descubre mi colección', collection: 'La colección', choose: '¿Para quién es?',
    intro: '¿Anota cada plan o guarda sus ideas en papelitos sueltos? Imagina qué le gustaría escribir en la primera página y elige uno de mis diseños. También puede ser para ti.',
    prev: 'Modelos anteriores', next: 'Más modelos', selected: 'Tu elección', inside: 'Ver el catálogo por dentro',
    details: 'Los detalles', title: 'Hazla tuya.', design: 'Diseño', standard: 'Del catálogo', custom: 'Personalizado',
    size: 'Número de hojas', unit: 'hojas', language: 'Idioma del interior',
    standardHint: 'Así lo diseñé para la colección. Si te imaginas su nombre en la portada, elige «Personalizado».',
    customHint: 'Diseño una portada exclusiva para esa persona con su nombre o sus iniciales y sus colores favoritos. Según el modelo, también podemos elegir el anillo, la liga y el interior.',
    shipping: 'Envío aparte. El pedido se confirma con un anticipo del 50 % y el resto se paga antes del envío.',
    contact: 'Consultar disponibilidad', portrait: 'Javi trabajando con recortes en su mesa',
    finish: 'Quiero poner todo mi amor y entregar un buen producto', action: 'HAZ TU PEDIDO YA',
    availability: 'Cupos limitados',
  },
  en: {
    explore: 'Explore my collection', collection: 'The collection', choose: 'Who’s it for?',
    intro: 'Do they plan out every day or jot down ideas on scraps of paper? Picture what they’d write on the first page and pick one of my designs. You can choose one for yourself, too.',
    prev: 'Previous designs', next: 'More designs', selected: 'Your choice', inside: 'Look inside the catalogue',
    details: 'The details', title: 'Make it yours.', design: 'Design', standard: 'As shown', custom: 'Personalised',
    size: 'Number of pages', unit: 'pages', language: 'Language inside',
    standardHint: 'This is my original design. If you can picture their name on the cover, choose “Personalised”.',
    customHint: 'I’ll design a cover just for them with their name or initials and favourite colours. Depending on the model, we can also choose the binding, elastic band and inside pages together.',
    shipping: 'Shipping is extra. A 50% deposit confirms your order. The balance is due before dispatch.',
    contact: 'Check availability', portrait: 'Javi working with cutouts at her desk',
    finish: 'I want to put all my love into making something you’ll treasure', action: 'ORDER NOW',
    availability: 'Limited order slots',
  },
  sv: {
    explore: 'Se min kollektion', collection: 'Kollektionen', choose: 'Vem är den till?',
    intro: 'Planerar personen varje dag i detalj eller hamnar idéerna på små lappar? Föreställ dig vad som skulle stå på första sidan och välj en av mina modeller. Du kan förstås välja en till dig själv också.',
    prev: 'Föregående modeller', next: 'Fler modeller', selected: 'Ditt val', inside: 'Bläddra i katalogen',
    details: 'Detaljerna', title: 'Gör den personlig.', design: 'Design', standard: 'Som i katalogen', custom: 'Personlig design',
    size: 'Antal sidor', unit: 'sidor', language: 'Språk i inlagan',
    standardHint: 'Så här ser min originaldesign ut. Vill du ha ett namn på omslaget? Välj ”Personlig design”.',
    customHint: 'Jag skapar ett unikt omslag med personens namn eller initialer och favoritfärger. Beroende på modell kan vi också välja spiral, resårband och inlaga tillsammans.',
    shipping: 'Frakt tillkommer. Du bekräftar beställningen genom att betala 50 % i förskott. Resten betalar du innan den skickas.',
    contact: 'Fråga om leveranstid', portrait: 'Javi arbetar med urklipp vid sitt skrivbord',
    finish: 'Jag vill lägga all min kärlek på att skapa något du blir glad för', action: 'BESTÄLL NU',
    availability: 'Begränsat antal beställningar',
  },
};
