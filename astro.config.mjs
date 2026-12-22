// @ts-check
import { defineConfig } from 'astro/config';

// URL pública do site. No Vercel, VERCEL_PROJECT_PRODUCTION_URL é preenchida automaticamente.
const site =
  process.env.PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4321');

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
});
