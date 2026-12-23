import cuaderno from '../assets/covers/caderno-oracao.webp';
import salmos from '../assets/covers/salmos-dias-dificeis.webp';
import evangelios from '../assets/covers/rota-evangelhos.webp';
import familia from '../assets/covers/perguntas-familia.webp';
import ninos from '../assets/covers/historias-criancas.webp';
import memorize from '../assets/covers/memorize-versiculos.webp';
import principal from '../assets/covers/rota21-principal.webp';

export const covers = { principal, cuaderno, salmos, evangelios, familia, ninos };

export type EraId = 'origenes' | 'reino' | 'exilio' | 'jesus' | 'comunidad';

export const eras: { id: EraId; name: string; color: string }[] = [
  { id: 'origenes', name: 'Origens', color: '#e0ad52' },
  { id: 'reino', name: 'Reino', color: '#d0703f' },
  { id: 'exilio', name: 'Exílio e retorno', color: '#a8b25a' },
  { id: 'jesus', name: 'Jesus', color: '#4fb3a0' },
  { id: 'comunidad', name: 'Primeiras comunidades', color: '#7fa6d9' },
];

export type Session = { n: number; title: string; ref: string; era: EraId };

export const weeks: { name: string; subtitle: string; sessions: Session[] }[] = [
  {
    name: 'Semana 1',
    subtitle: 'Os começos',
    sessions: [
      { n: 1, title: 'Um começo com dignidade', ref: 'Gênesis 1–2', era: 'origenes' },
      { n: 2, title: 'Ruptura e consequências', ref: 'Gênesis 3–4', era: 'origenes' },
      { n: 3, title: 'Uma promessa que caminha', ref: 'Gênesis 12 e 15', era: 'origenes' },
      { n: 4, title: 'José: ferida, espera e reconciliação', ref: 'Gênesis 37 e 45', era: 'origenes' },
      { n: 5, title: 'Sair da escravidão', ref: 'Êxodo 12–14', era: 'origenes' },
      { n: 6, title: 'Aliança e caminho de vida', ref: 'Êxodo 19–20', era: 'origenes' },
      { n: 7, title: 'Entrar, escolher e lembrar', ref: 'Josué 1 e 24', era: 'origenes' },
    ],
  },
  {
    name: 'Semana 2',
    subtitle: 'Reino, crise e esperança',
    sessions: [
      { n: 8, title: 'Ciclos de crise', ref: 'Juízes 2 e 21', era: 'reino' },
      { n: 9, title: 'Sabedoria para as decisões do dia a dia', ref: 'Provérbios 3 e 15', era: 'reino' },
      { n: 10, title: 'Davi: promessa e fragilidade', ref: '1 Samuel 16; 2 Samuel 11–12', era: 'reino' },
      { n: 11, title: 'Salmos para dias bons e ruins', ref: 'Salmos 23 e 42', era: 'reino' },
      { n: 12, title: 'Profetas que defendem a justiça', ref: 'Isaías 1 e Miqueias 6', era: 'exilio' },
      { n: 13, title: 'Exílio e lamento', ref: 'Lamentações 3', era: 'exilio' },
      { n: 14, title: 'Retorno e reconstrução', ref: 'Esdras 1 e Neemias 8', era: 'exilio' },
    ],
  },
  {
    name: 'Semana 3',
    subtitle: 'Jesus e a primeira comunidade',
    sessions: [
      { n: 15, title: 'Um anúncio que começa pequeno', ref: 'Lucas 1–2', era: 'jesus' },
      { n: 16, title: 'Histórias que abrem os olhos', ref: 'Lucas 15', era: 'jesus' },
      { n: 17, title: 'Ensinar com compaixão', ref: 'Mateus 5–7', era: 'jesus' },
      { n: 18, title: 'Sinais de misericórdia', ref: 'Marcos 1–2', era: 'jesus' },
      { n: 19, title: 'A última semana', ref: 'Lucas 22–23', era: 'jesus' },
      { n: 20, title: 'Ressurreição e envio', ref: 'João 20–21', era: 'jesus' },
      { n: 21, title: 'Uma comunidade que aprende a viver', ref: 'Atos 2 e Romanos 12', era: 'comunidad' },
    ],
  },
];

export const sessions = weeks.flatMap((w) => w.sessions);

export const steps = [
  {
    verb: 'Localize',
    short: 'a história no mapa.',
    text: 'Toda sessão começa no mapa: você sabe em que ponto da história está antes de ler a primeira linha.',
  },
  {
    verb: 'Leia',
    short: 'a passagem com calma.',
    text: 'Você abre a sua própria Bíblia, na tradução que já tem, e lê a passagem indicada sem pressa.',
  },
  {
    verb: 'Observe',
    short: 'com 3 perguntas de observação.',
    text: 'Três perguntas de observação mostram o que importa no texto, sem exigir nenhum estudo prévio.',
  },
  {
    verb: 'Responda',
    short: 'a pergunta-guia por escrito.',
    text: 'Você escreve uma resposta curta para a pergunta-guia da sessão e fixa o que leu com as suas próprias palavras.',
  },
];

