// Descarcă fotografiile licențiate din Envato Elements (linkuri semnate, valabile ~10 minute),
// le optimizează pentru web și le leagă de apelurile de finanțare.
// Intrare: scripts/envato/lot-*.json  →  [{ apel, uuid, titlu, url }]
// Ieșire:  public/finantari/<apel>.webp (1600px) + src/data/imagini-envato.json + originale/ (artefact, nu se urcă în site)
import { readdir, readFile, writeFile, mkdir, unlink } from 'node:fs/promises';
import sharp from 'sharp';

const DIR = 'scripts/envato';
const HARTA = 'src/data/imagini-envato.json';
const harta = JSON.parse(await readFile(HARTA, 'utf8').catch(() => '{}'));
await mkdir('public/finantari', { recursive: true });
await mkdir('originale', { recursive: true });

let ok = 0, err = 0;
for (const f of (await readdir(DIR)).filter((x) => /^lot-.*\.json$/.test(x))) {
  const lot = JSON.parse(await readFile(`${DIR}/${f}`, 'utf8'));
  for (const it of lot) {
    try {
      const r = await fetch(it.url);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const buf = Buffer.from(await r.arrayBuffer());
      const nume = decodeURIComponent((it.url.match(/filename%2A%3DUTF-8%27%27([^&]+)/) || [])[1] || `${it.apel}.jpg`).replace(/%2E/g, '.');
      await writeFile(`originale/${it.apel}__${nume}`, buf);
      await sharp(buf).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`public/finantari/${it.apel}.webp`);
      harta[it.apel] = { fisier: `/finantari/${it.apel}.webp`, envato: it.uuid, titlu: it.titlu };
      console.log(`✓ ${it.apel}`); ok++;
    } catch (e) { console.warn(`✗ ${it.apel}: ${e.message}`); err++; }
  }
  await unlink(`${DIR}/${f}`); // linkurile semnate expiră oricum; nu le păstrăm în repository
}
await writeFile(HARTA, JSON.stringify(Object.fromEntries(Object.entries(harta).sort()), null, 2) + '\n');
console.log(`Gata: ${ok} imagini, ${err} erori.`);
