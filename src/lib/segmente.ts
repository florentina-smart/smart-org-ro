// Împarte apelurile de finanțare pe tipuri de solicitanți și le alege o fotografie potrivită
// din biblioteca de imagini SMART. Regulile se bazează pe textul „beneficiari” din datele de finanțări.
import type { Apel } from './finantari';

export const segmente = [
  { id: 'firme', titlu: 'Firmă sau start-up', descriere: 'IMM-uri, microîntreprinderi, start-up-uri și antreprenori.', regula: /IMM|microîntreprin|întreprinder|firm|compan|start-up|antreprenor|societ/i },
  { id: 'public', titlu: 'Primărie sau instituție', descriere: 'UAT-uri, consilii județene, instituții publice și școli.', regula: /UAT|autorit|municipi|primări|consili|instituți|ADR|ADI|școl|ISJ|universit|DGASPC|SPAS|DAS/i },
  { id: 'ong', titlu: 'ONG sau furnizor social', descriere: 'Asociații, fundații, clustere și furnizori de servicii sociale.', regula: /ONG|asocia|fundați|organiza|furnizori de servicii|cluster|economie social/i },
  { id: 'rural', titlu: 'Fermier sau mediul rural', descriere: 'Fermieri, crescători de animale, GAL-uri și comunități rurale.', regula: /fermier|agricol|rural|APIA|AFIR|\bGAL(?![a-zăâîșț])|crescător|ferm/i },
] as const;

export const apartine = (a: Apel, regula: RegExp) =>
  regula.test(`${a.beneficiari ?? ''} ${a.program} ${a.titlu}`);

const U = 'https://www.smart.org.ro/wp-content/uploads/';
const imagini: [RegExp, string][] = [
  [/APIA|fermier|agricol|rural|crescător|irigați|\bGAL(?![a-zăâîșț])/i, U + 'investitii-hamei-si-struguri.jpg'],
  [/mobilitate|transport|vehicul|e-?drive|stații de reîncărcare/i, U + 'transport-verde.jpg'],
  [/energ|eficiență|clădir|regenerabil|stocare|fotovolta/i, U + 'stocare-baterii-1170x635-1.jpg'],
  [/digital|IT|inova|cercetare|tehnolog|cluster/i, U + 'tehnologii-servere-date-1170x646-1.jpg'],
  [/școl|educați|universit|elev|formare/i, U + 'young-business-team-e1713871676763.jpg'],
  [/social|incluziune|vulnerab|comunit|femei/i, U + 'comunitate-rurala.jpg'],
  [/IMM|microîntreprin|competitiv|productiv|industr/i, U + 'cnc-laser-cutting-of-metal-modern-industrial-technology-.jpg'],
  [/urban|drum|infrastructur|străzi|parc/i, U + 'empty-rural-road-1536x1024.jpg'],
];
export const imaginePentru = (a: Apel) =>
  imagini.find(([r]) => r.test(`${a.titlu} ${a.beneficiari ?? ''} ${a.sinteza?.obiectiv ?? ''}`))?.[1] ?? U + 'finantari-proiecte-europene.jpg';