export const includes = [
  { icon: 'book', title: '21 sessões guiadas', text: 'Um PDF de 25 páginas, de Gênesis às primeiras comunidades.' },
  { icon: 'clock', title: '10–15 minutos por sessão', text: 'Cabe na rotina: uma sessão curta por vez, no seu ritmo.' },
  { icon: 'map', title: 'Um método em 4 passos', text: 'Localize · Leia · Observe · Responda, em todas as sessões.' },
  { icon: 'bible', title: 'Na sua própria Bíblia', text: 'Cada sessão indica o trecho para ler, em qualquer tradução.' },
  { icon: 'spark', title: 'Pergunta-guia em cada sessão', text: 'Você responde por escrito e fixa o que leu com as suas palavras.' },
  { icon: 'device', title: 'Celular, tablet ou computador', text: 'Abra o PDF em qualquer tela, sem instalar aplicativo.' },
];

export type Extra = {
  id: string;
  title: string;
  text: string;
  cover: ImageMetadata;
  core: boolean;
};

export const extras: Extra[] = [
  { id: 'cuaderno', title: 'Caderno de oração e gratidão', text: '90 registros guiados.', cover: cuaderno, core: true },
  { id: 'salmos', title: 'Salmos para dias difíceis', text: '21 leituras curtas e reflexivas.', cover: salmos, core: true },
  { id: 'evangelios', title: 'Rota dos Evangelhos', text: '12 semanas com ordem e contexto.', cover: evangelios, core: true },
  { id: 'familia', title: 'Perguntas para ler em grupo ou em família', text: 'Conversas sem pressão.', cover: familia, core: false },
  { id: 'ninos', title: 'Histórias para conversar com crianças', text: '12 encontros para conversar.', cover: ninos, core: false },
  { id: 'memorize', title: 'Memorize Versículos', text: 'Para guardar a Palavra no coração.', cover: memorize, core: false },
];

export const faqs = (o: { guaranteeDays: number; supportEmail: string; supportResponse: string; extra: string; upgrade: string }) => [
  { q: 'É um livro físico?', a: 'Não. A Rota 21 é um guia digital em PDF. Nenhum livro físico é enviado; as imagens desta página ilustram o conteúdo digital.' },
  { q: 'Preciso de uma tradução específica da Bíblia?', a: 'Não. Você lê as referências na Bíblia que já tem, em qualquer tradução.' },
  { q: 'É um curso em vídeo?', a: 'Não. É um PDF guiado para ler no seu ritmo, com 10–15 minutos por sessão.' },
  {
    q: 'Como recebo o acesso?',
    a: 'Assim que a Cakto aprova o pagamento, você recebe o acesso no e-mail usado na compra e na área de membros. No Pix, a aprovação costuma sair em poucos minutos.',
  },
  {
    q: 'Quais formas de pagamento posso usar?',
    a: 'Pix ou cartão de crédito, à vista, em reais (R$), no checkout seguro da Cakto. É um pagamento único, sem mensalidade. Não há boleto. A Cakto mostra o total final, com a taxa de serviço da plataforma, antes de você confirmar.',
  },
  { q: 'Quantas páginas tem?', a: 'O guia principal tem 25 páginas, com 21 sessões de 10 a 15 minutos cada. Você lê no celular, tablet ou computador.' },
  {
    q: 'Qual é a diferença entre Essencial e Completa?',
    a: `O Essencial traz o guia principal da Rota 21: um PDF de 25 páginas com 21 sessões guiadas. A Completa traz esse guia e mais o Caderno de oração e gratidão, Salmos para dias difíceis e Rota dos Evangelhos. Se escolher o Essencial, no checkout você ainda pode passar para a Completa por ${o.upgrade}.`,
  },
  {
    q: 'Os guias opcionais são obrigatórios?',
    a: `Não. "Perguntas para ler em grupo ou em família", "Histórias para conversar com crianças" e "Memorize Versículos" custam ${o.extra} cada e só entram no pedido se você marcar no checkout.`,
  },
  { q: 'Preciso instalar algum aplicativo?', a: 'Não. É um PDF que você abre no celular, tablet ou computador, com o leitor de PDF que já tem.' },
  { q: 'E se eu perder um dia?', a: 'Você retoma de onde parou. A rota foi feita para avançar no seu ritmo, sem pressão.' },
  {
    q: 'Como peço ajuda ou reembolso?',
    a: `Você tem ${o.guaranteeDays} dias a partir da compra para pedir o reembolso, pelo processo da Cakto. Escreva para ${o.supportEmail} com o e-mail da compra e o número do pedido; respondemos em português em até ${o.supportResponse}.`,
  },
];
