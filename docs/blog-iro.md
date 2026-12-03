# INGART heti blogíró – működési leírás

Ez a fájl a heti blogcikk elkészítésének teljes menete. A felhőben futó, ütemezett Claude-feladat minden héten ezt követi lépésről lépésre. Kézi futtatásnál ugyanez érvényes.

**Eredmény:** hetente egy új cikk a `src/blog/` mappában, piszkozatként (`draft: true`), külön ágon, pull requestben. A cikk a Netlify előnézeti linkjén elolvasható és szerkeszthető. Az éles oldalra csak a jóváhagyás (merge) után kerül ki.

---

## 0. Szabályok, amelyek minden lépésre érvényesek

- **Semmit nem találunk ki.** Nincs kitalált idézet, vendégtörténet, statisztika, díj vagy ár. A szalonra vonatkozó tényeket csak a repóból vesszük: `src/_data/services.js`, `src/_data/team.js`, `src/_data/site.js`.
- **Minden külső állítás mögött elolvasott forrás áll.** A keresési találat összefoglalója nem forrás. Az oldalt meg kell nyitni, és az állítást ott kell megtalálni. A felhasznált források bekerülnek a cikk `sources` listájába.
- **Nincs egészségügyi ígéret.** Nem írunk gyógyulást, garantált eredményt, „fájdalommentes” vagy „kockázatmentes” kezelést. Ellenjavallatnál a szalon saját szabályait idézzük (pl. terhesség és szoptatás alatt nem vállalunk sminktetoválást).
- **Versenytársat nem nevezünk meg és nem minősítünk.**
- **A cikk piszkozat marad.** A blogíró soha nem állítja `draft: false`-ra, és soha nem mergel.

---

## 1. Témaválasztás és trendkutatás

1. Olvasd el a `docs/blog-temak.md` fájlt. Itt van a témasor, a célkulcsszavak és a már megírt cikkek listája.
2. Nézd meg a `src/blog/` mappát, hogy ne ismételj témát vagy kulcsszót.
3. **Nemzetközi trendkutatás** (webes keresés, legalább 4 különböző keresés, angolul és magyarul):
   - friss szakmai és szépségipari cikkek az elmúlt 3 hónapból (PMU, lip blush, powder brows, lash lift, K-beauty skincare, microneedling, herbal peel, tattoo removal),
   - szezonális szempont (pl. nyár előtt fényvédelem és gyógyulás, ősszel hámlasztás, év végén trendek),
   - mire keresnek a magyar vendégek (a Google „Mások ezeket keresték még” és a kapcsolódó kérdések).
4. Válassz **egy** témát. Előnyben: ami a témasorban elöl áll, és amihez friss, ellenőrizhető forrás is van. Ha a kutatás erősebb aktuális témát hoz, az megelőzheti a sort.
5. Rögzítsd: fő kulcsszó, 3–5 másodlagos kulcsszó, a kapcsolódó szolgáltatásoldal (`relatedService`), és 3–5 megnyitott, elolvasott forrás.

## 2. Vázlat

- Egy mondatban: mit tud meg az olvasó, amit eddig nem tudott?
- 4–7 alcím (H2). Legalább egy alcímben szerepeljen a fő kulcsszó vagy közeli változata.
- Minden alcím alá: a konkrét tény vagy tanács, és a forrása.
- 2–4 belső link valódi szolgáltatásoldalra, értelmes horgonyszöveggel (nem „kattints ide”).

## 3. Első változat (író)

- **Terjedelem:** 700–1100 szó.
- **Hang:** hozzáértő magyar szakember beszél a vendégéhez. Tegezés, nyugodt, magabiztos, túlzás nélkül.
- **Felépítés:** rövid bevezető, amely egy konkrét helyzettel vagy ténnyel indít. Utána az alcímek. A végén gyakorlati tanács vagy teendő, nem összefoglaló.
- **Kulcsszavak:** a fő kulcsszó a címben, a leírásban, az első bekezdésben és egy alcímben. Természetes ragozott alakban, erőltetés nélkül. Kulcsszóhalmozás tilos.
- **Cím:** legfeljebb kb. 60 karakter. **Leírás:** 140–155 karakter.

## 4. Kritikus szerkesztő (független olvasat)

A szerkesztő friss szemmel, az író gondolatmenete nélkül kapja meg a cikket. Külön alügynök végzi, amely csak a cikket és a forrásokat látja. Feladata hibát találni:

- Minden tényt összevet a forrással. Ami túloz, pontatlan vagy nincs alátámasztva, azt megjelöli.
- Megnézi, megéri-e elolvasni: van-e benne új, konkrét információ, vagy csak általánosság?
- Jelzi a vékony, ismétlődő, marketingízű részeket és a kockázatos ígéreteket.
- Ellenőrzi a cím, a leírás, az alcímek és a belső linkek SEO-szempontjait.
- Ítélet: közölhető / javítás után közölhető / újra kell írni.

Az író a szerkesztő minden pontját kijavítja, vagy indokolja, miért nem. „Újra kell írni” ítéletnél a 3. lépéstől újrakezdi.

