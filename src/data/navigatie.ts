// Meniul principal — aceeași structură ca pe smart.org.ro.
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
  {
    label: 'Servicii',
    href: '/servicii',
    copii: [
      { label: 'Consultanță fonduri europene', href: '/servicii/consultanta-fonduri-europene' },
      { label: 'Consiliere juridică finanțări', href: '/servicii/consiliere-juridica-finantari' },
      { label: 'Securitate cibernetică', href: '/servicii/securitate-cibernetica' },
      { label: 'Amprenta de carbon', href: '/servicii/amprenta-de-carbon' },
    ],
  },
  { label: 'Finanțări', href: '/finantari' },
  { label: 'HUB', href: '/hub' },
  {
    label: 'Proiecte',
    href: '/proiecte',
    copii: [
      { label: 'Proiecte în derulare', href: '/proiecte#in-derulare' },
      { label: 'Proiecte finalizate', href: '/proiecte#finalizate' },
      { label: 'Anunțuri achiziții', href: '/achizitii' },
    ],
  },
  { label: 'Donează', href: '/doneaza' },
  { label: 'Contact', href: '/contact' },
];
