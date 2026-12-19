# INGART Beauty weboldal – szerkesztési útmutató

Többoldalas weboldal, Eleventy (11ty) sablonrendszerrel. A forrás a `src/` mappában van, ebből készül el a kész oldal. A Netlify minden GitHub-push után magától újraépíti és kiteszi (kb. 1 perc).

**Fontos:** a `_site/` mappát soha ne szerkeszd, az automatikusan készül. Mindig a `src/` alatt dolgozz.

## Mit hol találsz

| Mit akarsz módosítani | Melyik fájl |
|---|---|
| Telefon, cím, nyitvatartás, Fresha link, Instagram, Facebook | `src/_data/site.js` (egy helyen, mindenhol frissül) |
| Szolgáltatás-aloldalak szövege, árak, GYIK, Google-cím és -leírás | `src/_data/services.js` |
| Csapattagok bemutatkozása, díjak, fotó | `src/_data/team.js` |
| Árlista oldal | `src/arlista.njk` (a kezelésoldalak árai a `services.js`-ben is szerepelnek) |
| Munkáink képei | `src/_data/works.json` + kép az `src/images/works/` mappába |
| Menüpontok | `src/_data/nav.json` |
| Kezdőlap szövegei | `src/index.njk` |
| Blogcikkek | `src/blog/*.md` (cikkenként egy fájl) |
| Admin felületen feltöltött képek | `tartalom/kepek/*.json` + `tartalom/media/` (lásd `docs/admin.md`) |
| Színek (melyik szekció sötét/világos) | `src/css/theme.css` |
| Fejléc, lábléc, közös keret | `src/_includes/base.njk` |
| Aloldalak kinézete | `src/css/pages.css` |

Az oldalak címei:

- `/` kezdőlap
- `/sminktetovalas-budapest/`, `/szemoldoktetovalas-budapest/`, `/ajaktetovalas-budapest/`, `/szemhejtetovalas-budapest/`, `/szempillasurites-budapest/`
- `/arckezelesek-budapest/`, `/koreai-mikrotus-arckezeles-budapest/`, `/green-peel-budapest/`, `/szempilla-lifting-budapest/`, `/szemoldoklaminalas-budapest/`
- `/sminktetovalas-eltavolitas-budapest/`, `/ingart-academy/`
- `/munkaink/` (a három szakember), `/munkaink/` (minden kép, szűrővel)
- `/munkaink/szologhjan-inga/`, `/munkaink/niki/`, `/munkaink/noemi/` (kép, bemutatkozás, munkák)
- `/csapat/` (Rólunk)
- `/arlista/`, `/blog/`, `/kapcsolat/`

Egy aloldal címét (slug) ne írd át, mert a Google már azon a címen ismeri. Ha mégis muszáj, a `netlify.toml`-ba átirányítás kell a régi címről.

## Gyakori kérések

**Új munka a Munkáink oldalra**

1. Tedd a képet az `src/images/works/` mappába. Fájlnév: `szakember-terulet-leiras.jpg`, ékezet nélkül, pl. `noemi-ajak-akvarell.jpg`. Két méret kell: a nagy kép (kb. 1400 px, legfeljebb 300 KB) az `images/works/` mappába, a bélyegkép (kb. 640 px széles) ugyanazon a néven az `images/works/t/` mappába. Az `img` a bélyegkép, a `full` a nagy kép; ha nincs `full`, a nagyításnál is az `img` látszik. A szolgáltatásoldalak és Inga oldalának külön galériái a `src/_data/galleries.json` fájlban vannak.
2. Adj hozzá egy sort a `src/_data/works.json` fájlhoz:

```json
{ "img": "/images/works/t/noemi-ajak-akvarell.jpg", "full": "/images/works/noemi-ajak-akvarell.jpg", "title": "Akvarell ajaktetoválás", "artist": "noemi", "cats": ["ajak"], "tags": "gyógyult természetes" }
```

