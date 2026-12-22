// @ts-check
import { defineConfig } from 'astro/config';

// URL pública do site. No Vercel, VERCEL_PROJECT_PRODUCTION_URL é preenchida automaticamente.
// URL canônica: domínio da Vercel por enquanto (troque via PUBLIC_SITE_URL quando tiver domínio próprio).
const site = process.env.PUBLIC_SITE_URL || 'https://ruta-21-dusky.vercel.app';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
});
