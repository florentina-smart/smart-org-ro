// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL și BASE_PATH vin din mediul de build:
// - local: http://localhost:4321, fără subfolder
// - test (GitHub Pages): https://florentina-smart.github.io + /smart-org-ro
// - producție (hostingul vostru): https://smart.org.ro, fără subfolder
const site = process.env.SITE_URL ?? 'http://localhost:4321';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  // Paginile vechi de program au fost înlocuite de apelurile din platforma de finanțări
  redirects: { '/programe': `${base.replace(/\/$/, '')}/finantari`, '/verifica-eligibilitatea': `${base.replace(/\/$/, '')}/informatii-finantari` },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
