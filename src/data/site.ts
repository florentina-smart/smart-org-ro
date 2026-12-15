// Datele de contact și linkurile principale ale asociației (preluate de pe smart.org.ro).
export const contact = {
  email: 'office@smart.org.ro',
  birouri: [
    { oras: 'Galați', adresa: 'Strada Brăilei nr. 3, etaj 1', telefon: '+40 31 824 15 97' },
    { oras: 'București', adresa: 'Strada Blanduziei nr. 1, sector 2', telefon: '+40 31 824 15 90' },
  ],
  parteneriRegionali: [
    { oras: 'Craiova', nume: 'NOSCE Consulting' },
    { oras: 'Iași', nume: 'Upsize Wize' },
  ],
  social: [
    { nume: 'Facebook', url: 'https://www.facebook.com/centruldedezvoltaresmart/' },
    { nume: 'LinkedIn', url: 'https://www.linkedin.com/company/centrul-de-dezvoltare-smart' },
    { nume: 'YouTube', url: 'https://www.youtube.com/@centruldedezvoltaresmart' },
  ],
  program: 'Luni–Vineri, 09:00–18:00',
  cui: 'RO15567810',
  iban: 'RO82UGBI0000152005901RON',
  banca: 'Garanti Bank, Galați',
};

// Paginile de programare și formularele sunt acum pe site-ul nou; aici rămân serviciile externe pe care le încorporează.
export const linkuriExterne = {
  programare: '/programare',
  informatiiFinantari: '/informatii-finantari',
  formularSecuritate: '/servicii/securitate-cibernetica#oferta',
  formularAmprenta: '/servicii/amprenta-de-carbon#oferta',
  redirectioneaza: 'https://www.smart.org.ro/redirectioneaza-35/', // formular WordPress: de înlocuit (vezi README)
  voluntar: 'https://www.smart.org.ro/devino-voluntar/',           // formular WordPress: de înlocuit (vezi README)
  donatieOnline: 'https://buy.stripe.com/8x2eVd9Jiaosf0PbsFbZe00',
  contractSponsorizare: 'https://smart.org.ro/wp-content/uploads/2025/07/Contract_sponsorizare_Asociatia_Centrul_de_Dezvoltare_SMART_2025_formular_177.zip',
  finantariPlatforma: 'https://finantari.smart.org.ro/',
};

// Servicii externe încorporate în pagini
export const embed = {
  programare: 'https://centrulsmart.youcanbook.me?embed=true',
  eligibilitate: 'https://forms.monday.com/forms/embed/c133536ab6bc2889163415c6e607aab1?r=use1',
  securitate: 'https://forms.monday.com/forms/embed/a9c961b063a588815c1e004507944d40?r=use1',
  amprenta: 'https://forms.monday.com/forms/embed/9e311e5af339754bb9d63c43cc7fe399?r=use1',
};
