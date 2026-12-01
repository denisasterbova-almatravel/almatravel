// /sitemap.xml for Google. Lists every public page (built automatically).
import type { APIRoute } from 'astro';
import { trips } from '../data/trips';

const pages = [
  '/',
  '/zajezdy',
  ...trips.map((t) => `/${t.slug}`),
  '/dovolena-na-miru',
  '/itinerare-na-miru',
  '/o-alma-travel',
  '/kontakt',
  '/gdpr',
  '/vseobecne-obchodni-podminky',
];

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
