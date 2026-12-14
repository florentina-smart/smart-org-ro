# smart.org.ro — site nou

Site-ul nou al Centrului de Dezvoltare SMART, construit cu [Astro](https://astro.build) și Tailwind CSS.
Rezultatul este un site static (doar fișiere HTML/CSS), deci foarte rapid și ușor de găzduit oriunde.

Conținutul (servicii, echipă, 42 de proiecte, parteneri, anunțuri de achiziții, date de contact) și
identitatea vizuală (sigla, culorile, fonturile Montserrat și Open Sans) sunt preluate din site-ul actual.

## Unde se vede

| Mediu | Adresă | Cum se publică |
|---|---|---|
| **Local** | http://localhost:4321 | `npm run dev` pe calculatorul vostru |
| **Test** | https://florentina-smart.github.io/smart-org-ro/ | automat, la fiecare push pe `main` și zilnic dimineața |
| **Producție** | https://smart.org.ro | manual, din GitHub → Actions → „Producție – hosting propriu” |

Varianta de test are o bandă „Variantă de test” și nu este indexată de Google.

## Prima configurare (o singură dată)

1. **Activați GitHub Pages:** Settings → Pages → *Source*: **GitHub Actions**.
2. În tab-ul **Actions**, rulați din nou „Test – GitHub Pages” (prima rulare eșuează dacă Pages nu era activat).
3. Pentru producție (mai târziu): adăugați în Settings → Secrets and variables → Actions
   `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_DIR`.

## Finanțări

Pagina **Finanțări** și panoul „Termene care se apropie” de pe prima pagină folosesc automat datele de pe
[finantari.smart.org.ro](https://finantari.smart.org.ro) (fișierul `data.json`, din repository-ul `iulian-smart/finantari-active`).
Nu se editează nimic aici: când se actualizează platforma de finanțări, site-ul preia lista la următorul build.
Dacă datele nu pot fi descărcate, build-ul folosește copia din `src/data/finantari-snapshot.json`.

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
| Adrese, telefoane, e-mail, IBAN, rețele sociale | `src/data/site.ts` |
| Linkuri spre programare, formulare, Declarația 230 | `src/data/site.ts` (`linkuriExterne`) |
| Echipa și siglele partenerilor | `src/data/echipa.ts` |
| Proiecte | `src/content/proiecte/*.md` |
| Anunțuri achiziții | `src/content/achizitii/*.md` |
| Servicii | `src/content/servicii/*.md` |
| Pagini (Asociația, Contact, Donează, HUB…) | `src/pages/*.astro` |

Programarea cu plată și formularele (eligibilitate, securitate, amprentă, voluntariat, 3,5%) trimit deocamdată
spre paginile existente din WordPress. Când le mutați, schimbați doar linkurile din `src/data/site.ts`.

## Imagini și documente

Fotografiile și PDF-urile se încarcă încă de pe serverul WordPress. **Înainte de lansare**, rulați o dată:

```bash
npm run media:local
```

Scriptul le descarcă în `public/media/` și înlocuiește adresele în fișiere. Apoi faceți commit și push.

## Import din WordPress

Pentru alte pagini sau articole din site-ul vechi: `npm run import:wp` — rezultatul ajunge în `wp-export/`
(nu se urcă pe GitHub), de unde se copiază ce trebuie în `src/content/`.

## Publicare pe smart.org.ro (când site-ul e gata)

1. Rulați `npm run media:local` și urcați modificările.
2. Faceți **backup complet** la site-ul WordPress (fișiere + bază de date).
3. Mutați fișierele WordPress din folderul site-ului într-un folder de arhivă (altfel `index.php`
   și `.htaccess` ale WordPress au prioritate față de noul `index.html`).
4. GitHub → **Actions** → „Producție – hosting propriu” → **Run workflow** → scrieți `PUBLICA`.
5. Verificați site-ul. Dacă e o problemă, restaurați backup-ul.
