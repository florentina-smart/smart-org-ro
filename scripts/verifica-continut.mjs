// Verifică paginile generate (dist/) și oprește publicarea dacă în textul vizibil au rămas
// resturi tehnice: marcaje Markdown (**, ##), valori lipsă (undefined, null, NaN), acolade de cod etc.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { DOMParser } from 'linkedom';

const reguli = [
  [/\*\*/, 'stele de bold neprocesate (**)'],
  [/(^|\s)#{1,6}\s/, 'diez de titlu Markdown (##)'],
  [/\bundefined\b/, '„undefined”'],
  [/\bnull\b/, '„null”'],
  [/\bNaN\b/, '„NaN”'],
  [/\[object /, '„[object …]”'],
  [/\{[a-zA-Z_.]+\}/, 'acolade de cod rămase în text'],
  [/&(amp|lt|gt|quot|nbsp);/, 'entitate HTML afișată ca text'],
];

async function* html(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* html(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

const probleme = [];
for await (const f of html('dist')) {
  const doc = new DOMParser().parseFromString(await readFile(f, 'utf8'), 'text/html');
  doc.querySelectorAll('script, style, noscript, template, code, pre').forEach((n) => n.remove());
  const text = (doc.body?.textContent ?? '').replace(/\s+/g, ' ');
  const atribute = [...doc.querySelectorAll('[alt],[title],[aria-label],meta[name=description],meta[property^="og:"]')]
    .map((n) => n.getAttribute('alt') ?? n.getAttribute('title') ?? n.getAttribute('aria-label') ?? n.getAttribute('content') ?? '').join(' ');
  for (const [regula, ce] of reguli) {
    for (const [sursa, t] of [['text', text], ['atribute', atribute]]) {
      const m = t.match(regula);
      if (m) {
        const i = Math.max(0, (m.index ?? 0) - 50);
        probleme.push(`${path.relative('dist', f)} (${sursa}): ${ce} → „…${t.slice(i, i + 110).trim()}…”`);
      }
    }
  }
}

if (probleme.length) {
  console.error(`\n✗ Am găsit ${probleme.length} probleme de conținut. Site-ul NU se publică până nu sunt corectate:\n`);
  probleme.slice(0, 40).forEach((p) => console.error('  - ' + p));
  process.exit(1);
}
console.log('✓ Conținut verificat: fără marcaje sau valori tehnice rămase în pagini.');
