import type { APIRoute } from 'astro';
import { archiveRoutes } from '../lib/routes';
import { sitePath } from '../lib/site-path';

export const GET: APIRoute = async ({ site, url }) => {
  const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  const entries = (await archiveRoutes()).map(({ path }) =>
    `<url><loc>${escape(new URL(sitePath(path), site ?? url.origin).href)}</loc></url>`
  );
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