- `artist`: `inga`, `niki`, `noemi` (ha nem tudni, ki készítette: `ingart`)
- `cats`: `szemoldok`, `ajak`, `szemhej`, `szempillasurites` (több is lehet)
- `tags`: szavak, amelyekre a keresőmező rátalál

A kép automatikusan megjelenik az Összes munka oldalon, a szakember saját oldalán és a megfelelő szolgáltatásoldalon.

**Ár vagy szöveg átírása egy kezelésnél:** `src/_data/services.js`, a kezelés blokkjában. Az ár három helyen szerepelhet: `facts`, `aside.rows` és `priceFromHuf` (ez utóbbi csak szám, a Google-nek).

**Új GYIK kérdés:** a kezelés `faq` listájába új `{ q: "...", a: "..." }` elem.

**Új csapattag:** új blokk a `src/_data/team.js` fájlban, fotó az `src/images/team/` mappába, és új sor a `src/_data/nav.json` „Rólunk” almenüjébe, valamint a `src/_data/worksMeta.json` fájlba.

**Blogcikk közzététele:** a cikk elején a `draft: true` sort írd át `draft: false`-ra. A piszkozat az éles oldalon nem látszik, csak az előnézeti linken.

**Blogcikk írása:** kövesd a `docs/blog-iro.md` teljes folyamatát (kutatás, szerkesztő, korrektor, végső nyelvtani ellenőrzés). Témák: `docs/blog-temak.md`.

## Helyben kipróbálni

```bash
npm install
npm start
```

Ezután a böngészőben: http://localhost:8765

## Szabályok

- **Stílus:** elegáns, minimalista, természetes. Ne adj hozzá harsány színeket vagy új betűtípusokat. Márkaszínek: Black `#171717`, Champagne `#E8DED1`, Ivory `#F7F4EF`, Soft Gold `#B39A7A`.
- **Hang:** tegezés, nyugodt és magabiztos, túlzás és felkiáltójelek nélkül.
- **Tények:** ne írj ki olyan árat, díjat, eredményt vagy vendégvéleményt, amit Inga nem erősített meg. Egészségügyi ígéret nem szerepelhet.
- **SEO:** minden oldalon egyetlen főcím (H1) van. A Google-cím (`metaTitle`) legfeljebb kb. 60, a leírás (`metaDesc`) 140–155 karakter.
- **Helyesírás:** sminktetoválás, szemöldöktetoválás, szempillasűrítés egybe; tartomány nagykötőjellel (4–5 hét); ár szóközzel tagolva (115 000 Ft).
- **Ellenőrzés:** módosítás után futtasd le: `npm run build`. Ha hiba nélkül lefut, mehet a commit. Nézd meg mobilon is.
- Nagyobb módosításnál dolgozz külön ágon, és a Netlify előnézeti linkjén ellenőrizd az eredményt, mielőtt a `main` ágra kerül.

## Állandó adatok

- INGART Beauty – PMU & Aesthetics, cégnév: Ingart Beauty Kft
- 1064 Budapest, Rózsa utca 64. · +36 30 359 3332 · ingart.beauty@gmail.com
- Instagram: @ingart_beauty, @ingart_pmu
- Csapat: Szologhjan Inga (alapító, mester, oktató), Niki, Noémi
- Nyitvatartás: bejelentkezés alapján, minden nap 8:00–20:00
- Ingához NEM lehet a Freshán foglalni, csak telefonon vagy üzenetben. Lézeres szőrtelenítés nincs.

- **GYIK-oldal (/gyik/)**: `src/gyik.njk` automatikusan összegyűjti minden kezelés `faq` listáját a `src/_data/services.js`-ből, és visszalinkel a kezelés oldalára. Kérdést csak a services.js-ben kell szerkeszteni.
- **Alsó fekete sáv** (`.bottom-bar`, `--bottom-bar` a pages.css-ben): a Netlify jelvényének helye, hogy ne takarja az időpontfoglaló gombot. Ha a jelvény megszűnik, a `--bottom-bar` értékét 0-ra lehet állítani.

