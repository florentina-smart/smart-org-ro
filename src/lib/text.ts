// Transformă textul din datele de finanțări în HTML sigur:
// - caracterele speciale sunt protejate (nimic din date nu poate injecta cod în pagină);
// - **text** devine text îngroșat, iar stelele rămase fără pereche dispar.
const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function formatat(text?: string | null): string {
  if (!text) return '';
  return escape(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*\*/g, '');
}

// Același text, fără nicio formatare (pentru titluri, atribute, meta descrieri, căutare)
export const simplu = (text?: string | null) => (text ?? '').replace(/\*\*/g, '');
