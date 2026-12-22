import type { APIRoute } from 'astro';
import { isLaunchReady, SITE_URL } from '../config/site';

// Enquanto faltar configuração, bloqueia buscadores.
export const GET: APIRoute = () => {
  const body = isLaunchReady
    ? `User-agent: *\nAllow: /\n\nSitemap: ${`${SITE_URL}/sitemap.xml`}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