- **Betűtípusok**: saját tárhelyről (`src/fonts/`, `src/css/fonts.css`), nem a Google szervereiről. Új betűtípust ugyanígy, fájlként kell hozzáadni.
- **Főoldali kezelésválasztó** („Melyik kezelés való neked?") és a főoldali GYIK az `src/index.njk`-ban van; a GYIK a sminktetoválás oldal első 4 kérdését veszi át a services.js-ből.

## 2026-12-16: Inga kérései
- Munkáink (`/munkaink/`, `src/munkaink.njk`) = az összes kép szűrőkkel, alatta a három szakember. A régi `/munkaink/osszes/` ide irányít át (netlify.toml). A tetováláseltávolítás és a szempilla lifting képei a `galleries.json`-ból kerülnek be, a területek listája a `worksMeta.json`-ban van.
- Kezelésoldalak: az oldalsó nyitókép kattintható (`data-gallery-open`), az oldal első galériáját nyitja meg; a „Munkáink” blokkban 4 kép látszik, de nagyításkor a terület összes képe lapozható (`data-lightbox-all`, `.work--more`).
- Menü: „Esztétikai kezelések” (URL maradt `/arckezelesek-budapest/`), „Tetováláseltávolítás”. A nyitóban INGART felirat + „Where Beauty Meets Art”.

## 2026-12-17: képek elöl, lapozható képsávban
- Kezelésoldalak (`services.njk`) és szakemberoldalak (`team.njk`): a nyitó után rögtön a képsáv jön (`.strip`, oldalra húzható, asztalon nyilakkal), utána a leírás. A sáv a terület / szakember összes képét tartalmazza; a nyilak kódja a `lightbox.js` végén van.
- Telefonon a kezelésoldalak nagy nyitóképe rejtve van, ha van képsáv (`.page-hero--has-strip`).

## 2026-12-17: süti-hozzájárulás
- Sütiablak: szöveg a `base.njk` végén (`#cookie`), működés a `src/js/consent.js`-ben, tájékoztató: `src/sutik.njk` (`/sutik/`). A lábléc „Sütibeállítások” pontja újra megnyitja.
- Mérőkód bekapcsolása: `src/_data/site.js` → `ga4Id` / `metaPixelId`. Csak hozzájárulás után töltődnek be (Consent Mode v2 alapból elutasítva). Új kódot NE tegyél közvetlenül a `base.njk`-ba, mert akkor hozzájárulás nélkül futna.
- A Kapcsolat oldali Google-térkép csak a „Külső tartalom” elfogadása vagy a „Térkép betöltése” gomb után töltődik be (`data-consent-embed`).

## 2026-12-17: kezelésválasztó kérdőív és szakember-portré
- Főoldal, „Melyik kezelés való neked?”: interaktív kérdőív. Kérdések és válaszok: `src/_data/quiz.json` (next = következő kérdés, result = a kezelés slugja, menu = a kezelés `menu` listájának sorszáma). Működés: `src/js/quiz.js`. Az eredménykártya szövege, tényei és a „Ki végzi” sor a `services.js` / `team.js` adataiból készül, ott kell módosítani.
- Szakemberoldal: a név fölött kis kerek portré (`.member-avatar`), telefonon a bemutatkozó blokkban is a kép van a név előtt.

## Főoldal nyitó telefonon (2026-12-17)
- 700 px alatt a nyitóban az eredeti kép (`src/images/inga-hero.jpg`) teljes szélességben látszik, alul sötétbe olvad, és erre úszik rá a név, a szlogen és a gombok. Külön kivágott kép nincs. Stílus: `pages.css`, „főoldal nyitó telefonon” blokk.
- 701–1024 px (iPad) és gép: az eredeti kép és a szöveg egymás mellett.
- A nyitóban három gomb van: Időpontot foglalok, Melyik kezelés való nekem?, Munkáink.
- Görgetésre a nyitókép helyben marad és lágyan eltűnik, a szöveg ráúszik: `src/js/hero.js` állítja a `--hp` (0–1) változót. Kipróbáláshoz: `/?hp=0.5`.
- A főoldalon nincs külön Inga-bemutatkozó blokk (2026-12-17 óta): a nyitókép Inga oldalára (`/munkaink/szologhjan-inga/`) visz, a nyitó után a Rólunk rész jön. A nyitó tényei (Magyar bajnok, 300+ értékelés stb.) az `index.njk`-ban, az értékelésszám a `site.js` `rating` sorában van.
- Képsorrend: a `works.json` sorrendje adja a galériák sorrendjét mindenhol (Munkáink, szakemberoldalak, kezelésoldalak). Ami elöl legyen, azt a fájl elejére kell tenni.
- Sorkizárt csak a hosszabb, folyó szöveg (`.prose > p`, Inga bemutatkozása, Rólunk), elválasztással. A rövid szövegek, kártyák, felsorolások nem. Stílus: `pages.css` vége.

## Térközök (2026-12-17)
- A szakaszok közti térköz a `--section` változó (`pages.css` vége, felülírja a `style.css` értékét). Ha valahol túl nagy vagy túl kicsi a hely, először ezt állítsd.
- Azonos hátterű, egymást követő szakaszoknál a második felső térköze 0 (`.guide + .about`, `.testimonials + .faq`, sima `.section` + `.faq--page`). Új szakasz beszúrásakor ezt ellenőrizd.

## 2026-12-17: Inga kérései, 3. kör
- **Szemöldöklaminálás** külön oldal (`/szemoldoklaminalas-budapest/`, `services.js`), a menüben az Esztétikai kezelések alatt. A szempilla lifting oldalon csak a pillakezelések és a combo maradt.
- **Kérdőív, két ajánlás:** a `quiz.json` válaszainál az `also` (result + menu) egy második kezelést ad; a kártyán „Emellett ajánljuk” sorként jelenik meg (`quiz.js`). Így működik a zsíros / aknés hegek válasz (Clear Balance + Green Peel Energy).
- **Munkáink kategóriák** (`worksMeta.json` → `kats`): Sminktetoválás (alap; terület, szakember és „Gyógyult eredmények” szűrő), Tetováláseltávolítás, Szempilla lifting, Szemöldök styling, Arckezelések. „Összes” nincs. Gyógyultnak az a kép számít, amelynek a címében vagy a `tags` mezőjében szerepel a „gyógyult” vagy a „healed” szó. A Szemöldök styling és az Arckezelések még üres: kép hozzáadásához a `munkaink.njk`-ban új `data-kat` forrás kell (pl. galéria a `galleries.json`-ban). Linkek: `/munkaink/?kategoria=lifting`, a régi `?szakember=` és `?terulet=` is működik.
- **Szalonképek:** `src/_data/salon.json` + `src/_includes/salon-strip.njk`, lapozható sáv a főoldalon és a Rólunk oldalon. Új kép: `src/images/salon-N.jpg` (kb. 1600 px) és egy sor a json-ba.
- **Rólunk:** Inga középen (`csapat.njk`, `.people--center`), telefonon legelöl.
- **Inga oldala:** `team.js` → `introFirst: true` (elöl a bemutatkozás, a munkák képsávja az oldal végén) és `introPhoto` (a bemutatkozás nagy képe). Niki és Noémi oldalán a képsáv maradt elöl.
- **Főoldal:** a Szolgáltatásaink kártyák kisebbek (`.pillars--compact`); a „Szakembereink és munkáik” alatt a Munkáink kategóriái (`.kat-list`).

## Szerkesztőfelület (/admin/)

- Decap CMS, GitHub-belépéssel (Netlify OAuth). Leírás és egyszeri beállítás: `docs/admin.md`.
- A sablonok a `worksAll` listát használják (works.json + feltöltött sminktetoválás képek), nem közvetlenül a `works`-öt. A többi kategória feltöltései: `feltoltott`.
- Új kategória vagy szakember esetén a `src/admin/config.yml` választólistáit és a `worksMeta.json` címkéit is bővíteni kell.
- A főoldali Szolgáltatásaink képei: `src/images/szolg-*.jpg` (4:3, 1200×900).

## 2026-12-19: angol változat (/en/)
- Az angol oldalak az `/en/` alatt vannak, saját angol címmel (pl. `/en/powder-brows-budapest/`, `/en/prices/`, `/en/portfolio/`). Blog és jogi oldalak csak magyarul vannak.
- **Sablonok:** `src/en/*.njk` (a magyar sablonok tükrei). Ha egy magyar sablon szerkezete változik, az angol párját is módosítani kell.
- **Szövegek:** `src/_data/en/` – `services.js` (kezelésoldalak), `team.js`, `quiz.js`, `nav.json`, `worksMeta.js`, `worksAll.js` (képcímek fordítása), `galleries.js`, `salon.js`, `site.js`. A fejléc, lábléc és sütiablak szövege mindkét nyelven: `src/_data/ui.js`.
- **Ár vagy tény változása:** a magyar ÉS az angol fájlban is át kell írni (`services.js` ↔ `en/services.js`, `arlista.njk` ↔ `en/prices.njk`, `team.js` ↔ `en/team.js`).
- **Nyelvi párok:** `src/_data/alt.js`. Ebből készül a `hreflang` jelölés és a fejléc HU | EN váltója (`.lang-switch`, a gombok mellett; telefonon a menügomb előtt). Új oldalpárnál ide kell felvenni.
- Az angol kezelésoldalakon a `slug` az angol cím, a `huSlug` a magyar oldalé (ez köti össze a galériákkal és a kérdőívvel).
- Új képcím vagy új kérdőív-válasz magyarul marad az angol oldalon, amíg a fordítása nem kerül be az `en/worksAll.js`, illetve `en/quiz.js` listájába.
- **Green Peel képek:** az oldal képsávja a `galleries.json` `green-peel-budapest` blokkjából jön (`src/images/gallery/greenpeel-NN.jpg` + `t/`), ugyanezek a képek a Munkáink „Arckezelések” kategóriájában is megjelennek. Angol felirat: `en/galleries.js`.

## 2026-12-19: Munkáink aloldalak
- `/munkaink/` = áttekintő: öt kategóriakártya, alatta „Gyógyult munkák” képsáv, majd a szakemberek (`src/munkaink.njk`).
- Kategória-aloldalak: `/munkaink/sminktetovalas/`, `/tetovalaseltavolitas/`, `/szempilla-lifting/`, `/szemoldok-styling/`, `/arckezelesek/`. Sablon: `src/munkaink-kat.njk` + `src/_includes/works-kat.njk` (közös az angollal: `src/en/portfolio-kat.njk`). Címek, Google-leírások: `worksMeta.json` → `kats` (angolul `en/worksMeta.js` → `katPages`).
- Szűrők: sminktetoválás = terület + szakember + gyógyult + keresés; arckezelések = szakember; a többinél nincs szűrő. Működés: `src/js/works.js`.
- Menü (`nav.json`): a Munkáink alatt az öt kategória és a „Gyógyult munkák” (`/munkaink/sminktetovalas/?gyogyult=1`) van; a szakemberek oldala a Rólunk oldalról és a Munkáink áttekintő aljáról érhető el.
- A régi `/munkaink/?kategoria=…`, `?terulet=…`, `?szakember=…` linkek automatikusan a megfelelő aloldalra visznek.