## 5. Korrektor és nyelvi lektor: ne látsszon rajta a gép

Külön alügynök, anyanyelvi magyar korrektor szerepben. Három menet:

1. **Helyesírás és nyelvtan** az akadémiai helyesírás 12. kiadása szerint.
2. **Természetesség:** tükörfordítás, angolos szórend, hivatali stílus, természetellenes szókapcsolat.
3. **Gépi szöveg jelei.** Ezeket ki kell gyomlálni:
   - sablonos szembeállítás („nem csupán…, hanem…”, „nem X, hanem Y” retorikai fogásként),
   - ritmus kedvéért hármasával felsorolt jelzők és tagmondatok,
   - üres töltelék: „fontos megjegyezni”, „érdemes kiemelni”, „összességében”, „napjainkban”, „manapság egyre többen”,
   - általános nyitó- és zárómondatok, a cikk végi összefoglaló bekezdés,
   - felkiáltójelek, szuperlatívuszok, „varázslatos”, „tökéletes”, „álomszép”,
   - egyforma hosszú mondatok egymás után, túl szabályos bekezdések,
   - gondolatjelek halmozása, kérdés–válasz szerkezet minden bekezdés elején.

A javítások után a szöveg úgy hangozzon, mintha egy tapasztalt magyar kozmetikus írta volna, aki jól fogalmaz.

## 6. Végső nyelvtani ellenőrzés

Az összes javítás beépítése után még egy teljes, önálló helyesírási és nyelvtani olvasat következik a kész szövegen. Külön figyelem:

- egybeírás: sminktetoválás, szemöldöktetoválás, ajaktetoválás, szemhéjtetoválás, szempillasűrítés, pillatő;
- magyar idézőjel: „ ”; tartomány nagykötőjellel: 4–5 hét, 6–8 hét;
- számok: 115 000 Ft (szóközzel tagolva), 1,5–2 év (tizedesvessző);
- következetes tegezés, következetes igeidő;
- a Markdown épsége: linkek, alcímek, listák.

Ha ez a menet hibát talál, javítás után újra le kell futtatni. Csak hibátlan olvasat után mehet tovább.

## 7. Fájl és technikai ellenőrzés

Fájlnév: `src/blog/<ékezet-nélküli-kulcsszavas-cím>.md`. A fájl eleje:

```yaml
---
title: "A cikk címe"
description: "140–155 karakteres leírás a Google-találathoz."
date: 2027-01-05            # a tervezett megjelenés napja
category: "Trendek"         # Trendek | Sminktetoválás | Bőrápolás | Gyógyulás | Eltávolítás
image: "/images/works/....jpg"   # csak a repóban meglévő kép
imageAlt: "Mit ábrázol a kép"
keywords: ["fő kulcsszó", "másodlagos 1", "másodlagos 2"]
relatedService: "szemoldoktetovalas-budapest"   # egy slug a services.js-ből
draft: true
sources:
  - title: "Forrás címe (kiadó, dátum)"
    url: "https://..."
---
```

Ellenőrzés:

1. `npm run build` hiba nélkül lefut.
2. A cikk megjelenik a `_site/blog/<fájlnév>/` alatt, és minden belső link létező oldalra mutat.
3. A kép létezik a `src/images/` alatt.
4. A `docs/blog-temak.md` fájlban a téma átkerül a „Megírt cikkek” listába, dátummal és a fő kulcsszóval.

## 8. Átadás jóváhagyásra

1. Új ág: `blog/<év>-<hét>-<rövid-cím>`.
2. Commit, majd pull request a `main` ágra. A PR leírása tartalmazza:
   - a cikk címét, a fő kulcsszót és a kapcsolódó szolgáltatásoldalt,
   - a szerkesztő ítéletét és a főbb javításokat,
   - a forráslistát,
   - mit érdemes az átolvasónak külön megnéznie (pl. szalonra vonatkozó állítások).
3. A Netlify a PR-hez előnézeti linket készít. Ott a cikk „Piszkozat” jelöléssel látszik.
4. **Közzététel:** a jóváhagyó a cikkben átírja a `draft: true` sort `draft: false`-ra (vagy megkéri erre Claude-ot), és mergeli a PR-t. A Netlify egy percen belül kiteszi az éles oldalra.

---

## Az ütemezett felhős feladat utasítása

> Te vagy az INGART Beauty heti blogírója. Klónozd a repót, olvasd el a `CLAUDE.md` és a `docs/blog-iro.md` fájlt, és hajtsd végre a leírt folyamatot az 1. lépéstől a 8.-ig. A 4., 5. és 6. lépést külön alügynökkel végezd, amely nem látja a te gondolatmenetedet. A cikk maradjon `draft: true`, és pull requestben add át. Ne mergelj, és a `main` ágra ne pusholj közvetlenül. Ha bármelyik lépés elakad (nincs megbízható forrás, a build hibás, a szerkesztő kétszer is újraírást kér), ne adj le gyenge cikket: nyiss egy issue-t a hiba leírásával, és állj meg.

Ütemezés: hetente egyszer, hétfő reggel. A cikk tervezett megjelenése az adott hét csütörtökje.
