// Conținutul primei pagini, preluat de pe smart.org.ro (slider, casete, programe SMART, parteneri).
// Imaginile sunt încă pe serverul WordPress; `npm run media:local` le copiază în site înainte de lansare.
const U = 'https://www.smart.org.ro/wp-content/uploads/';
const W = 'https://www.smart.org.ro/';

// Slide-ul de final al sliderului (celelalte slide-uri sunt apelurile deschise de pe finantari.smart.org.ro)
export const slideProiecte = { eticheta: 'Proiecte SMART', titlu: 'Pentru sprijinirea comunității', text: 'Ca să dezvoltăm afaceri și oameni de succes, pentru că este posibil, firesc pentru o societate care se respectă și, cel mai important, SMART.', imagine: U + 'slide2-3x.jpg', link: '/proiecte', buton: 'Descoperă proiectele' };

export const caseteSmart = [
  { titlu: 'Consultanță fonduri europene', text: 'Accesează fonduri nerambursabile cu sprijinul consultanților noștri.', link: '/servicii/consultanta-fonduri-europene', buton: 'Consultanță', icon: 'chat' },
  { titlu: 'Finanțare nerambursabilă SMART', text: 'Descoperă cele mai recente apeluri și cum poți beneficia de sprijin nerambursabil.', link: '/finantari', buton: 'Detalii', icon: 'euro' },
  { titlu: 'Proiecte implementate cu succes', text: 'Consultă proiectele deja implementate și inspiră-te din poveștile noastre.', link: '/proiecte', buton: 'Proiecte', icon: 'stea' },
];



export const imaginePresedinte = U + 'hp2-aboutx-nou.png';
export const imagineFinantari = U + 'finantari-proiecte-europene.jpg';
export const hartaDanube = U + 'danube-woods-map.png';
export const posterDanube = U + 'Danube-Woods-Route-project-poster-BSC-Kranj-e1720177821786-1.jpg';
export const huburi = {
  galati: U + '2019/02/smart-hub-2017-03-300x225.jpg',
  bucuresti: U + 'smart-hub-bucuresti-13-300x225.jpg',
};
export const parteneriAcasa = ['romactiv.jpg', 'jobsora.png', 'resourcing-innovation.jpg', 'acrafe.jpg', 'cms-software-espresso.jpg'].map((f) => U + f);
