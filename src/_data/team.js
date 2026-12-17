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
    // introFirst: az oldalon elöl a bemutatkozás, a munkák képsávja a végén. introPhoto: a bemutatkozás nagy képe.
    introFirst: true,
    introPhoto: "/images/team/inga-bemutatkozas.jpg",
    introPhotoAlt: "Szologhjan Inga előadás közben",
    metaTitle: "Szologhjan Inga – sminktetováló mester, Budapest | INGART",
    metaDesc:
      "Szologhjan Inga nemzetközi sminktetováló mester, zsűritag, előadó és oktató, az INGART alapítója. Bemutatkozás, versenyeredmények és munkák egy helyen.",
    short:
      "Az INGART alapítója, nemzetközi sminktetováló mester, oktató és előadó. Magyar bajnok, nemzetközi versenyek díjazottja és zsűritagja.",
    badges: ["Magyar bajnok", "EtalonMix nagykövet", "Nemzetközi oktató és előadó", "100+ tanuló"],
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
    gallery: require("./galleries.json").inga,
  },
  {
    slug: "niki",
    works: "niki",
    name: "Niki",
    fullName: "Niki",
    role: "Sminktetováló, kozmetikus",
    tagline: "Sminktetováló · Inga tanítványa",
    photo: "/images/team/niki.jpg",
    photoAlt: "Niki, az INGART Beauty sminktetoválója",
    metaTitle: "Niki – sminktetováló, kozmetikus, Budapest | INGART Beauty",
    metaDesc:
      "Niki az INGART Beauty sminktetoválója, Inga tanítványa. Púderes szemöldöktetoválás, szempillasűrítés, ajaktetoválás, mikrotűs és hámlasztó arckezelések.",
    short:
      "Az INGART sminktetoválója, Inga tanítványa. Kedvenc területei a púderes szemöldöktetoválás és a szempillasűrítés, de ajaktetoválással és arckezelésekkel is vár.",
    badges: ["Púderes szemöldök – 1. helyezés", "Sminktetoválás és arckezelések"],
    bio: `
<p>Niki az INGART Beauty csapatának sminktetoválója és Inga tanítványa, aki több éve dolgozik a szépségiparban. Munkáját a precizitás, a természetes harmónia és a bőr egészségének megőrzése iránti elkötelezettség jellemzi.</p>
<p>Kedvenc területei közé tartozik a púderes szemöldöktetoválás és a szempillasűrítés. Munkái során mindig az arc karakteréhez és egyéni adottságaihoz igazodó, finom, természetes eredményre törekszik, amely kiemeli a vendég saját szépségét anélkül, hogy megváltoztatná annak karakterét.</p>
<p>Szakmai felkészültségét a Queen's Night magyarországi bajnokságán is bizonyította, ahol púderes szemöldöktetoválás kategóriában első helyezést ért el.</p>
<p>Személyre szabott ajaktetoválással, valamint mikrotűs és hámlasztó arckezelésekkel is várja vendégeit.</p>
<p>Hisz abban, hogy a legszebb eredmény az, amikor a szépség természetes marad, mégis észrevehetően ragyogóbbá válik.</p>`,
    specialties: ["Púderes szemöldöktetoválás", "Szempillasűrítés", "Ajaktetoválás", "Koreai mikrotűs arckezelés", "Green Peel", "Tetováláseltávolítás"],
    services: [
      "szemoldoktetovalas-budapest",
      "szempillasurites-budapest",
      "ajaktetovalas-budapest",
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
    tagline: "Kozmetikus · Sminktetováló · Szemöldök- és szempillastylist",
    photo: "/images/team/noemi.jpg",
    photoAlt: "Noémi, az INGART Beauty kozmetikusa és sminktetoválója",
    metaTitle: "Noémi – ajaktetoválás, kozmetikus, Budapest | INGART",
    metaDesc:
      "Noémi az INGART Beauty kozmetikusa, sminktetoválója és szemöldök- és szempillastylistja. Ajaktetoválás, szemöldöklaminálás, szempilla lifting, arckezelések.",
    short:
      "Az INGART kozmetikusa, sminktetoválója és szemöldök- és szempillastylistja. Különösen közel áll hozzá az ajaktetoválás, emellett laminálással, szempilla liftinggel és arckezelésekkel is vár.",
    badges: ["Ajaktetoválás", "Szemöldök és szempilla", "Arckezelések"],
    bio: `
<p>Noémi az INGART Beauty csapatának kozmetikusa, sminktetoválója és szemöldök- és szempillastylistja.</p>
<p>Munkáit a természetesség, a precizitás és a harmonikus összhatás jellemzi. Különösen közel áll hozzá az ajaktetoválás, amelynek során finoman hangsúlyozza az ajkak természetes vonalát, optikailag teltebb, formásabb hatást kölcsönözve nekik, mégis megőrizve azok természetes szépségét.</p>
<p>Emellett gyönyörű, az arc karakteréhez illő szemöldökstylinggal, szemöldöklaminálással és koreai szempilla liftinggel is várja vendégeit.</p>
<p>Kozmetikusként személyre szabott arckezeléseket is kínál, mindig a bőr egyéni igényeit és a látható, harmonikus eredményt szem előtt tartva.</p>
<p>Hisz abban, hogy az igazi szépség nem a túlzásokban, hanem az apró részletekben, az összhangban és a természetes eleganciában rejlik.</p>`,
    specialties: ["Ajaktetoválás", "Szemöldökstyling és szemöldöklaminálás", "Koreai szempilla lifting", "Arckezelések"],
    services: ["ajaktetovalas-budapest", "szempilla-lifting-budapest", "szemoldoklaminalas-budapest", "koreai-mikrotus-arckezeles-budapest", "green-peel-budapest"],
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
