# INGART Beauty – PMU & Aesthetics · weboldal

Többoldalas statikus weboldal [Eleventy](https://www.11ty.dev/) sablonrendszerrel. GitHub + Netlify.

## Felépítés

```
├── src/                     forrás (ezt szerkesztjük)
│   ├── _data/               tartalom és beállítások
│   │   ├── site.js          cím, telefon, nyitvatartás, linkek
│   │   ├── services.js      12 szolgáltatás-aloldal szövege, ára, GYIK-je
│   │   ├── team.js          csapattagok
│   │   ├── works.json       Munkáink képei
│   │   ├── nav.json         menü
│   │   └── eleventyComputed.js   strukturált adatok (schema.org)
│   ├── _includes/           közös keret (fejléc, lábléc), blogsablon
│   ├── blog/                blogcikkek (.md)
│   ├── css/  js/  images/
│   ├── index.njk            kezdőlap
│   ├── services.njk         szolgáltatás-aloldal sablon
│   ├── team.njk, csapat.njk csapat
│   ├── munkaink.njk         szűrhető portfólió
│   └── sitemap.njk, robots.njk, feed.njk
├── docs/
│   ├── blog-iro.md          a heti AI-blogíró teljes folyamata
│   ├── blog-temak.md        témasor és kulcsszóterv
│   └── google-cegprofil-es-search-console.md
├── CLAUDE.md                szerkesztési útmutató (Claude-nak és a tulajdonosnak)
├── eleventy.config.js
├── netlify.toml             build: npm run build → _site
└── package.json
```

## Parancsok

```bash
npm install      # egyszer
npm start        # helyi előnézet: http://localhost:8765
npm run build    # kész oldal a _site mappába
```

## Közzététel

A Netlify a `main` ágra érkező minden push után lefuttatja az `npm run build` parancsot, és a `_site` mappát teszi ki. Pull requesthez előnézeti linket készít; a blog piszkozatai (`draft: true`) csak ott látszanak.

## SEO

- Szolgáltatásonként külön aloldal, kulcsszavas címmel (pl. `/szemoldoktetovalas-budapest/`).
- Oldalanként egyedi `<title>`, leírás, egyetlen H1, canonical cím.
- Strukturált adatok: BeautySalon (cím, nyitvatartás, koordináták), Service, FAQPage, BreadcrumbList, Person, BlogPosting.
- `sitemap.xml` és `robots.txt` automatikusan készül. A domain a Netlify `URL` környezeti változójából jön.

## Nyitott tartalmi kérdések

- Nagy felbontású fotók (a mostaniak Instagram- és Fresha-előnézetek).
- Noémi saját munkái és szempillasűrítés-képek a Munkáink oldalra.
- A „INGART stúdió” jelölésű hat munka szakemberének megnevezése.
- Inga versenyeredményeinek megerősítése (a nagyköveti plakátjáról olvastuk le).
- Árak megerősítése (a Fresha oldalról származnak, 2026. novemberi állapot).
- Adatkezelési tájékoztató és az impresszum hiányzó adatai (cégjegyzékszám, adószám, tárhelyszolgáltató).
- Angol nyelvű változat.
