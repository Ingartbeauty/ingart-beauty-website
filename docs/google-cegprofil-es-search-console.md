# Google Cégprofil és Search Console – beállítási útmutató

Mindkettőt az INGART Google-fiókjával (ingart.beauty@gmail.com) kell elvégezni. A weboldal oldaláról minden elő van készítve: a cím, a telefonszám és a nyitvatartás az oldalon és a keresőknek szánt strukturált adatokban is ugyanaz, mint amit lent meg kell adni. Fontos, hogy a Cégprofilban **betűre ugyanígy** szerepeljenek.

---

## 1. Google Cégprofil (a térképes találatokhoz)

A „sminktetoválás budapest” keresésnél a térképes hármas hozza a legtöbb foglalást. Ide a Cégprofil alapján lehet bekerülni.

**Létrehozás:** https://business.google.com → „Kezelés most” → jelentkezz be az INGART fiókkal. Ha a szalon már szerepel a térképen, a rendszer felajánlja az átvételét.

### Megadandó adatok

| Mező | Érték |
|---|---|
| Cégnév | INGART Beauty – PMU & Aesthetics |
| Elsődleges kategória | Sminktetováló szalon (angolul: Permanent make-up clinic) |
| További kategóriák | Szépségszalon · Arcápoló szalon · Lézeres szőrtelenítő szolgáltatás · Tetoválás-eltávolító szolgáltatás |
| Cím | 1064 Budapest, Rózsa utca 64. |
| Telefon | +36 30 359 3332 |
| Webhely | a végleges domain (pl. https://ingartbeauty.hu) |
| Időpontfoglalás linkje | https://www.fresha.com/hu/a/ingart-pmu-aesthetics-budapest-rozsa-utca-64-vfjm9iuh |
| Nyitvatartás | Hétfő–péntek 9:00–19:00, szombat–vasárnap zárva. Jelöld be: „Csak előzetes bejelentkezéssel”. |

A cégnévbe ne kerüljön kulcsszó (pl. „sminktetoválás Budapest”), mert a Google felfüggesztheti miatta a profilt.

### Leírás (bemásolható, 750 karakteren belül)

> Az INGART Beauty – PMU & Aesthetics prémium sminktetováló és esztétikai szalon Budapest VI. kerületében. Púderes szemöldöktetoválás (Fluffy Brows), ajaktetoválás (Shik Lips), szemhéjtetoválás (Golden Eyeshadow) és szempillasűrítés személyre szabott tervezéssel és előrajzolással. Arckezeléseink: koreai mikrotűs kezelések, Green Peel gyógynövényes bőrmegújítás, szempilla lifting. Régi sminktetoválás lézeres és enzimes eltávolítását, valamint lézeres szőrtelenítést is vállalunk. A szalont Szologhjan Inga nemzetközi sminktetováló mester, versenybíró és oktató vezeti. Időpontfoglalás online, azonnali visszaigazolással.

### Szolgáltatások (egyenként felvéve, rövid leírással)

Szemöldöktetoválás · Ajaktetoválás · Szemhéjtetoválás · Szempillasűrítés · Sminktetoválás korrekció · Koreai mikrotűs arckezelés · Green Peel · Szempilla lifting · Szemöldöklaminálás · Lézeres tetoválás-eltávolítás · Enzimes tetoválás-eltávolítás · Lézeres szőrtelenítés · Sminktetováló továbbképzés

A leírásokhoz a weboldal megfelelő aloldalának bevezetője használható.

### Fotók

- Legalább 10 kép: bejárat és utcafront, recepció, kezelőszoba, csapat, 5–6 gyógyult munka.
- Logó és borítókép.
- Havonta 2–3 új fotó feltöltése segít a helyezésnek.

### Vélemények

A térképes helyezést a vélemények száma és frissessége erősen befolyásolja. A Fresha 5,0-s értékelése itt nem számít, a Google-véleményeket külön kell gyűjteni.

1. A Cégprofilban: „Kérj véleményeket” → rövid link másolása.
2. Kezelés után 1–2 nappal küldd el a vendégnek. Minta:

> Szia! Köszönjük, hogy nálunk jártál. Sokat segítene, ha néhány mondatban leírnád a tapasztalatodat a Google-ön: [link]. Előre is köszönjük! INGART Beauty

3. Minden véleményre válaszolj néhány napon belül, a kritikusra is, nyugodt hangon.

Véleményért kedvezményt vagy ajándékot adni tilos a Google szabályai szerint.

### Ellenőrzés

A Google videós vagy postai ellenőrzést kér. A videón a bejárat, a cégtábla és a belső tér látsszon. A profil az ellenőrzés után jelenik meg.

---

## 2. Google Search Console (a Google-találatok méréséhez)

Itt látszik, milyen keresésekre jelenik meg az oldal, hányadik helyen, és van-e indexelési hiba.

1. https://search.google.com/search-console → jelentkezz be az INGART fiókkal.
2. „Tulajdon hozzáadása” → **URL-előtag** típus → a végleges cím, pl. `https://ingartbeauty.hu`.
3. Ellenőrzési mód: **HTML-címke**. A Google ad egy ilyen sort:
   `<meta name="google-site-verification" content="XXXXXXXX">`
   Ezt küldd el a fejlesztőnek, vagy kérd meg Claude-ot: „Tedd be ezt a Search Console ellenőrző címkét az oldal fejlécébe.” A helye: `src/_includes/base.njk`, a `<head>` részben.
4. A közzététel után kattints az „Ellenőrzés” gombra.
5. Bal oldalt: **Webhelytérképek** → írd be: `sitemap.xml` → Küldés. A webhelytérkép automatikusan frissül minden új aloldallal és blogcikkel.
6. Az **URL-ellenőrzés** mezőbe másold be a főoldalt és a négy legfontosabb aloldalt, és kérj indexelést:
   - `/sminktetovalas-budapest/`
   - `/szemoldoktetovalas-budapest/`
   - `/ajaktetovalas-budapest/`
   - `/sminktetovalas-eltavolitas-budapest/`

### Mit érdemes figyelni havonta

- **Teljesítmény → Lekérdezések:** mire jelenik meg az oldal, és hányadik helyen. A 8–20. helyen álló kifejezésekre érdemes blogcikket írni.
- **Oldalak:** van-e „Nincs indexelve” hiba.
- **Fejlesztések:** a GYIK és a morzsamenü strukturált adatai hibátlanok-e.

---

## 3. Saját domain

A keresőoptimalizálás a végleges domainen kezdődik el igazán. A `valami.netlify.app` cím csak előnézetre jó.

1. A domaint az Ingart Beauty Kft nevére kell regisztrálni.
2. Netlify → Domain management → Add a domain. A Netlify megmutatja, milyen DNS-beállítás kell a regisztrátornál.
3. A weboldal a domaint automatikusan átveszi: a canonical címek, a webhelytérkép és a strukturált adatok a Netlify elsődleges domainjét használják, kézzel semmit nem kell átírni.
