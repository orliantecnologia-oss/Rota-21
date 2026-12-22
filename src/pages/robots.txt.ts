import type { APIRoute } from 'astro';
import { isLaunchReady } from '../config/site';

// Enquanto faltar configuração, bloqueia buscadores.
export const GET: APIRoute = ({ site }) => {
  const body = isLaunchReady
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
