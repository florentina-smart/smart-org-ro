// Apelurile de finanțare vin din fluxul public al platformei finantari.smart.org.ro
// (repository-ul iulian-smart/finantari-active). Se descarcă la fiecare build;
// dacă nu se poate (ex. fără internet), se folosește copia din src/data/finantari-snapshot.json.
import snapshot from '../data/finantari-snapshot.json';

export const SURSA_FINANTARI = 'https://finantari.smart.org.ro/data.json';

export type Bloc = { p?: string; ul?: string[]; b?: string };
export type Apel = {
  id: string;
  program: string;
  regiune: string | null;
  titlu: string;
  beneficiari?: string;
  suma?: string;
  descriere?: string;
  termen: string | null;
  deschidere?: string | null;
  imagine?: string;
  url: string;
  sinteza?: {
    obiectiv?: string;
    perioada?: string;
    program?: string;
    sectiuni?: { titlu: string; blocuri: Bloc[] }[];
  };
};
type Flux = { actualizat: string; sursa: string; apeluri: Apel[] };

let cache: Flux | undefined;

export async function getFinantari(): Promise<Flux> {
  if (cache) return cache;
  try {
    const r = await fetch(SURSA_FINANTARI, { signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    cache = (await r.json()) as Flux;
  } catch (e) {
    console.warn(`[finantari] nu am putut descărca ${SURSA_FINANTARI} (${e}); folosesc copia locală.`);
    cache = snapshot as Flux;
  }
  // Apelurile cu termen apar primele (cel mai apropiat întâi), apoi cele cu depunere continuă.
  cache.apeluri.sort((a, b) => (a.termen ?? '9999').localeCompare(b.termen ?? '9999'));
  return cache;
}

export const formatTermen = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });

export const zileRamase = (iso: string, azi = new Date()) => {
  const t = new Date(iso + 'T23:59:59');
  return Math.ceil((t.getTime() - azi.getTime()) / 86_400_000);
};

// Gruparea folosită pe prima pagină (Finanțare nerambursabilă SMART): regionale, rurale, naționale.
export type Categorie = 'nationale' | 'regionale' | 'rurale';
export const categorie = (a: Apel): Categorie =>
  a.program === 'Program Regional' ? 'regionale' : a.program === 'Dezvoltare rurală' ? 'rurale' : 'nationale';

// Titlu scurt pentru slider și carduri mari: fără coduri de apel și paranteze lungi.
export const titluScurt = (t: string) =>
  t.replace(/\s*\((?:PR|PRS|PRSE|PRSM|PRNV|PEO|PIDS|apel|termen|relansare|depunere|preselecție)[^)]*\)/gi, '')
   .replace(/\s*\([^)]{25,}\)/g, '')
   .replace(/^(Acțiunea|Intervenția|Prioritatea)\s+[\d.]+\s*[A-Z]?\s*[–-]\s*/i, '')
   .replace(/^[A-Z0-9.]{2,8}\s+[–-]\s+/, '')
   .trim();

export type Slide = { eticheta: string; titlu: string; text: string; imagine: string; link: string; buton: string; termen?: string | null };
