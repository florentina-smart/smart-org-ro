// Construiește un link care funcționează și local, și pe GitHub Pages (subfolder),
// și pe domeniul final. Folosiți mereu url('/pagina') în loc de '/pagina'.
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

export const formatData = (d: Date) =>
  d.toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });

export const etichetaStatus = {
  activ: 'Activ',
  'in-curand': 'În curând',
  inchis: 'Închis',
} as const;

export const etichetaProgram = {
  national: 'Național',
  regional: 'Regional',
  rural: 'Rural',
  altele: 'Altele',
} as const;

export const etichetaAchizitie = {
  participare: 'Anunț de participare',
  atribuire: 'Anunț de atribuire',
  clarificare: 'Clarificare',
} as const;
