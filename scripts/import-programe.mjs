// Preia de pe smart.org.ro articolele „Finanțări SMART” și paginile legale și le salvează ca Markdown
// în src/content/programe/ și src/content/pagini/. Rulează pe GitHub (workflow „Import conținut WordPress”),
// pentru că are nevoie de acces la site-ul vechi. Fișierele existente NU se suprascriu (editările voastre rămân).
import { DOMParser } from 'linkedom';
import { mkdir, writeFile, access } from 'node:fs/promises';

const W = 'https://www.smart.org.ro/';
const programe = [
  ['nationale', 'Național', 'pocidif-produse-noi-inovative'],
  ['nationale', 'Național', 'national-stocare-energie-baterii'],
  ['nationale', 'Național', 'national-e-move-ro'],
  ['nationale', 'Național', 'national-e-drive'],
  ['nationale', 'Național', 'national-e-mobility-ro'],
  ['nationale', 'București-Ilfov', 'bucuresti-ilfov-proof-of-concept'],
  ['nationale', 'Național', 'startup-nation'],
  ['regionale', '7 regiuni', 'peo-cresterea-participarii-femeilor-pe-piata-muncii'],
  ['regionale', 'Vest', 'vest-sprijin-inovare-imm'],
  ['regionale', 'Nord-Est', 'nord-est-modernizarea-microintreprinderilor-apel2'],
  ['regionale', 'București-Ilfov', 'bucuresti-ilfov-digitalizare-avansata-imm'],
  ['regionale', 'Nord-Vest', 'prnordvest-internationalizare-imm'],
  ['regionale', 'Sud-Est', 'sud-est-cresterea-competitivitatii-microintreprinderilor'],
  ['rurale', 'Mediul rural', 'mediul-rural-pns-modernizarea-infrastructurii-rutiere-de-baza'],
  ['rurale', 'Mediul rural', 'rural-dr19-perdele-naturale-protectie-ferma'],
  ['rurale', 'Mediul rural', 'rural-dr36-dezvoltare-locala'],
  ['rurale', 'Mediul rural', 'rural-dr17-hamei-struguri'],
  ['rurale', 'Mediul rural', 'pns-modernizarea-infrastructurii-de-irigatii'],
  ['rurale', 'Mediul rural', 'mediul-rural-pns-modernizarea-infrastructurii-de-acces-agricola'],
];
const pagini = [
  ['termeni-si-conditii', 'Termeni și condiții'],
  ['politici-cookies', 'Politica de cookies'],
  ['cookie-policy', 'Cookie policy'],
];

const curat = (t) => t.replace(/\s+/g, ' ').trim();
// „CUI SE ADRESEAZĂ” → „Cui se adresează” (păstrează acronimele scurte: PNS, IMM, AFIR…)
const propozitie = (t) => (t === t.toUpperCase() && /[A-ZĂÂÎȘȚ]{4}/.test(t))
  ? t.toLowerCase().replace(/^./, (c) => c.toUpperCase()).replace(/\b(pns|imm|afir|apia|madr|caen|tva|ue|feadr|fedr|fse\+?|pnrr|pocidif|peo|pr|dr|uat|gal|bi|ro|so|ha|it|onrc|anaf|smis|mysmis)\b/gi, (m) => m.toUpperCase())
  : t;
const yaml = (s) => JSON.stringify(s ?? '');

function inMarkdown(root) {
  root.querySelectorAll('script,style,noscript,form,iframe,.addtoany_content').forEach((e) => e.remove());
  const out = [];
  const walk = (n) => {
    for (const c of n.children) {
      const t = c.tagName, txt = curat(c.textContent);
      if (!txt) continue;
      if (/^H[1-6]$/.test(t)) out.push(`## ${propozitie(txt)}`);
      else if (t === 'P') out.push(txt);
      else if (t === 'UL' || t === 'OL') out.push([...c.children].filter((li) => li.tagName === 'LI').map((li, i) => `${t === 'OL' ? i + 1 + '.' : '-'} ${curat(li.textContent)}`).join('\n'));
      else if (t === 'TABLE') out.push([...c.querySelectorAll('tr')].map((r) => '- ' + [...r.children].map((x) => curat(x.textContent)).join(': ')).join('\n'));
      else walk(c);
    }
  };
  walk(root);
  // scoatem duplicatele și paragraful-reclamă pentru consultanță (site-ul nou are propriul îndemn)
  return [...new Set(out)].filter((p) => !/^Ce poți face pentru a beneficia de o finanțare nerambursabilă/.test(p)).join('\n\n');
}

async function preia(slug) {
  const r = await fetch(W + slug + '/', { headers: { 'user-agent': 'Mozilla/5.0 (import site nou SMART)' } });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const d = new DOMParser().parseFromString(await r.text(), 'text/html');
  const meta = (sel) => d.querySelector(sel)?.getAttribute('content') ?? '';
  const root = d.querySelector('.elementor-widget-theme-post-content') || d.querySelector('[data-elementor-type="wp-post"]')
    || d.querySelector('[data-elementor-type="wp-page"]') || d.querySelector('.entry-content') || d.querySelector('main');
  return { titlu: meta('meta[property="og:title"]').replace(/\s*-\s*Centrul de Dezvoltare Smart$/i, ''), imagine: meta('meta[property="og:image"]'), descriere: meta('meta[property="og:description"]') || meta('meta[name="description"]'), md: inMarkdown(root) };
}
const exista = (f) => access(f).then(() => true, () => false);

await mkdir('src/content/programe', { recursive: true });
await mkdir('src/content/pagini', { recursive: true });
let ok = 0;
for (const [i, [categorie, zona, slug]] of programe.entries()) {
  const f = `src/content/programe/${slug}.md`;
  if (await exista(f)) { console.log(`= ${slug} (există deja)`); continue; }
  try {
    const p = await preia(slug);
    const titlu = p.titlu.replace(/^[A-ZĂÂÎȘȚ\s,-]+\s[–-]\s/, '').trim() || p.titlu;
    await writeFile(f, `---\ntitlu: ${yaml(titlu)}\ncategorie: ${categorie}\nzona: ${yaml(zona)}\nordine: ${i + 1}\nimagine: ${yaml(p.imagine)}\nrezumat: ${yaml(p.descriere)}\nlinkVechi: ${yaml(W + slug + '/')}\n---\n\n${p.md}\n`);
    console.log(`✓ ${slug}`); ok++;
  } catch (e) { console.warn(`✗ ${slug}: ${e.message}`); }
}
for (const [slug, titlu] of pagini) {
  const f = `src/content/pagini/${slug}.md`;
  if (await exista(f)) continue;
  try { const p = await preia(slug); await writeFile(f, `---\ntitlu: ${yaml(titlu)}\nlinkVechi: ${yaml(W + slug + '/')}\n---\n\n${p.md}\n`); console.log(`✓ ${slug}`); ok++; }
  catch (e) { console.warn(`✗ ${slug}: ${e.message}`); }
}
console.log(`Gata: ${ok} fișiere noi.`);
