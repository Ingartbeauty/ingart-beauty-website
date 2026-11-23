# INGART Beauty weboldal – szerkesztési útmutató

Ez egy egyoldalas, statikus weboldal (sima HTML + CSS + JS, nincs build lépés).
A Netlify minden GitHub-push után automatikusan frissíti az élő oldalt (kb. 1 perc).

## Fájlok

| Mit akarsz módosítani | Melyik fájl |
|---|---|
| Szövegek, árak, GYIK, csapat, nyitvatartás, elérhetőségek | `index.html` |
| Színek (melyik szekció sötét/világos) | `css/theme.css` |
| Betűk, elrendezés, méretek | `css/style.css` |
| Képek | `images/` (a fájlnevet tartsd meg, vagy írd át az `index.html`-ben is) |

## Gyakori kérések

- **Szöveg átírása:** keresd meg a mondatot az `index.html`-ben, írd át, a HTML-jelölést (`<p>`, `<h3>` stb.) hagyd.
- **Új kép:** tölts fel egy `.jpg` fájlt az `images/` mappába (max. ~300 KB, lehetőleg 1600 px szélesség), majd írd át a megfelelő `<img src="images/...">` sort.
- **Új GYIK kérdés:** másold le egy meglévő `<details class="faq__item reveal">` blokkot, és írd át.
- **Új csapattag:** másold le egy `<article class="member reveal">` blokkot a `team` szekcióban. Fotóhoz a `member__photo--placeholder` div helyére `<img>` kerül.
- **Szekció színe:** a `css/theme.css`-ben a szekció osztályát (pl. `.laser`) tedd át a BLACK / MOCHA / CHAMPAGNE / IVORY csoportok egyikébe.
- **Időpontfoglalás link:** a Fresha cím (`fresha.com/hu/a/ingart-pmu-aesthetics-...`) több helyen szerepel az `index.html`-ben, keresd rá, és mindet cseréld.

## Állandó adatok

- Márkanév: INGART Beauty – PMU & Aesthetics, cégnév: Ingart Beauty Kft
- Cím: 1064 Budapest, Rózsa utca 64.
- Telefon: +36 30 359 3332 · E-mail: ingart.beauty@gmail.com
- Instagram: @ingart_beauty, @ingart_pmu
- Színek: Black `#171717`, Champagne `#E8DED1`, Ivory `#F7F4EF`, Soft Gold `#B39A7A`

## Szabályok

- A stílus: elegáns, minimalista, természetes. Ne adj hozzá harsány színeket vagy új betűtípusokat.
- Minden szöveg magyarul van; az angol verzió még nincs kész.
- Módosítás után nézd meg mobilon is (a menü és a nagy képek ott a legérzékenyebbek).
- Nagy módosítás előtt készíts külön ágat (branch), és a Netlify deploy preview-n ellenőrizd.
