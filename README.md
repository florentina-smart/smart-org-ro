# smart.org.ro — site nou

Site-ul nou al Centrului de Dezvoltare SMART, construit cu [Astro](https://astro.build) și Tailwind CSS.
Rezultatul este un site static (doar fișiere HTML/CSS), deci foarte rapid și ușor de găzduit oriunde.

## Unde se vede

| Mediu | Adresă | Cum se publică |
|---|---|---|
| **Local** | http://localhost:4321 | `npm run dev` pe calculatorul vostru |
| **Test** | https://florentina-smart.github.io/smart-org-ro/ | automat, la fiecare push pe `main` |
| **Producție** | https://smart.org.ro | manual, din GitHub → Actions → „Producție – hosting propriu” |

Varianta de test are o bandă „Variantă de test” și nu este indexată de Google.

## Prima configurare (o singură dată)

1. **Activați GitHub Pages:** Settings → Pages → *Source*: **GitHub Actions**.
2. Mergeți la tab-ul **Actions** și rulați din nou „Test – GitHub Pages” dacă prima rulare a eșuat înainte de pasul 1.
3. Pentru producție (mai târziu): adăugați în Settings → Secrets and variables → Actions
   `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_DIR`.

## Lucru local

Aveți nevoie de [Node.js](https://nodejs.org) 22 sau mai nou.

```bash
git clone https://github.com/florentina-smart/smart-org-ro.git
cd smart-org-ro
npm install
npm run dev        # deschideți http://localhost:4321
```

## Unde se modifică ce

| Ce | Unde |
|---|---|
| Culori, fonturi | `src/styles/global.css` (secțiunea `@theme`) |
| Meniul | `src/data/navigatie.ts` |
| Antet / subsol | `src/components/Header.astro`, `Footer.astro` |
| Apeluri de finanțare | `src/content/finantari/*.md` |
| Proiecte | `src/content/proiecte/*.md` |
| Anunțuri achiziții | `src/content/achizitii/*.md` |
| Servicii | `src/content/servicii/*.md` |
| Documente PDF | `public/documente/` |
| Pagini simple (Asociația, Echipa, Contact…) | `src/pages/*.astro` |

Fiecare fișier `.md` are sus câmpurile obligatorii (titlu, status, termen etc.).
Copiați un fișier existent și modificați-l — dacă un câmp lipsește, build-ul vă spune exact ce.

Fișierele care încep cu `exemplu-` sunt conținut de probă: ștergeți-le după ce adăugați conținutul real.

## Import din WordPress

Scriptul preia paginile și articolele din site-ul actual prin API-ul WordPress:

```bash
npm run import:wp
```

Rezultatul ajunge în `wp-export/` (nu se urcă pe GitHub): un fișier Markdown pentru fiecare pagină
și lista cu toate imaginile/documentele (`fisiere-media.txt`). Textele se verifică și se copiază
manual în `src/content/` — paginile Elementor conțin mult cod de layout.

## Publicare pe smart.org.ro (când site-ul e gata)

1. Faceți **backup complet** la site-ul WordPress (fișiere + bază de date).
2. Mutați fișierele WordPress din folderul site-ului într-un folder de arhivă (altfel `index.php`
   și `.htaccess` ale WordPress au prioritate față de noul `index.html`).
3. GitHub → **Actions** → „Producție – hosting propriu” → **Run workflow** → scrieți `PUBLICA`.
4. Verificați site-ul. Dacă e o problemă, restaurați backup-ul.
