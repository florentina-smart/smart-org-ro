// Imaginile pentru apelurile de finanțare.
// Ordinea în care se alege imaginea unui apel:
//   1. câmpul „imagine” din datele de pe finantari.smart.org.ro (dacă îl adăugați acolo, în make_public_data.py);
//   2. fotografia Envato licențiată pentru apel (src/data/imagini-envato.json);
//   3. o imagine aleasă manual aici, în `imaginiAlese` (id-ul apelului → adresa imaginii);
//   4. automat, după temă (din titlu, program, beneficiari și obiectiv), din biblioteca de fotografii SMART.
import type { Apel } from './finantari';
import envato from '../data/imagini-envato.json';

// Fotografiile licențiate din Envato Elements (proiectul „Centrul de Dezvoltare SMART”), câte una pe apel.
const imaginiEnvato = envato as Record<string, { fisier: string; envato: string; titlu: string }>;

const U = 'https://www.smart.org.ro/wp-content/uploads/';

export const imaginiAlese: Record<string, string> = {
  // 'prcentru-1-4-3-imm-iti': U + 'cnc-laser-cutting-of-metal-modern-industrial-technology-.jpg',
};

// Biblioteca de fotografii SMART, pe teme. În cadrul unei teme, fiecare apel primește mereu aceeași imagine,
// iar apelurile diferite primesc imagini diferite (ca să nu se repete aceeași fotografie în listă).
const teme: { regula: RegExp; imagini: string[] }[] = [
  { regula: /APIA|crescător|animal|zootehn/i, imagini: ['investitii-hamei-si-struguri.jpg', 'irrigation-system-in-function-1536x1024.jpg'] },
  { regula: /irigați|fermier|agricol|ferm[ăe]|PNS|AFIR|\bGAL(?![a-zăâîșț])|rural/i, imagini: ['road-in-field-1536x1024.jpg', 'irrigation-system-in-function-1536x1024.jpg', 'empty-rural-road-1536x1024.jpg', 'comunitate-rurala.jpg', 'smart.org_.ro-rural-dr19-perdele-naturale-protectie-ferma-.png', 'investitii-hamei-si-struguri.jpg'] },
  { regula: /mobilitat|transport|vehicul|e-?drive|reîncărcare|autobuz|tramvai|biciclet/i, imagini: ['transport-verde.jpg', 'statie-reincarcare-vehicule-electrice.jpg', 'e-drive-1170x635-1.png'] },
  { regula: /energ|eficiență|eficienta|regenerabil|stocare|fotovolta|termoficare|hidrogen|climă/i, imagini: ['stocare-baterii-1170x635-1.jpg', 'statie-reincarcare-vehicule-electrice.jpg', 'transport-verde.jpg'] },
  { regula: /digital|inteligen|IT\b|software|cibern|inova|cercetare|tehnolog|transfer tehnologic|cluster|incubat|accelerat/i, imagini: ['tehnologii-servere-date-1170x646-1.jpg', 'digitalizare-1170x635-1.jpg', 'Codex-Image-24-Aug-2026-18_25_07B-1536x864.jpg', 'selective-focus-of-analysts-working-on-information-security-with-digital-devices-and-papers-in.jpg', 'inovare_imm_vest-1536x1024.jpg'] },
  { regula: /femei|ocupare|loc(uri)? de muncă|șomer|formare|competențe|angaja|carier/i, imagini: ['smart.org-cresterea-participarii-femeilor-piata-muncii.jpg', 'young-business-team-e1713871676763.jpg', 'three-little-groups-of-business-people-discussing-working-points-at-break.jpg'] },
  { regula: /școl|educați|elev|universit|învățământ|ISJ|copii/i, imagini: ['young-business-team-e1713871676763.jpg', 'university-student-using-modern-technology-to-learning-ai-data-smart-infographics-digital-lifestyle-e1676967491822.jpg'] },
  { regula: /social|incluziune|vulnerab|marginaliz|dizabilit|vârstnic|sărăcie|comunitar/i, imagini: ['comunitate-rurala.jpg', 'integal-galati-siluete-small-1200x629-1.jpg', 'slide2-3x.jpg'] },
  { regula: /turis|cultur|patrimoniu|monument|agrement/i, imagini: ['mountain-and-vineyard-2021-08-28-04-51-02-utc-scaled.jpeg', 'dead-bay-of-the-river-danube-with-a-beautiful-reflection-of-the-trees-e1713872439506-1024x592.jpg'] },
  { regula: /urban|regenerare|clădir|locuinț|blocuri|spații publice|infrastructur|drum|rutier/i, imagini: ['empty-rural-road-1536x1024.jpg', 'finantari-proiecte-europene.jpg', 'road-in-field-1536x1024.jpg'] },
  { regula: /diaspora|start-?up|înființ/i, imagini: ['finantare-diaspora-consultanta.jpg', 'finantari-startup.jpg', 'young-business-team-e1713871676763.jpg'] },
  { regula: /export|internaționaliz/i, imagini: ['manufacturing-staff-engineer-in-production-of-factory-1-1536x1024.jpg'] },
  { regula: /IMM|microîntreprin|întreprinder|competitiv|productiv|industr|firm/i, imagini: ['cnc-laser-cutting-of-metal-modern-industrial-technology-.jpg', 'manufacturing-staff-engineer-in-production-of-factory-1-1536x1024.jpg', 'three-little-groups-of-business-people-discussing-working-points-at-break.jpg', 'inovare_imm_vest-1536x1024.jpg'] },
];
const implicit = ['finantari-proiecte-europene.jpg', 'three-little-groups-of-business-people-discussing-working-points-at-break.jpg', 'young-business-team-e1713871676763.jpg'];

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export function imagineApel(a: Apel & { imagine?: string }): string {
  if (a.imagine) return a.imagine;
  if (imaginiEnvato[a.id]) return imaginiEnvato[a.id].fisier;
  if (imaginiAlese[a.id]) return imaginiAlese[a.id];
  const text = `${a.titlu} ${a.sinteza?.obiectiv ?? ''} ${a.beneficiari ?? ''} ${a.program}`;
  const tema = teme.find((t) => t.regula.test(text));
  const lista = tema?.imagini ?? implicit;
  return U + lista[hash(a.id) % lista.length];
}

// Culorile etichetelor de program, aceleași ca pe finantari.smart.org.ro
export const culoareProgram: Record<string, string> = {
  'Program Regional': 'bg-[#DBEAFE] text-[#1E40AF]',
  'PEO': 'bg-[#DCFCE7] text-[#166534]',
  'PIDS': 'bg-[#FEF3C7] text-[#854D0E]',
  'Tranziție Justă': 'bg-[#D1FAE5] text-[#065F46]',
  'Fondul de Modernizare': 'bg-[#FFEDD5] text-[#9A3412]',
  'Dezvoltare rurală': 'bg-[#ECFCCB] text-[#3F6212]',
  'Diaspora Investește Acasă': 'bg-[#E0F2FE] text-[#075985]',
};
export const culoare = (program: string) => culoareProgram[program] ?? 'bg-[#DBEAFE] text-[#1E40AF]';
