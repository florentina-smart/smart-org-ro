// Preia articolele din categoria „Media” de pe smart.org.ro (prin API-ul WordPress) și le salvează ca Markdown
// în src/content/media/. Rulează pe GitHub (workflow „Import conținut WordPress”), pentru că are nevoie de acces
// la site-ul vechi. Fișierele existente NU se suprascriu, ca să rămână editările voastre.
import { parseHTML } from 'linkedom';
import TurndownService from 'turndown';
import { mkdir, writeFile, access } from 'node:fs/promises';

const W = 'https://www.smart.org.ro';
const CATEGORIE_MEDIA = 377;
const yaml = (s) => JSON.stringify(s ?? '');
const exista = (f) => access(f).then(() => true, () => false);

// Textul din titluri și rezumate vine cu entități HTML (&#8211; etc.)
const text = (html) => {
  const { document } = parseHTML(`<!doctype html><html><body><div id="x">${html}</div></body></html>`);
  return document.getElementById('x').textContent.replace(/\s+/g, ' ').trim();
};

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', strongDelimiter: '**', emDelimiter: '*' });
// Titlurile din articole ajung toate pe nivelul 2 sau 3, ca să nu concureze cu titlul paginii
td.addRule('titluri', {
  filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
  replacement: (c, n) => { const t = c.replace(/\s+/g, ' ').trim(); return t ? `\n\n${Number(n.nodeName[1]) <= 2 ? '##' : '###'} ${t.replace(/\*\*/g, '')}\n\n` : ''; },
});
// Îngroșările: spațiile rămân în afara marcajului, altfel „**” ar apărea ca text
td.addRule('ingrosat', {
  filter: ['strong', 'b'],
  replacement: (c) => { const t = c.trim(); if (!t) return c; const st = c.match(/^\s*/)[0], dr = c.match(/\s*$/)[0]; return `${st ? ' ' : ''}**${t}**${dr ? ' ' : ''}`; },
});
// Pictogramele fontului (<i class="fa ...">) și spațiile goale nu au ce căuta în text
td.addRule('pictograme', { filter: (n) => n.nodeName === 'I' && /\bfa|icon|eicon/.test(n.getAttribute('class') || ''), replacement: () => '' });
// Imaginile rămân (de exemplu siglele obligatorii ale finanțatorului), cu adresa completă
td.addRule('imagini', {
  filter: 'img',
  replacement: (c, n) => { const src = n.getAttribute('src') || ''; return src ? `\n\n![${(n.getAttribute('alt') || '').trim()}](${src.startsWith('http') ? src : W + src})\n\n` : ''; },
});

function curata(html) {
  const { document } = parseHTML(`<!doctype html><html><body><div id="x">${html}</div></body></html>`);
  const root = document.getElementById('x');
  root.querySelectorAll('script,style,noscript,form,iframe,.addtoany_content,.sharedaddy,svg').forEach((e) => e.remove());
  // Elementor pune uneori același text de două ori (variantă desktop/mobil)
  root.querySelectorAll('[class*="elementor-hidden"]').forEach((e) => e.remove());
  let md = td.turndown(root.innerHTML);
  md = md
    .replace(/ /g, ' ')
    .replace(/\*\*\s*\*\*/g, '')            // bold gol
    .replace(/([:;,.])\*\*(?=[^\s*])/g, '$1** ') // „**Nume:**Text” nu se îngroașă fără spațiu
    .replace(/^\s*\*\*\s*$/gm, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  // paragrafe repetate unul după altul
  const blocuri = md.split(/\n\n/);
  return blocuri.filter((b, i) => b !== blocuri[i - 1]).join('\n\n');
}

const tip = (titlu) => (/comunicat|asocia[țt]ia centrul|smart (anun|d[ăa] startul)|proiect(ul)? (integal|novocom)|de la hr/i.test(titlu) ? 'smart' : 'finantari');

const r = await fetch(`${W}/wp-json/wp/v2/posts?categories=${CATEGORIE_MEDIA}&per_page=100&_embed=wp:featuredmedia`, { headers: { 'user-agent': 'Mozilla/5.0 (import site nou SMART)' } });
if (!r.ok) throw new Error(`HTTP ${r.status}`);
const articole = await r.json();
await mkdir('src/content/media', { recursive: true });
let noi = 0;
for (const a of articole) {
  const f = `src/content/media/${a.slug}.md`;
  if (await exista(f)) { console.log(`= ${a.slug}`); continue; }
  const titlu = text(a.title.rendered);
  const imagine = a._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? '';
  let rezumat = text(a.excerpt.rendered).replace(/\s*\[(…|&hellip;|\.\.\.)\]\s*$/, '').replace(/\s*(Citește mai mult|Read more).*$/i, '');
  if (rezumat.length > 220) rezumat = rezumat.slice(0, 220).replace(/\s+\S*$/, '') + '…';
  const corp = curata(a.content.rendered);
  await writeFile(f, `---\ntitlu: ${yaml(titlu)}\ndata: ${a.date.slice(0, 10)}\ntip: ${tip(titlu)}\nimagine: ${yaml(imagine)}\nrezumat: ${yaml(rezumat)}\nlinkVechi: ${yaml(a.link)}\n---\n\n${corp}\n`);
  console.log(`✓ ${a.slug}`); noi++;
}
console.log(`Gata: ${noi} articole noi din ${articole.length}.`);
