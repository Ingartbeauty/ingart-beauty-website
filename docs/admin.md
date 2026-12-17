# Szerkesztőfelület (/admin/)

A honlap `/admin/` címén (lábléc: „Belépés”) GitHub-fiókkal lehet belépni. Két dolgot lehet ott szerkeszteni:

- **Galériaképek** – új kép a Munkáink oldalra és a kezelésoldalak galériáiba (kategória, szakember, „gyógyult”, „elöl jelenjen meg”).
- **Blogcikkek** – saját cikk írása, és az AI-cikkek átnézése. Amíg a „Piszkozat” be van kapcsolva, a cikk nem látszik az éles honlapon.

Minden mentés („Közzététel”) egy GitHub-commit, ami új Netlify-élesítést indít (kb. 1–2 perc, 15 kredit). Több képet érdemes egyszerre, egymás után feltölteni.

## Hogyan működik

| Mi | Hol |
|---|---|
| Az admin oldal és beállítása | `src/admin/index.html`, `src/admin/config.yml` (Decap CMS) |
| Feltöltött képek bejegyzései | `tartalom/kepek/*.json` |
| Feltöltött képfájlok | `tartalom/media/` → a build kicsinyítve teszi ki: `/media/` (max. 1600 px) és `/media/t/` (640 px) |
| Beolvasás | `lib/feltoltesek.js` → `src/_data/worksAll.js` (sminktetoválás: works.json + feltöltések), `src/_data/feltoltott.js` (többi kategória) |
| Kicsinyítés | `eleventy.config.js` („eleventy.after”, sharp) |

A kézzel rendezett `src/_data/works.json` és `galleries.json` megmaradt; a feltöltött képek ezekhez adódnak hozzá.

## Egyszeri beállítás (belépés)

1. **GitHub OAuth-alkalmazás** (az Ingartbeauty fiókban): GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
   Homepage URL: a honlap címe · Authorization callback URL: `https://api.netlify.com/auth/done`.
   A létrejött alkalmazásnál: Client ID + „Generate a new client secret”.
2. **Netlify**: a projekt → Project configuration → Access & security → OAuth → Install provider → GitHub, ide kell beírni a Client ID-t és a Client secretet.
3. Aki szerkeszt, annak GitHub-fiók kell, írási joggal az `Ingartbeauty/ingart-beauty-website` tárolóhoz (Settings → Collaborators).

Ha a honlap saját domainre költözik, a `config.yml` `site_url` / `display_url` sorát át kell írni; a belépés a Netlify-projekthez kötött domainen változtatás nélkül működik.
