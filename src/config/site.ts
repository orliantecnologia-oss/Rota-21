/**
 * Configuração central da página. Cada dado comercial vive em UMA constante,
 * usada na página, nas páginas legais e no rodapé.
 */

/**
 * Checkouts Cakto. Upgrade (Essencial → Completa) e guias opcionais são order bumps dentro da Cakto.
 * Se algum valor ficar entre [colchetes], a página sai com noindex e o build avisa.
 */
export const CHECKOUT_ESENCIAL = 'https://pay.cakto.com.br/fjzy7cv_1531107';
export const CHECKOUT_COMPLETA = 'https://pay.cakto.com.br/3eezi43_1531138';

export const SUPPORT_EMAIL = 'rodrigotechpro@gmail.com';
export const SUPPORT_RESPONSE = '48 horas úteis';
export const GUARANTEE_DAYS = 7;
/** Formas aceitas no checkout da Cakto (conferido: Pix e cartão em 1x; sem boleto). */
export const PAYMENT_METHODS = 'Pix ou cartão de crédito à vista';

/** Pixel da Meta: só PageView e ViewContent na página. Purchase e InitiateCheckout ficam na Cakto. */
export const META_PIXEL_ID = '1175075588266403';

/** Preços em reais (R$), iguais aos configurados na Cakto. extra = cada guia opcional; upgrade = Essencial → Completa. */
export const PRICES = {
  esencial: 19.9,
  completa: 27.9,
  extra: 9.9,
  upgrade: 8,
};

/** URL pública (canônica). Pode ser trocada pelo domínio próprio via PUBLIC_SITE_URL. */
export const SITE_URL = (import.meta.env.PUBLIC_SITE_URL || 'https://rota-21-mu.vercel.app').replace(/\/$/, '');

export const site = {
  name: 'Rota 21',
  tagline: 'Seu primeiro mapa da Bíblia',
  title: 'Rota 21 — Seu primeiro mapa da Bíblia | Guia digital em PDF',
  description:
    'Guia digital em PDF com 21 sessões de 10–15 minutos para entender onde cada grande história da Bíblia se encaixa e ler com ordem, na sua própria Bíblia. Pagamento único.',
  lang: 'pt-BR',
  locale: 'pt_BR',

  checkout: { esencial: CHECKOUT_ESENCIAL, completa: CHECKOUT_COMPLETA },
  supportEmail: SUPPORT_EMAIL,
  payment: PAYMENT_METHODS,
  guaranteeDays: GUARANTEE_DAYS,
  legal: { terms: '/termos', privacy: '/privacidade', refund: '/reembolso' },

  prices: PRICES,
  currency: 'BRL',
} as const;

/** Proteção: se algum valor for placeholder, a página sai com noindex. */
const looksPlaceholder = (v: string) => /\[.+\]/.test(v) || !v.trim();
export const missingConfig = [
  ...[CHECKOUT_ESENCIAL, CHECKOUT_COMPLETA, SUPPORT_EMAIL, META_PIXEL_ID].filter(looksPlaceholder),
  ...Object.entries(PRICES)
    .filter(([, v]) => !(v > 0))
    .map(([k]) => `PRICES.${k}`),
];
export const isLaunchReady = missingConfig.length === 0;

/** Diferença de preço entre dois planos, arredondada em centavos. */
export const diff = (a: number, b: number) => Math.round((a - b) * 100) / 100;

/** Formata 19.9 → "R$ 19,90" (com espaço inseparável). */
export const money = (value: number) => `R$\u00a0${value.toFixed(2).replace('.', ',')}`;
