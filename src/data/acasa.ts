// Conținutul primei pagini, preluat de pe smart.org.ro (slider, casete, programe SMART, parteneri).
// Imaginile sunt încă pe serverul WordPress; `npm run media:local` le copiază în site înainte de lansare.
const U = 'https://www.smart.org.ro/wp-content/uploads/';
const W = 'https://www.smart.org.ro/';

export const slideuri = [
  { eticheta: 'București-Ilfov', titlu: 'Digitalizare IMM', text: 'Transformare digitală avansată pentru IMM-urile din București și Ilfov.', imagine: U + 'selective-focus-of-analysts-working-on-information-security-with-digital-devices-and-papers-in.jpg', link: '/programe/bucuresti-ilfov-digitalizare-avansata-imm', buton: 'Detalii finanțare' },
  { eticheta: 'PoCIDIF', titlu: 'Finanțare pentru soluții IT inovative', text: 'Dezvoltare prin inovare și tehnologii avansate, la nivel național.', imagine: U + 'tehnologii-servere-date-1170x646-1.jpg', link: '/programe/pocidif-produse-noi-inovative', buton: 'Detalii finanțare' },
  { eticheta: 'Nord-Est', titlu: 'Modernizarea microîntreprinderilor', text: 'Investiții pentru microîntreprinderile din Bacău, Botoșani, Iași, Neamț, Suceava și Vaslui.', imagine: U + 'three-little-groups-of-business-people-discussing-working-points-at-break.jpg', link: '/programe/nord-est-modernizarea-microintreprinderilor-apel2', buton: 'Detalii finanțare' },
  { eticheta: 'Mediul rural', titlu: 'Investiții pentru struguri de masă și hamei', text: 'Sprijin pentru fermierii care investesc în culturi de hamei și struguri de masă.', imagine: U + 'investitii-hamei-si-struguri.jpg', link: '/programe/rural-dr17-hamei-struguri', buton: 'Detalii finanțare' },
  { eticheta: 'Start-Up Nation', titlu: 'Înființare întreprinderi noi', text: 'Finanțare pentru antreprenorii care pornesc o afacere nouă.', imagine: U + 'young-business-team-e1713871676763.jpg', link: '/programe/startup-nation', buton: 'Detalii program' },
  { eticheta: 'Sud-Est', titlu: 'Creșterea competitivității microîntreprinderilor', text: 'Pentru firmele din Brăila, Buzău, Constanța, Galați, Tulcea și Vrancea.', imagine: U + 'cnc-laser-cutting-of-metal-modern-industrial-technology-.jpg', link: '/programe/sud-est-cresterea-competitivitatii-microintreprinderilor', buton: 'Detalii finanțare' },
  { eticheta: 'Proiecte SMART', titlu: 'Pentru sprijinirea comunității', text: 'Ca să dezvoltăm afaceri și oameni de succes, pentru că este posibil, firesc pentru o societate care se respectă și, cel mai important, SMART.', imagine: U + 'slide2-3x.jpg', link: '/proiecte', buton: 'Descoperă proiectele' },
];

export const caseteSmart = [
  { titlu: 'Consultanță fonduri europene', text: 'Accesează fonduri nerambursabile cu sprijinul consultanților noștri.', link: '/servicii/consultanta-fonduri-europene', buton: 'Consultanță', icon: 'chat' },
  { titlu: 'Finanțare nerambursabilă SMART', text: 'Descoperă cele mai recente apeluri și cum poți beneficia de sprijin nerambursabil.', link: '/finantari', buton: 'Detalii', icon: 'euro' },
  { titlu: 'Proiecte implementate cu succes', text: 'Consultă proiectele deja implementate și inspiră-te din poveștile noastre.', link: '/proiecte', buton: 'Proiecte', icon: 'stea' },
];

