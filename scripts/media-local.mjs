// Copiază în site toate imaginile și PDF-urile care încă se încarcă de pe serverul WordPress
// (https://www.smart.org.ro/wp-content/uploads/...) și înlocuiește adresele în fișierele din src/.
// Rulați O SINGURĂ DATĂ, înainte de a muta site-ul pe domeniu (după aceea WordPress dispare):
//     npm run media:local
// Fișierele ajung în public/media/ și se urcă pe GitHub împreună cu site-ul.

import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const PREFIX = /https?:\/\/(?:www\.)?smart\.org\.ro\/wp-content\/uploads\/+([^"'\s)]+)/g;
const DEST = 'public/media';

async function* fisiere(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* fisiere(p);
    else if (/\.(astro|md|ts|json|mjs)$/.test(e.name) && !p.includes('finantari-snapshot')) yield p;
  }
}

const deDescarcat = new Map();
const deModificat = [];
for await (const f of fisiere('src')) {
  const text = await readFile(f, 'utf8');
  const gasite = [...text.matchAll(PREFIX)];
  if (!gasite.length) continue;
  for (const m of gasite) deDescarcat.set(m[0], m[1]);
  deModificat.push([f, text]);
}

let ok = 0, eroare = 0;
for (const [urlComplet, rel] of deDescarcat) {
  const tinta = path.join(DEST, decodeURIComponent(rel));
  try {
    const r = await fetch(urlComplet.replace(/^http:/, 'https:'));
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    await mkdir(path.dirname(tinta), { recursive: true });
    await writeFile(tinta, Buffer.from(await r.arrayBuffer()));
    ok++;
  } catch (e) {
    eroare++;
    console.warn(`✗ ${urlComplet}: ${e.message}`);
    deDescarcat.delete(urlComplet); // nu înlocuim adresa dacă fișierul nu s-a descărcat
  }
}

for (const [f, text] of deModificat) {
  const nou = text.replace(PREFIX, (m, rel) => (deDescarcat.has(m) ? `/media/${rel}` : m));
  if (nou !== text) await writeFile(f, nou);
}
console.log(`✓ ${ok} fișiere copiate în ${DEST}/, ${eroare} erori. Verificați cu „npm run dev”, apoi faceți commit.`);
