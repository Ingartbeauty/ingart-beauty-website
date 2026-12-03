// Szakemberek. Minden elem külön oldalt kap a Munkáink alatt: /munkaink/<slug>/ (kép, bemutatkozás, munkák).
// A "works" kulcs a Munkáink oldal szűrőjével egyezik (works.json → artist).
const team = [
  {
    slug: "szologhjan-inga",
    works: "inga",
    name: "Inga",
    fullName: "Szologhjan Inga",
    role: "Tulajdonos, sminktetováló mester és oktató",
    tagline: "International Permanent Makeup Master · Trainer · Judge & Speaker",
    photo: "/images/team/inga.jpg",
    photoAlt: "Szologhjan Inga sminktetováló mester portréja",
    metaTitle: "Szologhjan Inga – sminktetováló mester, Budapest | INGART",
    metaDesc:
      "Szologhjan Inga nemzetközi sminktetováló mester, versenybíró és oktató, az INGART Beauty alapítója. Ismerd meg a munkáit és a versenyeredményeit.",
    short:
      "Az INGART Beauty alapítója, nemzetközileg elismert sminktetováló mester. Versenybíró és oktató, munkáit hazai és nemzetközi versenyeken díjazták.",
    badges: ["4000+ kezelés", "100+ tanuló", "Nemzetközi versenybíró"],
    bio: `
<p>Szologhjan Inga Magyarország egyik legismertebb és nemzetközileg is elismert sminktetováló mestere. Kifinomult esztétikai érzéke, precizitása és jellegzetes, elegáns stílusa tette meghatározó névvé a szakmában.</p>
<p>International Permanent Makeup Masterként, trénerként, nemzetközi zsűritagként és előadóként olyan pályát futott be, amely messze túlmutat az országhatárokon. Több ezer sikeresen elvégzett kezelés és több mint száz képzett tanuló áll mögötte, munkáit pedig rangos hazai és nemzetközi versenyeken díjazták.</p>
<p>Az INGART Beauty alapítójaként Budapest szívében exkluzív, modern és letisztult teret hozott létre, ahol a harmónia, a luxus és a magas szintű szakmai kivitelezés találkozik. Minden kezelése személyre szabott, művészi precizitással megalkotott munka.</p>
<p>Rendszeresen jelen van a nemzetközi szakmai színtéren előadóként és zsűritagként. Az <a href="/ingart-academy/">INGART Academy</a> masterclassain gyakorló sminktetoválóknak adja tovább a technikáit.</p>`,
    awardsTitle: "Versenyeredmények és szakmai szerepek",
    awards: [
      "1. hely – Etalon Mix országos bajnokság (Magyarország, 2024), Powder Brows kategória",
      "Grand Prize-győztes – WULOP Dubai",
      "2. hely – WULOP Dubai, Eyeshadow kategória",
      "3. hely – WULOP Dubai, Powder Brows kategória",
      "3. hely – WULOP Dubai, Lipstick effect kategória",
      "Versenybíró – World Beauty Top, Szlovénia",
      "Versenybíró és bemutató előadó – Worlds, Szerbia",
      "Etalon Mix-nagykövet",
    ],
    specialties: ["Púderes szemöldöktetoválás", "Ajaktetoválás", "Szemhéjtetoválás", "Szempillasűrítés", "Sminktetováló oktatás"],
    services: ["szemoldoktetovalas-budapest", "ajaktetovalas-budapest", "szemhejtetovalas-budapest", "szempillasurites-budapest", "ingart-academy"],
    sameAs: ["https://www.instagram.com/ingart_pmu/"],
    secondPhoto: "/images/team/inga-worlds.jpg",
    secondPhotoAlt: "Szologhjan Inga a Worlds sminktetováló versenyen",
  },
  {
    slug: "niki",
    works: "niki",
    name: "Niki",
    fullName: "Niki",
    role: "Kozmetikus, sminktetováló",
    tagline: "Aesthetic & PMU Specialist",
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
