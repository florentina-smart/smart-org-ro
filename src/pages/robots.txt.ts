import type { APIRoute } from 'astro';

// Pe varianta de test (NOINDEX=true) blocăm toți roboții.
export const GET: APIRoute = ({ site }) => {
  const noindex = process.env.NOINDEX === 'true';
  const body = noindex
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site + import.meta.env.BASE_URL.replace(/^\//, ''))}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
