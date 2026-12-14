// Construiește un link care funcționează local, pe GitHub Pages (subfolder) și pe domeniul final.
// Folosiți url('/pagina') în loc de '/pagina'. Adresele complete (https://...) rămân neschimbate.
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

export const formatData = (d: Date) =>
  d.toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });

export const etichetaAchizitie = {
  participare: 'Anunț de participare',
  atribuire: 'Anunț de atribuire',
  clarificare: 'Clarificare',
} as const;
