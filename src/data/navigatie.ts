// Meniul principal. Modificați aici și se schimbă peste tot pe site.
export type LinkMeniu = { label: string; href: string; copii?: LinkMeniu[] };

export const meniu: LinkMeniu[] = [
  {
    label: 'Asociația',
    href: '/asociatia',
    copii: [
      { label: 'Despre noi', href: '/asociatia' },
      { label: 'Echipa', href: '/echipa' },
      { label: 'Parteneri', href: '/parteneri' },
      { label: 'SMART 500', href: '/smart-500' },
      { label: 'Media', href: '/media' },
    ],
  },
  { label: 'Servicii', href: '/servicii' },
  { label: 'Finanțări', href: '/finantari' },
  {
    label: 'HUB',
    href: '/hub',
    copii: [
      { label: 'Smart Hub Galați', href: '/hub#galati' },
      { label: 'Smart Hub București', href: '/hub#bucuresti' },
    ],
  },
  {
    label: 'Proiecte',
    href: '/proiecte',
    copii: [
      { label: 'În derulare', href: '/proiecte#in-derulare' },
      { label: 'Finalizate', href: '/proiecte#finalizate' },
      { label: 'Anunțuri achiziții', href: '/achizitii' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];
