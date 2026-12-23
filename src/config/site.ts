/**
 * Configuração central da página. Cada dado comercial vive em UMA constante,
 * usada na página, nas páginas legais e no rodapé.
 */

/**
 * PENDENTE: links dos checkouts Cakto da versão em português.
 * Enquanto tiverem [colchetes], a página sai com noindex e o build avisa.
 * (Upgrade e guias opcionais são order bumps dentro da Cakto.)
 */
export const CHECKOUT_ESENCIAL = '[CHECKOUT_ESSENCIAL]';
export const CHECKOUT_COMPLETA = '[CHECKOUT_COMPLETA]';

export const SUPPORT_EMAIL = 'suporteruta21@gmail.com';
export const SUPPORT_RESPONSE = '48 horas úteis';
export const SELLER_LEGAL_NAME = 'Infoproductos Ltda.';
export const EDITORIAL_NAME = 'Mateo Rivera';
export const GUARANTEE_DAYS = 7;

/** Pixel da Meta: só PageView e ViewContent na página. Purchase e InitiateCheckout ficam na Cakto. */
export const META_PIXEL_ID = '1175075588266403';

/**
 * PENDENTE: preços em reais (R$), iguais aos configurados na Cakto.
 * Ex.: { esencial: 27, completa: 47, extra: 17, upgrade: 20 }
 * Enquanto forem null, a página mostra "R$ [PREÇO]" e sai com noindex.
 */
export const PRICES: { esencial: number | null; completa: number | null; extra: number | null; upgrade: number | null } = {
  esencial: null,
  completa: null,
  extra: null,
  upgrade: null,
};

/** URL pública (canônica). Pode ser trocada pelo domínio próprio via PUBLIC_SITE_URL. */
export const SITE_URL = (import.meta.env.PUBLIC_SITE_URL || 'https://ruta-21-dusky.vercel.app').replace(/\/$/, '');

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
  seller: SELLER_LEGAL_NAME,
  guaranteeDays: GUARANTEE_DAYS,
  legal: { terms: '/termos', privacy: '/privacidade', refund: '/reembolso' },

  prices: PRICES,
  currency: 'BRL',
} as const;

/** Proteção: se algum valor for placeholder, a página sai com noindex. */
const looksPlaceholder = (v: string) => /\[.+\]/.test(v) || !v.trim();
export const missingConfig = [
  ...[CHECKOUT_ESENCIAL, CHECKOUT_COMPLETA, SUPPORT_EMAIL, SELLER_LEGAL_NAME, META_PIXEL_ID].filter(looksPlaceholder),
  ...Object.entries(PRICES)
    .filter(([, v]) => v == null)
    .map(([k]) => `PRICES.${k}`),
];
export const isLaunchReady = missingConfig.length === 0;

/** Diferença de preço entre dois planos (null se algum preço estiver pendente). */
export const diff = (a: number | null, b: number | null) => (a != null && b != null ? a - b : null);

/** Formata 47 → "R$ 47,00" (com espaço inseparável). Preço pendente → "R$ [PREÇO]". */
export const money = (value: number | null) =>
  value == null ? 'R$\u00a0[PREÇO]' : `R$\u00a0${value.toFixed(2).replace('.', ',')}`;
