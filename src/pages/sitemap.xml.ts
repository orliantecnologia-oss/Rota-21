import type { APIRoute } from 'astro';
import { SITE_URL } from '../config/site';

const pages = [
  { path: '/', priority: '1.0' },
  { path: '/terminos', priority: '0.3' },
  { path: '/privacidad', priority: '0.3' },
  { path: '/reembolso', priority: '0.3' },
];

export const GET: APIRoute = () => {
  const urls = pages
    .map((p) => `  <url><loc>${SITE_URL}${p.path === '/' ? '/' : p.path}</loc><priority>${p.priority}</priority></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
