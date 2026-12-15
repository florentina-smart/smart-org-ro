// Meniul principal — aceeași structură ca pe smart.org.ro, cu o scurtă descriere pentru fiecare pagină
// și o casetă de recomandare în fiecare meniu derulant.
export type LinkMeniu = { label: string; href: string; descriere?: string; icon?: string };
export type ElementMeniu = LinkMeniu & {
  copii?: LinkMeniu[];
  recomandare?: { titlu: string; text: string; href: string; buton: string };
};

export const meniu: ElementMeniu[] = [
  {
    label: 'Asociația',
    href: '/asociatia',
    copii: [
      { label: 'Despre noi', href: '/asociatia', descriere: 'Cine suntem și ce ne propunem', icon: 'casa' },
      { label: 'Echipa', href: '/echipa', descriere: 'Consultanți, juriști și manageri de proiect', icon: 'oameni' },
      { label: 'Parteneri', href: '/parteneri', descriere: 'Organizațiile cu care lucrăm', icon: 'mana' },
      { label: 'SMART 500', href: '/smart-500', descriere: 'Comunitatea antreprenorilor SMART', icon: 'stea' },
      { label: 'Media', href: '/media', descriere: 'Apariții în presă și noutăți', icon: 'ziar' },
    ],
    recomandare: { titlu: 'Birouri în București și Galați', text: 'Vino la o discuție cu un consultant SMART, la birou sau online.', href: '/contact', buton: 'Date de contact' },
  },
  {
    label: 'Servicii',
    href: '/servicii',
    copii: [
      { label: 'Consultanță fonduri europene', href: '/servicii/consultanta-fonduri-europene', descriere: 'Plan de afaceri, cerere de finanțare, implementare', icon: 'euro' },
      { label: 'Consiliere juridică finanțări', href: '/servicii/consiliere-juridica-finantari', descriere: 'Suport juridic de la depunere la finalizare', icon: 'balanta' },
      { label: 'Securitate cibernetică', href: '/servicii/securitate-cibernetica', descriere: 'Audit, ISO 27001 și training', icon: 'scut' },
      { label: 'Amprenta de carbon', href: '/servicii/amprenta-de-carbon', descriere: 'Măsurare, reducere și certificare ISO 14064', icon: 'frunza' },
    ],
    recomandare: { titlu: 'Programează o consultanță', text: 'Alegi ziua și ora, iar un consultant SMART te sună.', href: '/programare', buton: 'Alege o oră' },
  },
  {
    label: 'Finanțări',
    href: '/finantari',
    copii: [
      { label: 'Toate finanțările active', href: '/finantari', descriere: 'Apelurile urmărite zilnic de echipa SMART', icon: 'lista' },
      { label: 'Pentru firme', href: '/finantari?pentru=firme', descriere: 'IMM-uri, start-up-uri, antreprenori', icon: 'cladire' },
      { label: 'Pentru primării și instituții', href: '/finantari?pentru=public', descriere: 'UAT-uri, școli, instituții publice', icon: 'institutie' },
      { label: 'Pentru ONG-uri', href: '/finantari?pentru=ong', descriere: 'Asociații, fundații, servicii sociale', icon: 'inima' },
      { label: 'Pentru fermieri', href: '/finantari?pentru=rural', descriere: 'Agricultură și mediul rural', icon: 'spic' },
    ],
    recomandare: { titlu: 'Nu știi ce apel ți se potrivește?', text: 'Lasă-ne datele, iar un consultant SMART îți spune ce finanțări poți accesa.', href: '/informatii-finantari', buton: 'Informații și înscriere' },
  },
  {
    label: 'HUB',
    href: '/hub',
    copii: [
      { label: 'Smart Hub Galați', href: '/hub#galati', descriere: 'Strada Brăilei nr. 3', icon: 'pin' },
      { label: 'Smart Hub București', href: '/hub#bucuresti', descriere: 'Strada Blanduziei nr. 1', icon: 'pin' },
    ],
    recomandare: { titlu: 'Un loc pentru afacerea ta', text: 'Spații de lucru, săli de întâlnire, mentorat și evenimente.', href: '/hub', buton: 'Despre HUB' },
  },
  {
    label: 'Proiecte',
    href: '/proiecte',
    copii: [
      { label: 'Proiecte în derulare', href: '/proiecte#in-derulare', descriere: 'Ce implementăm acum', icon: 'ceas' },
      { label: 'Proiecte finalizate', href: '/proiecte#finalizate', descriere: 'Rezultatele de până acum', icon: 'bifa' },
      { label: 'Anunțuri achiziții', href: '/achizitii', descriere: 'Participare, atribuire, clarificări', icon: 'ziar' },
    ],
    recomandare: { titlu: 'Susține proiectele SMART', text: 'Prin donație, sponsorizare sau redirecționarea a 3,5% din impozit.', href: '/doneaza', buton: 'Donează' },
  },
  { label: 'Donează', href: '/doneaza' },
  { label: 'Contact', href: '/contact' },
];

// Pictogramele din meniu (contur, 24×24)
export const iconiteMeniu: Record<string, string> = {
  casa: 'M3 11 12 4l9 7v9H3Zm6 9v-6h6v6',
  oameni: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c0-3.3 2.7-6 6-6s6 2.7 6 6m1-9a3 3 0 1 0 0-6m2 15c0-2.5-1.3-4.6-3-5.5',
  mana: 'M7 12 4 15l5 5 3-3m-5-5 4-4 3 1 3-2 4 4-6 6-3-1-3 3m2-11 2 2',
  stea: 'm12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z',
  ziar: 'M4 5h13v14H6a2 2 0 0 1-2-2Zm13 4h3v8a2 2 0 0 1-2 2M8 9h5m-5 4h5m-5 4h3',
  euro: 'M17 6.5A7 7 0 1 0 17 17.5M4 10h10M4 14h10',
  balanta: 'M12 4v16m-6 0h12M5 8h14M5 8l-3 6a3 3 0 0 0 6 0Zm14 0-3 6a3 3 0 0 0 6 0Z',
  scut: 'M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6Zm-3 9 2 2 4-4',
  frunza: 'M5 19C5 10 11 5 20 4c0 9-5 15-14 15m0 0 7-7',
  lista: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  cladire: 'M4 21V5l8-2v18m0-12h8v12M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01M2 21h20',
  institutie: 'M3 21h18M5 21V10m14 11V10M9 21v-6h6v6M2 10l10-6 10 6',
  inima: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  spic: 'M12 21V11m0 0c0-4 3-7 7-7 0 4-3 7-7 7Zm0 0c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5ZM4 21h16',
  pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  ceas: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2',
  bifa: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-4-9 3 3 5-6',
};
