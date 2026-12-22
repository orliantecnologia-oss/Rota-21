/**
 * Configuração central da página.
 * Os valores vêm de variáveis de ambiente (arquivo .env ou painel do Vercel).
 * Enquanto algum ficar como [PLACEHOLDER], a página é publicada com noindex.
 */
const env = import.meta.env;
const pick = (value: string | undefined, placeholder: string) =>
  value && value.trim() ? value.trim() : placeholder;

export const site = {
  name: 'Ruta 21',
  tagline: 'Tu primer mapa de la Biblia',
  title: 'Ruta 21 — Tu primer mapa de la Biblia',
  description:
    'Ruta 21: 21 sesiones guiadas en PDF para ubicar las grandes historias de la Biblia, entender su contexto y seguir leyendo con orden. Desde US$9,90.',
  lang: 'es',
  locale: 'es_419',

  checkout: {
    esencial: pick(env.PUBLIC_CHECKOUT_ESENCIAL, '[URL_CHECKOUT_ESENCIAL]'),
    completa: pick(env.PUBLIC_CHECKOUT_COMPLETA, '[URL_CHECKOUT_COMPLETA]'),
  },
  supportEmail: pick(env.PUBLIC_SUPPORT_EMAIL, '[CORREO_DE_SOPORTE]'),
  seller: pick(env.PUBLIC_SELLER_NAME, '[NOMBRE_DEL_VENDEDOR]'),
  guaranteeDays: pick(env.PUBLIC_GUARANTEE_DAYS, '[DIAS_DE_GARANTIA]'),
  legal: {
    terms: pick(env.PUBLIC_URL_TERMS, '[URL_TERMINOS]'),
    privacy: pick(env.PUBLIC_URL_PRIVACY, '[URL_PRIVACIDAD]'),
    refund: pick(env.PUBLIC_URL_REFUND, '[URL_REEMBOLSO]'),
  },

  prices: { esencial: 9.9, completa: 14.9, extra: 4.9 },
  currency: 'USD',
} as const;

export const isPlaceholder = (value: string) => /^\[.+\]$/.test(value);

/** Lista do que ainda falta configurar antes de anunciar. */
export const missingConfig = [
  site.checkout.esencial,
  site.checkout.completa,
  site.supportEmail,
  site.seller,
  site.guaranteeDays,
  site.legal.terms,
  site.legal.privacy,
  site.legal.refund,
].filter(isPlaceholder);

export const isLaunchReady = missingConfig.length === 0;

/** Formata 14.9 → "US$14,90" */
export const money = (value: number) => `US$${value.toFixed(2).replace('.', ',')}`;
