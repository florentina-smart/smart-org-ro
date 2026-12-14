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
  cui: 'RO15567810',
  iban: 'RO82UGBI0000152005901RON',
  banca: 'Garanti Bank, Galați',
};

// Fluxurile care încă rulează pe site-ul WordPress (programare cu plată, formulare).
// Când le mutați pe noul site, schimbați doar aici.
export const linkuriExterne = {
  programare: 'https://www.smart.org.ro/programare-consultanta/',
  verificaEligibilitatea: 'https://www.smart.org.ro/verifica-eligibilitatea/',
  formularSecuritate: 'https://www.smart.org.ro/formular-securitate-cibernetica/',
  formularAmprenta: 'https://www.smart.org.ro/formular-amprenta-carbon/',
  redirectioneaza: 'https://www.smart.org.ro/redirectioneaza-35/',
  voluntar: 'https://www.smart.org.ro/devino-voluntar/',
  donatieOnline: 'https://www.smart.org.ro/doneaza/',
  finantariPlatforma: 'https://finantari.smart.org.ro/',
};
