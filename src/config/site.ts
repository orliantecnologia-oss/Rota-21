/**
 * Configuração central da página. Cada dado comercial vive em UMA constante,
 * usada na página, nas páginas legais e no rodapé.
 */

/** Links públicos dos checkouts Cakto (upgrade e extras são order bumps dentro da Cakto). */
export const CHECKOUT_ESENCIAL = 'https://pay.cakto.com.br/38tot6b_1526400';
export const CHECKOUT_COMPLETA = 'https://pay.cakto.com.br/3dj9nxc_1526667';

export const SUPPORT_EMAIL = 'suporteruta21@gmail.com';
export const SUPPORT_RESPONSE = '48 horas hábiles';
export const SELLER_LEGAL_NAME = 'Infoproductos Ltda.';
export const EDITORIAL_NAME = 'Mateo Rivera';
export const GUARANTEE_DAYS = 7;

/** Pixel da Meta: só PageView e ViewContent na página. Purchase e InitiateCheckout ficam na Cakto. */
export const META_PIXEL_ID = '1175075588266403';

/** URL pública (canônica). Pode ser trocada pelo domínio próprio via PUBLIC_SITE_URL. */
export const SITE_URL = (import.meta.env.PUBLIC_SITE_URL || 'https://ruta-21-dusky.vercel.app').replace(/\/$/, '');

export const site = {
  name: 'Ruta 21',
  tagline: 'Tu primer mapa de la Biblia',
  title: 'Ruta 21 — Tu primer mapa de la Biblia | Guía digital en PDF',
  description:
    'Guía digital en PDF con 21 sesiones de 10–15 minutos para ubicar las grandes historias de la Biblia y leer con orden, en tu propia Biblia. Desde US$9,90, pago único.',
  lang: 'es',
  locale: 'es_419',

  checkout: { esencial: CHECKOUT_ESENCIAL, completa: CHECKOUT_COMPLETA },
  supportEmail: SUPPORT_EMAIL,
  seller: SELLER_LEGAL_NAME,
  guaranteeDays: GUARANTEE_DAYS,
  legal: { terms: '/terminos', privacy: '/privacidad', refund: '/reembolso' },

  /** Upgrade Esencial → Completa é oferecido como order bump na Cakto. */
  prices: { esencial: 9.9, completa: 14.9, extra: 4.9, upgrade: 5 },
  currency: 'USD',
} as const;

/** Proteção: se algum valor voltar a ser placeholder, a página sai com noindex. */
const looksPlaceholder = (v: string) => /\[.+\]/.test(v) || !v.trim();
export const missingConfig = [CHECKOUT_ESENCIAL, CHECKOUT_COMPLETA, SUPPORT_EMAIL, SELLER_LEGAL_NAME, META_PIXEL_ID].filter(looksPlaceholder);
export const isLaunchReady = missingConfig.length === 0;

/** Formata 14.9 → "US$14,90" */
export const money = (value: number) => `US$${value.toFixed(2).replace('.', ',')}`;
