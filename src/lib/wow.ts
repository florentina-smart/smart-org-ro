// Ajutoare pentru paginile de probă „WOW”: în ce regiune de dezvoltare se încadrează un apel
// și ce fel de proiect finanțează.
import type { Apel } from './finantari';

export const numeRegiuni: Record<string, string> = {
  'nord-est': 'Nord-Est', 'sud-est': 'Sud-Est', 'sud-muntenia': 'Sud-Muntenia', 'sud-vest': 'Sud-Vest Oltenia',
  vest: 'Vest', 'nord-vest': 'Nord-Vest', centru: 'Centru', 'bucuresti-ilfov': 'București-Ilfov',
};
const dupaJudet: [RegExp, string][] = [
  [/gorj|dolj|olt\b|v[âa]lcea|mehedin/i, 'sud-vest'], [/hunedoara|valea jiului|timi|arad|cara/i, 'vest'],
  [/gala[țt]i|br[ăa]ila|tulcea|constan|buz[ăa]u|vrancea/i, 'sud-est'], [/prahova|arge|d[âa]mbovi|giurgiu|ialomi|c[ăa]l[ăa]ra|teleorman/i, 'sud-muntenia'],
  [/mure|f[ăa]g[ăa]ra|bra[șs]ov|sibiu|alba|harghita|covasna/i, 'centru'], [/mo[țt]ii|cluj|bihor|maramure|s[ăa]laj|satu mare|bistri/i, 'nord-vest'],
  [/ia[șs]i|suceava|bac[ăa]u|neam[țt]|boto|vaslui/i, 'nord-est'],
];
/** Regiunile unui apel; „national” pentru apelurile din toată țara. */
export function regiuniApel(a: Apel): string[] {
  const r = (a.regiune ?? '').toLowerCase();
  if (!r || /na[țt]ional|local/.test(r)) return ['national'];
  const bucati = r.split(/\s*[·,]\s*/);
  const directe = Object.entries(numeRegiuni).filter(([, n]) => bucati.some((b) => b.startsWith(n.toLowerCase().split(' ')[0]))).map(([id]) => id);
  if (directe.length) return directe;
  const dupa = [...new Set(dupaJudet.filter(([re]) => re.test(r)).map(([, id]) => id))];
  return dupa.length ? dupa : ['national'];
}

export const teme = [
  { id: 'afacere', titlu: 'O afacere nouă', icon: 'M12 3v18m-9-9h18', re: /start-?up|înființ|infiint|nou[ -]înființ|diaspora|femei|antreprenor|incubat/i },
  { id: 'digital', titlu: 'Digitalizare', icon: 'M4 5h16v11H4zM8 20h8M12 16v4', re: /digital|smart city|tic\b|software|tehnologii (avansate|strategice)|platform/i },
  { id: 'energie', titlu: 'Energie verde', icon: 'M13 2 4 14h7l-1 8 9-12h-7Z', re: /energ(ie|etic)|fotovolt|regenerab|emisii|e-move|e-drive|vehicul|mobilitat|renovare|elena|carbon/i },
  { id: 'rural', titlu: 'Agricultură și rural', icon: 'M12 21V11m0 0c0-4 3-7 7-7 0 4-3 7-7 7Zm0 0c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5ZM4 21h16', re: /apia|afir|ferm|zooteh|acvacult|rural|pns|leader|animal|îngrășăm|ingrasam|gal\b/i },
  { id: 'comunitate', titlu: 'Comunitate și educație', icon: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c0-3.3 2.7-6 6-6s6 2.7 6 6m1-9a3 3 0 1 0 0-6m2 15c0-2.5-1.3-4.6-3-5.5', re: /școl|scoli|educa|social|vârstnic|varstnic|copii|incluziun|ocupare|formare|dizabilit|detenție|trafic|adăpost|adapost/i },
  { id: 'inovare', titlu: 'Inovare și producție', icon: 'M12 3a6 6 0 0 0-3 11.2V17h6v-2.8A6 6 0 0 0 12 3ZM9 21h6', re: /inovare|cercetare|cdi|cluster|competitiv|producț|productie|industrial|parcuri|specializare/i },
] as const;

/** Temele unui apel, după titlu, beneficiari și descriere. */
export function temeApel(a: Apel): string[] {
  // întâi după titlu și beneficiari; descrierea lungă doar dacă titlul nu spune nimic
  const scurt = [a.titlu, a.beneficiari].filter(Boolean).join(' ');
  const gasite = teme.filter((x) => x.re.test(scurt)).map((x) => x.id);
  if (gasite.length) return gasite;
  const tot = [scurt, a.descriere].filter(Boolean).join(' ');
  return teme.filter((x) => x.re.test(tot)).map((x) => x.id).slice(0, 1);
}
