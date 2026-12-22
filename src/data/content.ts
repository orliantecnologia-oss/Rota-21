import cuaderno from '../assets/covers/cuaderno-oracion.webp';
import salmos from '../assets/covers/salmos-dificiles.webp';
import evangelios from '../assets/covers/ruta-evangelios.webp';
import familia from '../assets/covers/preguntas-familia.webp';
import ninos from '../assets/covers/historias-ninos.webp';
import principal from '../assets/covers/ruta21-principal.webp';

export const covers = { principal, cuaderno, salmos, evangelios, familia, ninos };

export type EraId = 'origenes' | 'reino' | 'exilio' | 'jesus' | 'comunidad';

export const eras: { id: EraId; name: string; color: string }[] = [
  { id: 'origenes', name: 'Orígenes', color: '#e0ad52' },
  { id: 'reino', name: 'Reino', color: '#d0703f' },
  { id: 'exilio', name: 'Exilio y retorno', color: '#a8b25a' },
  { id: 'jesus', name: 'Jesús', color: '#4fb3a0' },
  { id: 'comunidad', name: 'Primeras comunidades', color: '#7fa6d9' },
];

export type Session = { n: number; title: string; ref: string; era: EraId };

export const weeks: { name: string; subtitle: string; sessions: Session[] }[] = [
  {
    name: 'Semana 1',
    subtitle: 'Los comienzos',
    sessions: [
      { n: 1, title: 'Un comienzo con dignidad', ref: 'Génesis 1–2', era: 'origenes' },
      { n: 2, title: 'Ruptura y consecuencias', ref: 'Génesis 3–4', era: 'origenes' },
      { n: 3, title: 'Una promesa que camina', ref: 'Génesis 12 y 15', era: 'origenes' },
      { n: 4, title: 'José: daño, espera y reconciliación', ref: 'Génesis 37 y 45', era: 'origenes' },
      { n: 5, title: 'Salir de la esclavitud', ref: 'Éxodo 12–14', era: 'origenes' },
      { n: 6, title: 'Alianza y camino de vida', ref: 'Éxodo 19–20', era: 'origenes' },
      { n: 7, title: 'Entrar, elegir y recordar', ref: 'Josué 1 y 24', era: 'origenes' },
    ],
  },
  {
    name: 'Semana 2',
    subtitle: 'Reino, crisis y esperanza',
    sessions: [
      { n: 8, title: 'Ciclos de crisis', ref: 'Jueces 2 y 21', era: 'reino' },
      { n: 9, title: 'Sabiduría para decisiones comunes', ref: 'Proverbios 3 y 15', era: 'reino' },
      { n: 10, title: 'David: promesa y fragilidad', ref: '1 Samuel 16; 2 Samuel 11–12', era: 'reino' },
      { n: 11, title: 'Salmos para días buenos y malos', ref: 'Salmos 23 y 42', era: 'reino' },
      { n: 12, title: 'Profetas que defienden justicia', ref: 'Isaías 1 y Miqueas 6', era: 'exilio' },
      { n: 13, title: 'Exilio y lamento', ref: 'Lamentaciones 3', era: 'exilio' },
      { n: 14, title: 'Retorno y reconstrucción', ref: 'Esdras 1 y Nehemías 8', era: 'exilio' },
    ],
  },
  {
    name: 'Semana 3',
    subtitle: 'Jesús y la primera comunidad',
    sessions: [
      { n: 15, title: 'Un anuncio que empieza pequeño', ref: 'Lucas 1–2', era: 'jesus' },
      { n: 16, title: 'Historias que abren los ojos', ref: 'Lucas 15', era: 'jesus' },
      { n: 17, title: 'Enseñar con compasión', ref: 'Mateo 5–7', era: 'jesus' },
      { n: 18, title: 'Señales de misericordia', ref: 'Marcos 1–2', era: 'jesus' },
      { n: 19, title: 'La última semana', ref: 'Lucas 22–23', era: 'jesus' },
      { n: 20, title: 'Resurrección y envío', ref: 'Juan 20–21', era: 'jesus' },
      { n: 21, title: 'Comunidad que aprende a vivir', ref: 'Hechos 2 y Romanos 12', era: 'comunidad' },
    ],
  },
];