// Programele prezentate de SMART pe site-ul actual (articole proprii cu ghid și condiții).
export const programeSmart = {
  nationale: [
    { titlu: 'Dezvoltare prin inovare și tehnologii avansate', zona: 'Național', imagine: U + 'tehnologii-servere-date-1170x646-1.jpg', link: '/programe/pocidif-produse-noi-inovative' },
    { titlu: 'Instalații autonome de stocare în baterii a energiei electrice', zona: 'Național', imagine: U + 'stocare-baterii-1170x635-1.jpg', link: '/programe/national-stocare-energie-baterii' },
    { titlu: 'e-MOVE RO: infrastructură pentru mobilitate cu emisii zero', zona: 'Național', imagine: U + 'transport-verde.jpg', link: '/programe/national-e-move-ro' },
    { titlu: 'e-DRIVE: înlocuirea flotei întreprinderilor', zona: 'Național', imagine: U + 'e-drive-1170x635-1.png', link: '/programe/national-e-drive' },
    { titlu: 'e-MOBILITY RO: infrastructură de reîncărcare a vehiculelor electrice', zona: 'Național', imagine: U + 'statie-reincarcare-vehicule-electrice.jpg', link: '/programe/national-e-mobility-ro' },
    { titlu: 'Proof of Concept: model conceptual inovativ', zona: 'București-Ilfov', imagine: U + 'Codex-Image-24-Aug-2026-18_25_07B-1536x864.jpg', link: '/programe/bucuresti-ilfov-proof-of-concept' },
  ],
  regionale: [
    { titlu: 'Creșterea participării femeilor pe piața muncii', zona: '7 regiuni', imagine: U + 'smart.org-cresterea-participarii-femeilor-piata-muncii-768x424.jpg', link: '/programe/peo-cresterea-participarii-femeilor-pe-piata-muncii' },
    { titlu: 'Sprijin pentru inovare în IMM', zona: 'Vest', imagine: U + 'inovare_imm_vest-768x512.jpg', link: '/programe/vest-sprijin-inovare-imm' },
    { titlu: 'Investiții pentru modernizarea microîntreprinderilor', zona: 'Nord-Est', imagine: U + 'three-little-groups-of-business-people-discussing-working-points-at-break-1536x1024.jpg', link: '/programe/nord-est-modernizarea-microintreprinderilor-apel2' },
    { titlu: 'Transformare digitală avansată IMM', zona: 'București-Ilfov', imagine: U + 'digitalizare-1170x635-1-768x417.jpg', link: '/programe/bucuresti-ilfov-digitalizare-avansata-imm' },
    { titlu: 'Internaționalizare IMM-uri', zona: 'Nord-Vest', imagine: U + 'manufacturing-staff-engineer-in-production-of-factory-1-768x512.jpg', link: '/programe/prnordvest-internationalizare-imm' },
    { titlu: 'Creșterea competitivității microîntreprinderilor', zona: 'Sud-Est', imagine: U + 'cnc-laser-cutting-of-metal-modern-industrial-technology--1536x1024.jpg', link: '/programe/sud-est-cresterea-competitivitatii-microintreprinderilor' },
  ],
  rurale: [
    { titlu: 'PNS: modernizarea infrastructurii rutiere de bază', zona: 'Mediul rural', imagine: U + 'empty-rural-road-1536x1024.jpg', link: '/programe/mediul-rural-pns-modernizarea-infrastructurii-rutiere-de-baza' },
    { titlu: 'Investiții neproductive la nivel de fermă', zona: 'Mediul rural', imagine: U + 'smart.org_.ro-rural-dr19-perdele-naturale-protectie-ferma-.png', link: '/programe/rural-dr19-perdele-naturale-protectie-ferma' },
    { titlu: 'Dezvoltarea locală plasată sub responsabilitatea comunității', zona: 'Mediul rural', imagine: U + 'comunitate-rurala.jpg', link: '/programe/rural-dr36-dezvoltare-locala' },
    { titlu: 'Investiții în hamei și/sau struguri de masă', zona: 'Mediul rural', imagine: U + 'investitii-hamei-si-struguri.jpg', link: '/programe/rural-dr17-hamei-struguri' },
    { titlu: 'PNS: modernizarea infrastructurii de irigații', zona: 'Mediul rural', imagine: U + 'irrigation-system-in-function-1536x1024.jpg', link: '/programe/pns-modernizarea-infrastructurii-de-irigatii' },
    { titlu: 'PNS: modernizarea infrastructurii de acces agricolă', zona: 'Mediul rural', imagine: U + 'road-in-field-1536x1024.jpg', link: '/programe/mediul-rural-pns-modernizarea-infrastructurii-de-acces-agricola' },
  ],
};

export const imaginePresedinte = U + 'hp2-aboutx-nou.png';
export const imagineFinantari = U + 'finantari-proiecte-europene.jpg';
export const hartaDanube = U + 'danube-woods-map.png';
export const posterDanube = U + 'Danube-Woods-Route-project-poster-BSC-Kranj-e1720177821786-1.jpg';
export const huburi = {
  galati: U + '2019/02/smart-hub-2017-03-300x225.jpg',
  bucuresti: U + 'smart-hub-bucuresti-13-300x225.jpg',
};
export const parteneriAcasa = ['romactiv.jpg', 'jobsora.png', 'resourcing-innovation.jpg', 'acrafe.jpg', 'cms-software-espresso.jpg'].map((f) => U + f);
