// Szakemberek. Minden elem külön oldalt kap a Munkáink alatt: /munkaink/<slug>/ (kép, bemutatkozás, munkák).
// A "works" kulcs a Munkáink oldal szűrőjével egyezik (works.json → artist).
const team = [
  {
    slug: "szologhjan-inga",
    works: "inga",
    name: "Inga",
    fullName: "Szologhjan Inga",
    role: "Alapító, sminktetováló mester és oktató",
    tagline: "International Permanent Makeup Master · Judge · Speaker · Educator",
    photo: "/images/team/inga.jpg",
    photoAlt: "Szologhjan Inga sminktetováló mester portréja",
    metaTitle: "Szologhjan Inga – sminktetováló mester, Budapest | INGART",
    metaDesc:
      "Szologhjan Inga nemzetközi sminktetováló mester, zsűritag, előadó és oktató, az INGART alapítója. Bemutatkozás, versenyeredmények és munkák egy helyen.",
    short:
      "Az INGART alapítója, nemzetközi sminktetováló mester, oktató és előadó. Magyar bajnok, nemzetközi versenyek díjazottja és zsűritagja.",
    badges: ["5 év tapasztalat", "EtalonMix nagykövet", "Nemzetközi oktató és előadó", "100+ tanuló"],
    // Ingához nem lehet a Freshán foglalni: csak telefonon vagy üzenetben.
    bookingDirect: true,
    bio: `
<p>Üdvözöllek, Szologhjan Inga vagyok, nemzetközi sminktetováló mester, oktató és előadó, az INGART Beauty alapítója.</p>
<p>Örmény származású vagyok, hároméves korom óta Magyarországon élek. Közgazdász végzettségem ellenére mindig is tudtam, hogy a művészet és az esztétika világa lesz az én utam. Szakmai alapjaimat Ázsiában szereztem, majd 2021-ben Magyarországon indítottam el sminktetováló karrieremet.</p>
<p>Azóta a folyamatos fejlődés, a nemzetközi tapasztalatszerzés és a saját szakmai stílusom kialakítása határozza meg az utamat. Munkám során saját technikákat fejlesztettem ki, amelyekben a precizitás, a kifinomult esztétika és a természetes hatás találkozik.</p>
<p>Rövid idő alatt számos hazai és nemzetközi versenyen értem el kiemelkedő eredményeket: magyar bajnoki címeket és nemzetközi dobogós helyezéseket. Ma már nemzetközi zsűritagként, előadóként és oktatóként is jelen vagyok a szakma meghatározó eseményein.</p>
<p>Az elmúlt években az oktatás és a tudásátadás egyre fontosabb részévé vált a munkámnak. Az INGART Beauty megálmodásával pedig olyan exkluzív szépségkoncepciót hoztam létre, ahol a szakmai kiválóság, a modern esztétika és az egyéni szépség tisztelete találkozik.</p>`,
    awardsTitle: "Szakmai eredmények és elismerések",
    awardGroups: [
      {
        title: "Díjak és versenyeredmények",
        items: [
          "Magyar bajnok – EtalonMix Hungary 2024 és 2025",
          "Grand Prix-díjas és háromszoros nemzetközi dobogós – WULOP Dubai 2024",
          "4. helyezés – WULOP Sminktetováló Világbajnokság",
          "Bajnoki cím – Prive Forum, Románia",
        ],
      },
      {
        title: "Előadói és oktatói felkérések",
        items: [
          "International Speaker – Browista Hungary Worldwide 2025",
          "International Speaker – Worlds Serbia 2024",
          "International Speaker – World Beauty Top Slovakia 2024",
          "Prime Speaker – Hello PMU Hungary",
          "Prime Speaker – EtalonMix Sofia, Bulgária",
          "Master Speaker – EtalonMix Greece",
        ],
      },
      {
        title: "Nemzetközi zsűrizés",
        items: [
          "Judge – WULOP Grand Final 2025",
          "Judge – WULOP Dubai 2025",
          "Judge – WORLDS Grand Final 2026",
          "Judge – World Beauty Top International Championship",
          "Judge – Worlds Serbia International Championship",
          "Judge – EtalonMix Championship 2026: Costa Rica, Szerbia, Spanyolország, Egyesült Királyság, Albánia, Benelux államok",
          "Judge – Face Festival Armenia",
        ],
      },
      {
        title: "Szakmai vezetés és rendezvényszervezés",
        items: [
          "EtalonMix nagykövet",
          "Alapító – INGART Beauty",
          "Alapító és oktató – INGART Academy",
          "Szervező – WORLDS Hungary 2026",
        ],
      },
    ],
    awards: [
      "Magyar bajnok – EtalonMix Hungary 2024 és 2025",
      "Grand Prix – WULOP Dubai 2024",
      "4. helyezés – WULOP Sminktetováló Világbajnokság",
    ],
    specialties: ["Púderes szemöldöktetoválás", "Ajaktetoválás", "Szemhéjtetoválás", "Szempillasűrítés", "Sminktetováló oktatás"],
    services: ["szemoldoktetovalas-budapest", "ajaktetovalas-budapest", "szemhejtetovalas-budapest", "szempillasurites-budapest", "ingart-academy"],
    sameAs: ["https://www.instagram.com/ingart_pmu/"],
    gallery: [
      { img: "/images/team/inga-worlds.jpg", alt: "Szologhjan Inga a Worlds sminktetováló versenyen" },
      { img: "/images/inga-hero.jpg", alt: "Szologhjan Inga, az INGART alapítója" },
      { img: "/images/inga-portrait.jpg", alt: "Szologhjan Inga portré" },
    ],
  },
  {
    slug: "niki",
    works: "niki",
    name: "Niki",
    fullName: "Niki",
    role: "Kozmetikus, sminktetováló",
    tagline: "Kozmetikus és sminktetováló",
    photo: "/images/team/niki.jpg",
    photoAlt: "Niki, az INGART Beauty kozmetikusa és sminktetoválója",
    metaTitle: "Niki – kozmetikus, sminktetováló, Budapest | INGART Beauty",
    metaDesc:
      "Niki az INGART Beauty kozmetikusa és sminktetoválója. Szemöldöktetoválás, szempillasűrítés, mikrotűs és hámlasztó arckezelések, tetoválás-eltávolítás.",
    short:
      "Több éve dolgozik a szakmában. Kedvencei a szemöldöktetoválás és a szempillasűrítés, arckezeléseinél a bőr egészsége az első.",
    badges: ["Powder Brows 1. helyezett", "PMU és arckezelések"],
    bio: `
<p>Niki több éve dolgozik a szakmában, számára a kozmetika valódi hivatás. Kedvencei közé tartozik a szemöldöktetoválás és a szempillasűrítés; ezeknél természetes, harmonikus eredményre törekszik. Powder Brows kategóriában versenyen is első helyezést ért el.</p>
<p>Kiemelten fontos számára a bőr egészsége és természetes szépsége. Arckezelései során mikrotűs és hámlasztó kezelésekkel dolgozik, minden esetben a vendég igényeire szabva.</p>
<p>A vendégek a kedvességét és a részletes tájékoztatást emelik ki: minden kérdésre szakszerű választ ad, és a kezelés előtt elmondja, mire számíthatsz.</p>`,
    specialties: ["Púderes szemöldöktetoválás", "Szempillasűrítés", "Koreai mikrotűs arckezelés", "Green Peel", "Tetoválás-eltávolítás"],
    services: [
      "szemoldoktetovalas-budapest",
      "szempillasurites-budapest",
      "koreai-mikrotus-arckezeles-budapest",
      "green-peel-budapest",
      "sminktetovalas-eltavolitas-budapest",
    ],
    quote: {
      text: "Niki hihetetlen kedves lány, nagyon jó hangulatban telt a kezelés. Szakszerűen válaszolt a kérdéseimre, tájékoztatott mindenről.",
      by: "Henriett P. · Fresha-értékelés",
    },
  },
  {
    slug: "noemi",
    works: "noemi",
    name: "Noémi",
    fullName: "Noémi",
    role: "Kozmetikus, sminktetováló",
    tagline: "Ajaktetoválás-specialista",
    photo: "/images/team/noemi.jpg",
    photoAlt: "Noémi, az INGART Beauty kozmetikusa és sminktetoválója",
    metaTitle: "Noémi – ajaktetoválás, sminktetováló, Budapest | INGART",
    metaDesc:
      "Noémi az INGART Beauty kozmetikusa és sminktetoválója, aki az ajaktetoválásra specializálódott. Természetes, mégis látványos eredmények Budapesten.",
    short:
      "Az INGART csapatának tagja, aki kifejezetten az ajaktetoválásra specializálódott. Természetes, mégis látványos átalakulásokra törekszik.",
    badges: ["Ajaktetoválás", "PMU"],
    bio: `
<p>Noémi az INGART Beauty csapatának tagja, kozmetikus és sminktetováló. Kifejezetten az ajaktetoválásra specializálódott. Munkái természetesek, mégis látványosak: finoman kiemelik az ajak vonalát, és optikailag teltebbnek mutatják a szájat.</p>
<p>Ha hiányzik a kontúr, vagy pigmentfolt töri meg a színt, gyengéden visszaépíti a formát, és kiegyenlíti a tónust. Munkái a mindennapokra készülnek, visszafogottan és természetesen, de aki szeretné, erősebb, rúzsozott hatást is kérhet.</p>`,
    specialties: ["Ajaktetoválás", "Sminktetoválás"],
    services: ["ajaktetovalas-budapest", "sminktetovalas-budapest"],
  },
];

for (const m of team) {
  m.url = `/munkaink/${m.slug}/`;
  m.crumbs = [
    { label: "Munkáink", url: "/munkaink/" },
    { label: m.fullName, url: m.url },
  ];
}

module.exports = team;
