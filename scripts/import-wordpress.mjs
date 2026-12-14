// Exportă paginile și articolele din site-ul WordPress actual în fișiere Markdown.
// Rulare:  npm run import:wp            (implicit https://smart.org.ro)
//          npm run import:wp -- https://alt-site.ro
//
// Rezultatul ajunge în folderul wp-export/ (nu se urcă pe GitHub).
// De acolo, copiați și curățați manual ce vă trebuie în src/content/... sau src/pages/...
// Atenție: paginile făcute cu Elementor au mult HTML de layout — textul trebuie verificat.

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import TurndownService from 'turndown';

const SITE = (process.argv[2] ?? 'https://smart.org.ro').replace(/\/$/, '');
const OUT = 'wp-export';
const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-' });
td.remove(['script', 'style', 'noscript', 'iframe', 'form']);

async function preia(tip) {
  const rezultate = [];
  for (let pagina = 1; ; pagina++) {
    const res = await fetch(`${SITE}/wp-json/wp/v2/${tip}?per_page=100&page=${pagina}`);
    if (res.status === 400) break; // nu mai sunt pagini
    if (!res.ok) throw new Error(`${tip}: HTTP ${res.status} — API-ul WordPress poate fi dezactivat`);
    const lot = await res.json();
    rezultate.push(...lot);
    const total = Number(res.headers.get('x-wp-totalpages') ?? 1);
    if (pagina >= total) break;
  }
  return rezultate;
}

const text = (html) => html.replace(/<[^>]+>/g, '').replace(/&#8211;/g, '–').replace(/&#8217;/g, '’').replace(/&amp;/g, '&').trim();
const yaml = (s) => JSON.stringify(s ?? '');

const imagini = new Set();

for (const tip of ['pages', 'posts']) {
  const items = await preia(tip);
  const dir = path.join(OUT, tip);
  await mkdir(dir, { recursive: true });
  for (const it of items) {
    const html = it.content?.rendered ?? '';
    for (const m of html.matchAll(/(?:src|href)="([^"]+\/wp-content\/uploads\/[^"]+)"/g)) imagini.add(m[1]);
    const md = [
      '---',
      `titlu: ${yaml(text(it.title?.rendered ?? ''))}`,
      `slug: ${yaml(it.slug)}`,
      `linkVechi: ${yaml(it.link)}`,
      `data: ${yaml(it.date)}`,
      `parinte: ${it.parent ?? 0}`,
      '---',
      '',
      td.turndown(html),
      '',
    ].join('\n');
    await writeFile(path.join(dir, `${it.slug || it.id}.md`), md);
  }
  console.log(`✓ ${tip}: ${items.length} fișiere în ${dir}/`);
}

await writeFile(path.join(OUT, 'fisiere-media.txt'), [...imagini].sort().join('\n') + '\n');
console.log(`✓ ${imagini.size} imagini/documente listate în ${OUT}/fisiere-media.txt`);
console.log('\nPasul următor: copiați textele utile în src/content/ și fișierele media în public/.');