export const sessions = weeks.flatMap((w) => w.sessions);

export const steps = [
  {
    verb: 'Ubica',
    short: 'la historia en el mapa.',
    text: 'Cada sesión empieza en el mapa: sabes en qué parte de la historia estás antes de leer una sola línea.',
  },
  {
    verb: 'Lee',
    short: 'el pasaje con calma.',
    text: 'Abres tu propia Biblia, en la traducción que ya tienes, y lees el pasaje indicado sin prisa.',
  },
  {
    verb: 'Observa',
    short: 'con 3 preguntas simples.',
    text: 'Tres preguntas sencillas te ayudan a notar lo importante, sin necesidad de estudios previos.',
  },
  {
    verb: 'Responde',
    short: 'por escrito, en minutos.',
    text: 'Escribes una respuesta breve. En pocos minutos, la lectura deja de ser ajena y se vuelve tuya.',
  },
];

export const includes = [
  { icon: 'book', title: '21 sesiones guiadas', text: 'Un PDF de 35 páginas, de Génesis a las primeras comunidades.' },
  { icon: 'map', title: 'Mapa de una página', text: 'Orígenes → reino → exilio y retorno → Jesús → primeras comunidades.' },
  { icon: 'track', title: 'Rastreador de 21 días', text: 'Marcas cada sesión y siempre sabes dónde vas.' },
  { icon: 'cards', title: 'Tarjetas de memoria', text: 'Referencia y pregunta guía para repasar.' },
  { icon: 'print', title: 'Versión imprimible', text: 'Formato A4 y Carta, listo para imprimir.' },
  { icon: 'route', title: 'Tres rutas finales', text: 'Para seguir leyendo después del día 21.' },
];

export type Extra = {
  id: string;
  title: string;
  text: string;
  cover: ImageMetadata;
  core: boolean;
};

export const extras: Extra[] = [
  { id: 'cuaderno', title: 'Cuaderno de oración y gratitud', text: '90 registros guiados.', cover: cuaderno, core: true },
  { id: 'salmos', title: 'Salmos para días difíciles', text: '21 lecturas breves y reflexivas.', cover: salmos, core: true },
  { id: 'evangelios', title: 'Ruta de los Evangelios', text: '12 semanas con orden y contexto.', cover: evangelios, core: true },
  { id: 'familia', title: 'Preguntas en grupo o familia', text: 'Conversaciones sin presión.', cover: familia, core: false },
  { id: 'ninos', title: 'Historias con niños', text: '12 encuentros para conversar.', cover: ninos, core: false },
];

export const faqs = (guaranteeDays: string, supportEmail: string) => [
  { q: '¿Necesito una traducción específica de la Biblia?', a: 'No. Lees las referencias en la Biblia que ya tienes, en tu traducción.' },
  { q: '¿Es un curso en video?', a: 'No. Es un PDF guiado para leer a tu ritmo, 10–15 minutos por sesión.' },
  {
    q: '¿Cómo lo recibo?',
    a: 'Después de aprobarse el pago, recibes el acceso digital en el correo de compra y en el área de miembros. Si pagas en efectivo o por transferencia, el acceso se libera cuando el pago se confirma.',
  },
  { q: '¿Puedo imprimirlo?', a: 'Sí. Incluye versión imprimible A4 / Carta, además del PDF para celular.' },
  { q: '¿Puedo pagar en mi moneda?', a: 'Depende de tu país y de los métodos disponibles. Antes de confirmar verás moneda, métodos y total.' },
  {
    q: '¿Los extras son obligatorios?',
    a: 'No. La Completa incluye los tres extras centrales. Los demás cuestan US$4,90 cada uno y solo se añaden si tú los eliges.',
  },
  { q: '¿Necesito instalar una app?', a: 'No. Es un PDF digital para celular, tablet, computadora o impresión.' },
  { q: '¿Qué pasa si pierdo un día?', a: 'Retomas donde ibas. La ruta está hecha para terminar, no para castigarte.' },
  {
    q: '¿Y si necesito ayuda o un reembolso?',
    a: `Escribe a ${supportEmail} con el correo de compra y el número de pedido. La garantía es de ${guaranteeDays} días, igual que en el checkout.`,
  },
];
