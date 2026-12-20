// Szolgáltatás-aloldalak. Minden elem egy külön oldal: /<slug>/
// Szöveg átírása: keresd meg a megfelelő blokkot, és írd át a szöveget a ` ` jelek között.
// metaTitle  = a böngészőfül és a Google-találat címe (max. kb. 60 karakter)
// metaDesc   = a Google-találat leírása (kb. 140–155 karakter)
// h1         = az oldal főcíme (oldalanként egy van)
// Az árak a Fresha foglalási oldalról származnak; ha ott változik, itt is írd át.

const PMU = { label: "Sminktetoválás", url: "/sminktetovalas-budapest/" };
const AEST = { label: "Esztétikai kezelések", url: "/arckezelesek-budapest/" };

const services = [
  /* ============================ PERMANENT MAKEUP ============================ */
  {
    slug: "sminktetovalas-budapest",
    group: "pmu",
    navLabel: "Sminktetoválás",
    serviceType: "Sminktetoválás (permanent makeup)",
    eyebrow: "Sminktetoválás · Budapest VI. kerület",
    h1: "Sminktetoválás Budapesten – <em>a természetes szépség művészete</em>",
    metaTitle: "Sminktetoválás Budapest – természetes PMU | INGART Beauty",
    metaDesc:
      "Sminktetoválás Budapesten, a VI. kerületben: púderes szemöldök, ajak, szemhéj és szempillasűrítés személyre szabott tervezéssel. Foglalj időpontot online!",
    lead:
      "Az INGART szalonban a sminktetoválás a harmóniáról, az eleganciáról és az egyediség kiemeléséről szól. Nem sablonokban gondolkodunk: minden arc más, ezért minden munka személyre szabott tervezéssel kezdődik.",
    heroImage: "/images/works/inga-szemoldok-28.jpg",
    heroAlt: "Púderes szemöldöktetoválás az INGART Beauty szalonban, Budapesten",
    facts: [
      { value: "6–8 hét", label: "múlva korrekció" },
      { value: "1,5–2 év", label: "a frissítésig" },
    ],
    children: ["szemoldoktetovalas-budapest", "ajaktetovalas-budapest", "szemhejtetovalas-budapest", "szempillasurites-budapest"],
    childrenTitle: "Válaszd ki, <em>mit emeljünk ki</em>",
    body: `
<h2>Olyan, mintha mindig is a tiéd lett volna</h2>
<p>Célunk, hogy a végeredmény szép legyen, és illjen is ahhoz, aki viseli. Olyan sminktetoválást készítünk, amely finoman emeli ki az arc szépségét, és évek múlva is letisztult, időtálló hatást ad. Ehhez az arányaidat, a karakteredet és a mindennapi stílusodat is figyelembe vesszük.</p>
<p>A szalont <a href="/munkaink/szologhjan-inga/">Szologhjan Inga</a> nemzetközi sminktetováló mester vezeti, aki versenybíróként és oktatóként is dolgozik. A csapat tagjai, <a href="/munkaink/niki/">Niki</a> és <a href="/munkaink/noemi/">Noémi</a>, az ő szemléletét és technikáit követik.</p>

<h2>Mennyi ideig szép a sminktetoválás?</h2>
<p>Az első kezelést 6–8 hét múlva korrekció követi. Ekkorra a bőr teljesen begyógyul, így látjuk, hol kell finomítani a formán vagy a színen. A korrekció ára 2 hónapon belül 10 000 Ft, 2 hónapon túl 25 000 Ft. A részleteket az <a href="/arlista/">árlistában</a> találod.</p>
<p>A frissítés ettől eltér: ez egy későbbi, fenntartó alkalom, amelyet általában 1,5–2 éven belül ajánlunk, amikor a szín már halványodott. A 2 éven belüli frissítésre 25% kedvezményt adunk. Hogy nálad mikor jön el ez az idő, az a bőrtípusodtól, az életmódodtól és a fényvédelemtől is függ.</p>

<h2>Mikor érdemes várni vele?</h2>
<ul>
  <li><strong>Terhesség és szoptatás alatt</strong> nem vállalunk sminktetoválást. A hormonális változások a pigment megtapadását is befolyásolhatják, ezért a szoptatás befejezése után szebb és kiszámíthatóbb az eredmény.</li>
  <li><strong>Korábbi sminktetoválás esetén</strong> először látnunk kell a meglévő munkát. Küldj róla egy jól látható, smink nélküli fotót, és megmondjuk, javítható-e, vagy előbb <a href="/sminktetovalas-eltavolitas-budapest/">eltávolítás</a> szükséges.</li>
</ul>

<h2>Mire figyelj sminktetoválás előtt?</h2>
<ul>
  <li>A megelőző egy hétben ne napozz és ne szoláriumozz.</li>
  <li>Ne menj hámlasztó vagy fehérítő kezelésre.</li>
  <li>24 órával előtte ne fogyassz alkoholt.</li>
  <li>A megelőző néhány órában nem ajánlott koffeintartalmú ital fogyasztása, valamint nyugtató vagy fájdalomcsillapító bevétele.</li>
  <li>A megelőző 4 napban ne szedj C-vitamint.</li>
</ul>
<p>A területenkénti tudnivalókat a <a href="/szemoldoktetovalas-budapest/">szemöldök</a>, az <a href="/ajaktetovalas-budapest/">ajak</a> és a <a href="/szemhejtetovalas-budapest/">szemhéj</a> oldalán találod.</p>

<h2>A gyógyulás napról napra</h2>
<ol>
  <li><strong>1. nap:</strong> a szemöldök vagy az ajak körülbelül 30%-kal sötétebbnek és erősebbnek tűnik a véglegesnél. A bőr a friss tetoválás alatt rózsaszín vagy piros, ettől a pigment is sötétebbnek látszik. Duzzanat és bőrpír is előfordulhat.</li>
  <li><strong>2–5. nap:</strong> a terület varasodni kezd, viszkethet és húzódhat. A szemöldök sötétebbnek és vastagabbnak tűnhet.</li>
  <li><strong>5–10. nap:</strong> a bőr elhalt sejtjei hámlani kezdenek, ez természetes folyamat. Ne kapargasd és ne piszkáld a területet, mert színvesztéshez vezethet.</li>
  <li><strong>10–15. nap:</strong> ahogy a var magától leesik, úgy tűnhet, mintha nem lenne alatta tetoválás. Ne ijedj meg, várd ki, amíg a gyógyulás teljesen végbemegy.</li>
  <li><strong>15–30. nap:</strong> a pigment a bőrben tovább oxidálódik, ezért a forma és a szín egyre jobban visszajön.</li>
</ol>
<p>A végleges színt körülbelül a 4–5. hét után látod.</p>

<h2>Mit ne tegyél a kezelés után?</h2>
<ul>
  <li>Ne engedj közvetlen vizet a tetoválásra.</li>
  <li>Ne menj szaunába, medencébe és gőzfürdőbe.</li>
  <li>Ne menj szoláriumba, és kerüld az erős napsugárzást.</li>
  <li>Ne használj arclemosót, szappant vagy krémet a tetováláson.</li>
  <li>Az első 7 napban kerüld az izzadással járó tevékenységeket.</li>
  <li>Ne használj rá vazelint vagy más kőolajtartalmú terméket.</li>
  <li>2 hétig ne használj sminket a tetováláson.</li>
  <li>30 napig ne használj hámlasztót, retinolt vagy AHA-savat a területen.</li>
  <li>Ne menj arckezelésre, amíg a gyógyulás tart.</li>
</ul>`,
    stepsTitle: "Így készül a <em>sminktetoválásod</em>",
    steps: [
      { t: "Tervezés", p: "Megbeszéljük, mit szeretnél, és megnézzük az arcod arányait, a bőröd tónusát és a természetes színeidet." },
      { t: "Előrajzolás", p: "Precízen felrajzoljuk a formát, így pontosan látod, milyen eredményre számíthatsz gyógyult állapotban." },
      { t: "Pigmentálás", p: "Csak akkor kezdünk, ha minden részletben egyetértünk, és biztos vagy a választásodban." },
      { t: "Korrekció", p: "6–8 hét múlva finomítjuk és egységesítjük a gyógyult eredményt." },
    ],
    faq: [
      {
        q: "Szükséges előzetes konzultáció a sminktetoválás előtt?",
        a: "Van lehetőség külön konzultációra, de a legtöbb esetben nem szükséges. Az első alkalom részletes, személyre szabott tervezéssel kezdődik: közösen megtervezzük a formát és a színt, majd előrajzolással megmutatjuk a várható eredményt. A tetoválást csak akkor kezdjük el, amikor mindenben egyetértünk.",
      },
      {
        q: "Mi a különbség a korrekció és a frissítés között?",
        a: "A korrekció az első kezelés része, 6–8 héttel a tetoválás után történik, és a gyógyult eredményt tökéletesíti. A frissítés későbbi, fenntartó kezelés, amelyet általában 1,5–2 éven belül ajánlunk, amikor a szín már halványodott.",
      },
      {
        q: "Lehet sminktetoválást készíteni terhesség vagy szoptatás alatt?",
        a: "Szalonunkban terhesség és szoptatás ideje alatt nem vállalunk sminktetoválást. A vendég és a baba biztonsága az első, emellett a hormonális változások a bőr reakcióját és a pigment megtapadását is befolyásolhatják.",
      },
      {
        q: "Ha már van korábbi sminktetoválásom, lehet rá dolgozni?",
        a: "Először látnunk kell a meglévő tetoválást, ehhez elég egy fotó. Ha a korábbi munka elszíneződött, szürkés vagy pirosas lett, esetleg túl erős, akkor első lépésként eltávolítást javaslunk, hogy tiszta alapra dolgozhassunk.",
      },
      {
        q: "Miért válhat a sminktetoválás idővel pirosas vagy szürkés árnyalatúvá?",
        a: "A szín az idő múlásával természetesen változik, ez minden pigmentnél normális folyamat. Az ásványi pigmentek melegebb, enyhén pirosas irányba kophatnak, a hibrid pigmentek hűvösebb, hamvasabb árnyalat felé halványodhatnak. A bőrtípus, a hormonok, a napfény és a bőrápolás is befolyásolja a kopást.",
      },
      {
        q: "Mit ne tegyek a sminktetoválás után?",
        a: "Ne engedj közvetlen vizet a tetoválásra. Ne menj szaunába, medencébe és gőzfürdőbe, kerüld a szoláriumot és az erős napsugárzást. Ne használj arclemosót, szappant vagy krémet a tetovált területen, és ne kenj rá vazelint vagy más kőolajtartalmú terméket. Az első 7 napban kerüld az izzadással járó tevékenységeket. 2 hétig ne sminkeld a tetoválást, 30 napig ne használj hámlasztót, retinolt vagy AHA-savat a területen. Arckezelésre csak a gyógyulás után gyere.",
      },
      {
        q: "Mennyi idő alatt gyógyul meg a sminktetoválás?",
        a: "A szemöldök és a szemhéj teljes gyógyulása 4–5 hét. Az ajak felszíne 4–5 nap alatt lehámlik, a szín 2–3 hét alatt áll be. A hámlás általában 7–10 napon belül lezajlik, a végleges eredményhez azonban minden területen több hét kell.",
      },
    ],
    related: ["sminktetovalas-eltavolitas-budapest", "szempilla-lifting-budapest", "ingart-academy"],
    cta: { title: "Tervezzük meg <em>együtt</em>", text: "Foglalj időpontot online, és az első alkalommal közösen megtervezzük a formát és a színt." },
  },

  {
    slug: "szemoldoktetovalas-budapest",
    group: "pmu",
    parent: PMU,
    navLabel: "Szemöldöktetoválás",
    serviceType: "Púderes szemöldöktetoválás",
    eyebrow: "Fluffy Brows · Sminktetoválás",
    h1: "Púderes szemöldöktetoválás Budapesten – <em>Fluffy Brows</em>",
    metaTitle: "Szemöldöktetoválás Budapest – púderes Fluffy Brows | INGART",
    metaDesc:
      "Púderes szemöldöktetoválás Budapesten, a VI. kerületben. Lágy, satírozott Fluffy Brows technika, amely nem kékül és nem zöldül. Ár: 115 000 Ft-tól.",
    lead:
      "A szemöldök az arc harmóniájának egyik legmeghatározóbb eleme: keretet ad, kiemeli a tekintetet, és fiatalosabb megjelenést kölcsönöz. Az INGART Beauty szalonban púderes technikával dolgozunk, amely lágy, satírozott hatást ad.",
    heroImage: "/images/works/inga-szemoldok-11.jpg",
    heroAlt: "Gyógyult púderes szemöldöktetoválás, Fluffy Brows technika",
    facts: [
      { value: "1,5–2,5 óra", label: "a kezelés ideje" },
      { value: "4–5 hét", label: "teljes gyógyulás" },
      { value: "115 000 Ft-tól", label: "szakembertől függően" },
    ],
    priceFromHuf: 115000,
    aside: {
      title: "Szemöldöktetoválás",
      rows: [
        ["Technika", "Púderes (Fluffy Brows)"],
        ["Ár – Inga", "155 000 Ft"],
        ["Ár – Niki, Noémi", "115 000 Ft"],
        ["Időtartam – Inga", "kb. 1,5 óra"],
        ["Időtartam – Niki, Noémi", "kb. 2–2,5 óra"],
        ["Korrekció", "10 000 Ft"],
        ["Frissítés", "1,5–2 éven belül"],
      ],
      note: "Ingához időpontot kizárólag telefonon vagy üzenetben lehet kérni, Nikihez és Noémihez online, a Freshán.",
    },
    worksCat: "szemoldok",
    body: `
<h2>Mi az a púderes szemöldöktetoválás?</h2>
<p>A púderes technika finom árnyékolással emeli ki a szemöldök formáját, optikailag dúsabbá teszi, és harmonikus keretet ad az arcnak.</p>
<p>A végeredmény a teljesen természetes, visszafogott hatástól egészen a hangsúlyosabb, sminkeltebb megjelenésig alakítható, az egyéni igényekhez és az arc karakteréhez igazítva.</p>
<p>Nagy előnye, hogy minden bőrtípuson alkalmazható, így széles körben kínál megoldást a különböző szemöldök- és bőradottságokhoz.</p>

<h2>Kinek ajánljuk a Fluffy Brows technikát?</h2>
<ul>
  <li>Ha a szemöldököd <strong>hiányos vagy aszimmetrikus</strong>, és szeretnéd kiegyenlíteni.</li>
  <li>Ha <strong>frissebb, rendezettebb összhatást</strong> szeretnél reggeli sminkelés nélkül.</li>
  <li>Ha fontos, hogy az eredmény az arcod karakteréhez és a stílusodhoz igazodjon.</li>
</ul>
<p>A végeredmény mindig személyre szabott. Készülhet egészen természetes, finom hatással, vagy hangsúlyosabb, sminkelt megjelenéssel.</p>

<h2>Nem kékül, nem zöldül</h2>
<p>Sokan a régi, elszíneződött tetoválások miatt tartanak a szemöldöktetoválástól. A mai pigmentek és a precíz kivitelezés mellett a szín nem kékül és nem zöldül, hanem természetesen kopik, és közben megőrzi a letisztult hatását.</p>

<h2>A gyógyulás hétről hétre</h2>
<ol>
  <li><strong>1–10. nap:</strong> a szín intenzívebbnek tűnik a véglegesnél, majd megindul a hámlás.</li>
  <li><strong>A hámlás után:</strong> a szín átmenetileg halványabb lesz, akár úgy tűnhet, mintha eltűnt volna. Ez a folyamat része.</li>
  <li><strong>4. hét körül:</strong> a pigment fokozatosan visszaerősödik, és kialakul a végleges árnyalat.</li>
  <li><strong>6–8. hét:</strong> a korrekción finomítjuk a formát és a színt.</li>
</ol>
<p>A gyógyulás alatt ne áztasd a kezelt területet, és védd a külső hatásoktól, hogy a pigment szépen, egyenletesen tapadjon meg.</p>

<h2>Mire figyelj a szemöldöktetoválás előtt?</h2>
<p>Ahhoz, hogy a bőröd megfelelő állapotban legyen, és a kezelés a lehető legszebb eredményt adja, kérlek, tartsd be az alábbi előkészületeket.</p>
<ul>
  <li><strong>Napozás és szolárium:</strong> a tetoválást megelőző 1 hétben kerüld a napozást és a szoláriumot. A nap által irritált vagy leégett bőr nem alkalmas a kezelésre.</li>
  <li><strong>Hámlasztó és fehérítő kezelések:</strong> a tetoválás előtti időszakban ne vegyél részt hámlasztó vagy bőrfehérítő kozmetikai kezelésen, különösen a szemöldök környékén.</li>
  <li><strong>Alkoholfogyasztás:</strong> a tetoválást megelőző 24 órában ne fogyassz alkoholt, mert fokozhatja a vérkeringést és a kezelés közbeni vérzékenységet.</li>
  <li><strong>Koffeintartalmú italok:</strong> a kezelés előtti néhány órában lehetőleg kerüld a kávét, az energiaitalt és más koffeintartalmú italokat.</li>
  <li><strong>Szemöldökformázás:</strong> a tetoválást megelőző 1–2 hétben ne fesd be és ne szedd ki a szemöldöködet. Így látjuk a természetes szőrnövekedést és a saját szemöldökformádat, ami segít a megfelelő forma megtervezésében.</li>
</ul>
<p><strong>Fontos:</strong> ha a szemöldök területén irritáció, seb vagy gyulladás található, kérlek, jelezd a kezelés előtt, mert ilyen esetben a tetoválást el kell halasztani.</p>

<h2>Korrekció és frissítés</h2>
<p>Az első kezelést korrekció követi, amelynek ára minden esetben <strong>10 000 Ft</strong>, ha 2 hónapon belül jössz vissza. 2 hónapon túl a korrekció <strong>25 000 Ft</strong>. A 2 éven belüli frissítésre 25% kedvezményt adunk. A teljes <a href="/arlista/">árlistát itt találod</a>.</p>
`,
    faq: [
      {
        q: "Mennyi ideig tart a szemöldöktetoválás?",
        a: "Ingánál a kezelés általában 1,5 óra, Nikinél és Noéminél 2–2,5 óra. Ebben benne van a közös tervezés és az előrajzolás is, a tetoválást csak a forma és a szín jóváhagyása után kezdjük el.",
      },
      {
        q: "Mikor látom a végleges színt?",
        a: "A hámlás után a szín átmenetileg halványabb, majd fokozatosan visszaerősödik. A végleges árnyalat a negyedik hét körül alakul ki, ezért a korrekciót 6–8 hétre időzítjük.",
      },
      {
        q: "Mennyibe kerül a korrekció?",
        a: "A korrekció minden esetben 10 000 Ft, ha 2 hónapon belül jössz vissza. 2 hónapon túl 25 000 Ft. A korrekción ellenőrizzük a pigment megtapadását, és ha kell, finomítunk a formán vagy a színen.",
      },
      {
        q: "Van már régi szemöldöktetoválásom. Lehet rá dolgozni?",
        a: "Küldj egy teljes arcos, smink nélküli fotót, és jelezd a foglalás előtt. Ha a régi tetoválás elszíneződött vagy túl erős, először eltávolítást javaslunk, mert csak tiszta alapon lesz szép és tartós az új szemöldök.",
      },
    ],
    related: ["ajaktetovalas-budapest", "szemhejtetovalas-budapest", "sminktetovalas-eltavolitas-budapest"],
    cta: { title: "Találjuk meg a <em>te szemöldökformádat</em>", text: "Az előrajzolásnál pontosan látod, milyen lesz. Csak akkor kezdünk, ha tetszik." },
  },

  {
    slug: "ajaktetovalas-budapest",
    group: "pmu",
    parent: PMU,
    navLabel: "Ajaktetoválás",
    serviceType: "Ajaktetoválás (szájtetoválás)",
    eyebrow: "Shik Lips · Sminktetoválás",
    h1: "Ajaktetoválás Budapesten – <em>Shik Lips</em>",
    metaTitle: "Ajaktetoválás Budapest – természetes Shik Lips | INGART",
    metaDesc:
      "Ajaktetoválás (szájtetoválás) Budapesten: friss, üde szín és optikailag korrigált forma, akvarell vagy rúzsozott hatással. Ár: 120 000 Ft-tól. Foglalj online!",
    lead:
      "Az ajaktetoválás finoman kiemeli a száj természetes szépségét, és friss, üde megjelenést ad az arcnak. A megfelelő technikával a forma optikailag korrigálható, így az ajkak arányosabbnak és hangsúlyosabbnak tűnnek.",
    heroImage: "/images/works/inga-ajak-38.jpg",
    heroAlt: "Gyógyult ajaktetoválás, természetes hatású szín és kontúr",
    facts: [
      { value: "1,5–2,5 óra", label: "a kezelés ideje" },
      { value: "2–3 hét", label: "alatt áll be a szín" },
      { value: "120 000 Ft-tól", label: "szakembertől függően" },
    ],
    priceFromHuf: 120000,
    aside: {
      title: "Ajaktetoválás",
      rows: [
        ["Technika", "Akvarell vagy rúzsozott hatás"],
        ["Ár – Inga", "165 000 Ft"],
        ["Ár – Niki, Noémi", "120 000 Ft"],
        ["Időtartam – Inga", "kb. 1,5 óra"],
        ["Időtartam – Niki, Noémi", "kb. 2–2,5 óra"],
        ["Korrekció", "10 000 Ft"],
        ["Hámlás", "4–5 nap"],
      ],
      note: "Ingához időpontot kizárólag telefonon vagy üzenetben lehet kérni, Nikihez és Noémihez online, a Freshán.",
    },
    worksCat: "ajak",
    body: `
<h2>Teltebb hatás, feltöltés nélkül</h2>
<p>Az ajaktetoválás nem növeli az ajkak volumenét. Precíz tervezéssel és kivitelezéssel viszont teltebbnek láttatja őket: az egyenletes szín és a tiszta kontúr optikailag nagyobbnak mutatja a szájat, miközben az összhatás természetes marad.</p>

<h2>Akvarell vagy rúzsozott hatás?</h2>
<p>A szájtetoválás nálunk két irányban készülhet, mindig a te adottságaidhoz igazítva.</p>
<ul>
  <li><strong>Akvarelltechnika:</strong> lágy, áttetsző színkiemelés. Olyan, mintha az ajkad saját színe lenne, csak élénkebb és egyenletesebb.</li>
  <li><strong>Sminkelt, rúzsozott hatás:</strong> teltebb pigmentálás azoknak, akik határozottabb színt szeretnének minden napra.</li>
</ul>

<h2>Mit tud korrigálni az ajaktetoválás?</h2>
<p>Ha hiányzik a kontúr, halvány az ajak széle, aszimmetrikus az ajakforma, vagy pigmentfolt töri meg az egyenletes színt, az ajaktetoválással finoman korrigálhatjuk a formát, és kiegyenlíthetjük a tónust.</p>
<p>A megfelelő technikával kisebb hegek, korábbi herpesz után visszamaradt hegek, valamint Fordyce-foltok optikai álcázására is lehetőség nyílhat.</p>
<p>A szín és a forma kiválasztásánál mindig figyelembe vesszük az arcvonásaidat, az ajkaid adottságait és a bőröd alaptónusát, hogy harmonikus, természetes eredményt érjünk el.</p>

<h2>Hogyan gyógyul az ajak?</h2>
<p>Az ajak felszíne gyorsan gyógyul: a hámlás általában 4–5 nap alatt lezajlik. A szín ezután még változik, és 2–3 hét kell, mire teljesen beáll. Az első kezelést 6–8 hét múlva korrekció követi.</p>

<h2>Ajaktetoválás előtti tudnivalók</h2>
<p>Ahhoz, hogy a kezelés eredménye szép és egyenletes legyen, érdemes néhány dologra odafigyelni az ajaktetoválás előtt.</p>
<ul>
  <li><strong>Napozás és szolárium:</strong> a kezelés előtti egy hétben kerüld az erős napozást és a szoláriumot.</li>
  <li><strong>Hámlasztás:</strong> a kezelés előtti napokban ne használj hámlasztó vagy bőrvilágosító készítményeket az ajkak területén.</li>
  <li><strong>Alkoholfogyasztás:</strong> a kezelés előtti 24 órában ne fogyassz alkoholt.</li>
  <li><strong>Koffein:</strong> lehetőleg néhány órával a kezelés előtt kerüld a kávé és az energiaital fogyasztását.</li>
  <li><strong>Ajakápolás:</strong> már a kezelés előtti napokban is rendszeresen hidratáld az ajkaidat tápláló ajakápolóval, hogy a bőr megfelelő állapotban legyen.</li>
  <li><strong>Érkezz smink nélkül:</strong> a kezelésre tiszta, rúzs- és sminkmentes ajkakkal érkezz.</li>
  <li><strong>Herpeszre való hajlam esetén:</strong> ha korábban előfordult nálad ajakherpesz, mindenképpen jelezd a kezelés előtt. Az ajaktetoválás aktiválhatja a vírust, ezért megelőző vírusellenes kezelés javasolt lehet. Erre orvosi javaslatra Telviran (aciklovir) tabletta is alkalmazható. A megelőző kezelés szükségességéről, módjáról és időzítéséről mindenképpen kérd ki a kezelőorvosod véleményét.</li>
</ul>
<p><strong>Fontos:</strong> ha a kezelés időpontjában aktív herpesz, hólyag vagy seb található az ajkadon, a tetoválást a teljes gyógyulásig el kell halasztani.</p>

<h2>Korrekció és frissítés</h2>
<p>Az első kezelést korrekció követi, amelynek ára minden esetben <strong>10 000 Ft</strong>, ha 2 hónapon belül jössz vissza. 2 hónapon túl a korrekció <strong>25 000 Ft</strong>. A 2 éven belüli frissítésre 25% kedvezményt adunk. A teljes <a href="/arlista/">árlistát itt találod</a>.</p>
`,
    faq: [
      {
        q: "Nagyobb lesz a szám az ajaktetoválástól?",
        a: "A kezelés nem növeli az ajkak volumenét. Az egyenletes szín és a pontos kontúr miatt azonban a száj optikailag teltebbnek és arányosabbnak látszik.",
      },
      {
        q: "Hogyan választjuk ki a színt?",
        a: "A színt és a formát az első alkalommal közösen tervezzük meg, az arcvonásaidhoz és a bőröd tónusához igazítva. Előrajzolással megmutatjuk a formát, és csak akkor kezdünk, ha tetszik.",
      },
      {
        q: "Mikor áll be az ajaktetoválás végleges színe?",
        a: "A hámlás 4–5 nap alatt lezajlik, a szín pedig 2–3 hét alatt áll be teljesen. A korrekcióra 6–8 hét múlva kerül sor.",
      },
      {
        q: "Mi a különbség az akvarell és a rúzsozott hatás között?",
        a: "Az akvarelltechnika lágy, áttetsző színkiemelést ad, amely a természetes ajakszínt erősíti. A rúzsozott hatás teltebb, egységesebb szín, amely sminkelt megjelenést kölcsönöz.",
      },
    ],
    related: ["szemoldoktetovalas-budapest", "szemhejtetovalas-budapest", "sminktetovalas-eltavolitas-budapest"],
    cta: { title: "Friss, üde ajkak <em>minden reggel</em>", text: "Foglalj időpontot ajaktetoválásra, és tervezzük meg együtt a színt." },
  },

  {
    slug: "szemhejtetovalas-budapest",
    group: "pmu",
    parent: PMU,
    navLabel: "Szemhéjtetoválás",
    serviceType: "Szemhéjtetoválás",
    eyebrow: "Golden Eyeshadow · Baby Liner",
    priceFromHuf: 145000,
    bookingDirect: true,
    h1: "Szemhéjtetoválás Budapesten – <em>Golden Eyeshadow és Baby Liner</em>",
    metaTitle: "Szemhéjtetoválás Budapest – Golden Eyeshadow | INGART",
    metaDesc:
      "Szemhéjtetoválás Budapesten: barna, átmenetes Golden Eyeshadow, finom Baby Liner és vékony tusvonal. Nem kékül, nem mosódik el. Időpontkérés telefonon.",
    lead:
      "A szemhéjtetoválás finoman vagy hangsúlyosabban emeli ki a szem természetes szépségét, mindig a viselője stílusához igazítva. Elsősorban lágy, elegáns megoldásokkal dolgozunk.",
    heroImage: "/images/works/inga-szemhej-06.jpg",
    heroAlt: "Golden Eyeshadow szemhéjtetoválás, barna átmenetes árnyékolás",
    facts: [
      { value: "145 000 Ft", label: "a kezelés ára" },
      { value: "4–5 hét", label: "teljes gyógyulás" },
      { value: "6–8 hét", label: "múlva korrekció" },
    ],
    aside: {
      title: "Szemhéjtetoválás",
      rows: [
        ["Technikák", "Golden Eyeshadow, Baby Liner, tusvonal"],
        ["Gyógyulás", "4–5 hét"],
        ["Korrekció", "6–8 hét múlva"],
        ["Ár", "145 000 Ft"],
        ["Időtartam", "kb. 1,5 óra"],
        ["Szakember", "Szologhjan Inga"],
      ],
      note: "A szemhéjtetoválást Inga készíti. Időpontot hozzá kizárólag telefonon vagy üzenetben lehet kérni.",
    },
    worksCat: "szemhej",
    body: `
<h2>Melyik szemhéjtetoválás illik hozzád?</h2>
<ul>
  <li><strong>Golden Eyeshadow:</strong> barna, átmenetes árnyékolás a pillatő fölött. A szín a szempilláknál a legmélyebb, felfelé pedig lágyan elhalványul, mint egy gondosan elkent szemhéjpúder.</li>
  <li><strong>Baby Liner:</strong> finom optikai szemkiemelés azoknak, akik alig látható, mégis rendezett hatást szeretnének.</li>
  <li><strong>Vékony tusvonal:</strong> határozottabb, klasszikus vonal a felső pillasor mentén.</li>
</ul>
<p>Ha tusvonal nélkül szeretnél dúsabb hatású pillasort, nézd meg a <a href="/szempillasurites-budapest/">szempillasűrítést</a> is.</p>

<h2>Nem kékül, nem mosódik el</h2>
<p>A mai technikáknak és pigmenteknek köszönhetően a szemhéjtetoválás nem kékül, nem mosódik el, és a pigment nem kerül túl mélyre a bőrben. A végeredmény tartós, mégis természetes hatású. Sok esetben olyan, mintha egy tökéletesen elkészített, lágy mindennapi smink emelné ki a tekintetet.</p>

<h2>Gyógyulás</h2>
<p>A szemhéj teljes gyógyulása körülbelül 4–5 hét. Az első napokban a szín erősebb, ezt követi a hámlás, majd a pigment fokozatosan visszaerősödik. A gyógyulás alatt ne áztasd a területet, és óvd a külső hatásoktól. A korrekcióra 6–8 hét múlva kerül sor.</p>

<h2>Mire figyelj a szemhéjtetoválás előtt?</h2>
<p>Ahhoz, hogy a kezelés kényelmesen és problémamentesen történjen, kérlek, tartsd be az alábbi előkészületeket.</p>
<ul>
  <li><strong>Napozás és szolárium:</strong> a tetoválást megelőző 1 hétben kerüld a napozást és a szoláriumot. A leégett vagy irritált bőr nem alkalmas a kezelésre.</li>
  <li><strong>Alkoholfogyasztás:</strong> a tetoválást megelőző 24 órában ne fogyassz alkoholt.</li>
  <li><strong>Koffeintartalmú italok:</strong> a kezelés előtti néhány órában lehetőleg kerüld a kávét, az energiaitalt és más koffeintartalmú italokat.</li>
  <li><strong>Műszempilla:</strong> a kezelés napján nem viselhetsz műszempillát. Kérlek, a kezelés előtt gondoskodj az eltávolításáról, mert akadályozza a precíz munkavégzést.</li>
  <li><strong>Kontaktlencse:</strong> ha kontaktlencsét viselsz, a kezelés előtt ki kell venned. Hozz magaddal kontaktlencsetartó dobozt, és lehetőség szerint szemüveget is.</li>
</ul>
<p><strong>Fontos:</strong> ha a szem környékén irritáció, gyulladás vagy fertőzés található, kérlek, jelezd előre, mert ilyen esetben a kezelést el kell halasztani.</p>

<h2>Korrekció és frissítés</h2>
<p>Az első kezelést korrekció követi, amelynek ára minden esetben <strong>10 000 Ft</strong>, ha 2 hónapon belül jössz vissza. 2 hónapon túl a korrekció <strong>25 000 Ft</strong>. A 2 éven belüli frissítésre 25% kedvezményt adunk. A teljes <a href="/arlista/">árlistát itt találod</a>.</p>
`,
    faq: [
      {
        q: "Mi a különbség a Golden Eyeshadow, a Baby Liner és a tusvonal között?",
        a: "A Golden Eyeshadow barna, átmenetes árnyékolás a szemhéjon. A Baby Liner finom optikai szemkiemelés, a tusvonal pedig határozottabb vonal a pillasor mentén. A tervezésnél segítünk kiválasztani a stílusodhoz illőt.",
      },
      {
        q: "Bekékülhet a szemhéjtetoválás?",
        a: "A mai technikákkal és pigmentekkel a szemhéjtetoválás nem kékül és nem mosódik el, mert a pigment nem kerül túl mélyre a bőrben.",
      },
      {
        q: "Mennyi idő alatt gyógyul a szemhéjtetoválás?",
        a: "A teljes gyógyulás körülbelül 4–5 hét. Az első napokban erősebb a szín, ezután jön a hámlás, majd a szín fokozatosan visszatér.",
      },
    ],
    related: ["szempillasurites-budapest", "szemoldoktetovalas-budapest", "szempilla-lifting-budapest"],
    cta: { title: "Kiemelt tekintet, <em>smink nélkül is</em>", text: "Foglalj időpontot, és a tervezésnél kiválasztjuk a hozzád illő technikát." },
  },

  {
    slug: "szempillasurites-budapest",
    group: "pmu",
    parent: PMU,
    navLabel: "Szempillasűrítés",
    serviceType: "Szempillasűrítés (pillatő-tetoválás)",
    eyebrow: "Szempillasűrítés · Sminktetoválás",
    h1: "Szempillasűrítés Budapesten – <em>dúsabb hatású pillasor</em>",
    metaTitle: "Szempillasűrítés Budapest – tetovált pillatő | INGART",
    metaDesc:
      "Szempillasűrítés Budapesten: finom pigmentálás a pillák tövénél, amely optikailag dúsítja a pillasort, látható tusvonal nélkül. Ár: 65 000 Ft-tól.",
    lead:
      "Finom, természetes pigmentálás a szempillák tövénél, amely optikailag dúsabbá teszi a pillákat, és kiemeli a szemet. Tusvonal nem látszik, a szemed mégis nagyobbnak, nyitottabbnak és hangsúlyosabbnak hat.",
    heroImage: "/images/works/inga-szempillasurites-05.jpg",
    heroAlt: "Közeli kép szemről és természetes hatású szempillákról",
    facts: [
      { value: "1–1,5 óra", label: "a kezelés ideje" },
      { value: "65 000 Ft-tól", label: "szakembertől függően" },
      { value: "4–5 hét", label: "teljes gyógyulás" },
    ],
    priceFromHuf: 65000,
    aside: {
      title: "Szempillasűrítés",
      rows: [
        ["Ár – Inga", "95 000 Ft"],
        ["Ár – Niki, Noémi", "65 000 Ft"],
        ["Időtartam", "kb. 1–1,5 óra"],
        ["Korrekció", "10 000 Ft"],
        ["Hatás", "természetes, vonal nélkül"],
      ],
      note: "Ingához időpontot kizárólag telefonon vagy üzenetben lehet kérni, Nikihez és Noémihez online, a Freshán.",
    },
    worksCat: "szempillasurites",
    body: `
<h2>Mi az a szempillasűrítés?</h2>
<p>Finom, természetes pigmentálás a szempillák tövénél, amely optikailag dúsabbá teszi a pillákat, és kiemeli a szemet. Tusvonal nem látszik, a szemed mégis nagyobbnak, nyitottabbnak és hangsúlyosabbnak hat. Minden szemtípusra és minden korosztálynak ajánlott.</p>
<p>A szempillasűrítés a legvisszafogottabb szemhéjtetoválás. A pigment a pillák közé, közvetlenül a pillatőhöz kerül, így a pillasor sűrűbbnek és sötétebbnek látszik. A végeredmény annyira természetes, hogy senki sem mondaná meg róla, hogy tetoválás.</p>

<h2>Kinek ajánljuk?</h2>
<ul>
  <li>Ha <strong>smink nélkül is</strong> szeretnél kiemelt tekintetet.</li>
  <li>Ha a tusvonal túl erős lenne neked, de a pillasorod ritkásnak vagy világosnak érzed.</li>
  <li>Ha először próbálnál szemhéjtetoválást, és a legfinomabb megoldással kezdenél.</li>
</ul>

<h2>Szempillasűrítés vagy tusvonal?</h2>
<p>A tusvonal a pillasor fölött fut, és sminkként látszik. A szempillasűrítés a pillák vonalában marad, ezért nem vonalként, hanem dúsabb pillatőként érzékeljük. Ha határozottabb hatást szeretnél, a <a href="/szemhejtetovalas-budapest/">szemhéjtetoválás</a> oldalon megtalálod a Golden Eyeshadow és a tusvonal lehetőségeit.</p>

<h2>Gyógyulás és korrekció</h2>
<p>A szemhéj területe körülbelül 4–5 hét alatt gyógyul meg teljesen. Az első napokban a szín erősebb, a hámlás után pedig fokozatosan áll be a végleges árnyalat. A korrekción ellenőrizzük a pigment megtapadását, és szükség esetén finomítunk.</p>

<h2>Mire figyelj a szempillasűrítés előtt?</h2>
<p>Ahhoz, hogy a kezelés kényelmesen és problémamentesen történjen, kérlek, tartsd be az alábbi előkészületeket.</p>
<ul>
  <li><strong>Napozás és szolárium:</strong> a tetoválást megelőző 1 hétben kerüld a napozást és a szoláriumot. A leégett vagy irritált bőr nem alkalmas a kezelésre.</li>
  <li><strong>Alkoholfogyasztás:</strong> a tetoválást megelőző 24 órában ne fogyassz alkoholt.</li>
  <li><strong>Koffeintartalmú italok:</strong> a kezelés előtti néhány órában lehetőleg kerüld a kávét, az energiaitalt és más koffeintartalmú italokat.</li>
  <li><strong>Műszempilla:</strong> a kezelés napján nem viselhetsz műszempillát. Kérlek, a kezelés előtt gondoskodj az eltávolításáról, mert akadályozza a precíz munkavégzést.</li>
  <li><strong>Kontaktlencse:</strong> ha kontaktlencsét viselsz, a kezelés előtt ki kell venned. Hozz magaddal kontaktlencsetartó dobozt, és lehetőség szerint szemüveget is.</li>
</ul>
<p><strong>Fontos:</strong> ha a szem környékén irritáció, gyulladás vagy fertőzés található, kérlek, jelezd előre, mert ilyen esetben a kezelést el kell halasztani.</p>

<h2>Korrekció és frissítés</h2>
<p>Az első kezelést korrekció követi, amelynek ára minden esetben <strong>10 000 Ft</strong>, ha 2 hónapon belül jössz vissza. 2 hónapon túl a korrekció <strong>25 000 Ft</strong>. A 2 éven belüli frissítésre 25% kedvezményt adunk. A teljes <a href="/arlista/">árlistát itt találod</a>.</p>`,
    faq: [
      {
        q: "Látszani fog, hogy tetoválás?",
        a: "A szempillasűrítés a pillák tövénél készül, ezért nem tusvonalként látszik, hanem dúsabb pillasorként. A végeredmény természetes, a legtöbben nem veszik észre, hogy tetoválás.",
      },
      {
        q: "Mennyi ideig tart a kezelés?",
        a: "A szempillasűrítés körülbelül 1–1,5 órát vesz igénybe.",
      },
      {
        q: "Miben más a szempillasűrítés, mint a tusvonal?",
        a: "A tusvonal a pillasor fölött futó, sminkként látható vonal. A szempillasűrítésnél a pigment a pillák közé kerül, így a hatás vonal nélküli, sűrűbb pillatő.",
      },
    ],
    related: ["szemhejtetovalas-budapest", "szempilla-lifting-budapest", "szemoldoktetovalas-budapest"],
    cta: { title: "Hangsúlyos tekintet, <em>egyetlen vonal nélkül</em>", text: "Foglalj időpontot szempillasűrítésre az INGART Beauty szalonba." },
  },

  /* ============================ AESTHETIC TREATMENTS ============================ */
  {
    slug: "arckezelesek-budapest",
    group: "aesthetics",
    navLabel: "Esztétikai kezelések",
    serviceType: "Arckezelés",
    eyebrow: "Esztétikai kezelések · Budapest VI. kerület",
    h1: "Esztétikai kezelések Budapesten – <em>high-tech bőrápolás, személyre szabva</em>",
    metaTitle: "Arckezelés Budapest – koreai és Green Peel | INGART",
    metaDesc:
      "Prémium arckezelések Budapesten, a VI. kerületben: koreai mikrotűs kezelések, Green Peel gyógynövényes bőrmegújítás és szempilla lifting. Foglalj online!",
    lead:
      "Koreai mikrotűs technológia, 100% természetes gyógynövényes peeling és szempilla lifting egy helyen. Minden kezelést a bőröd aktuális állapotához és a céljaidhoz igazítunk.",
    heroImage: "/images/salon-3.jpg",
    heroAlt: "Az INGART Beauty kezelőszobája Budapesten",
    facts: [
      { value: "4-féle", label: "koreai mikrotűs kezelés" },
      { value: "100%", label: "gyógynövényes Green Peel" },
      { value: "5,0 ★", label: "380+ vendégértékelés" },
    ],
    children: ["koreai-mikrotus-arckezeles-budapest", "green-peel-budapest", "szempilla-lifting-budapest", "szemoldoklaminalas-budapest"],
    childrenTitle: "Kezeléseink",
    body: `
<h2>Az egészséges bőr a legszebb alap</h2>
<p>Az INGART Aesthetics kezeléseinél a bőr egészsége és természetes szépsége az első. Nem ígérünk csodát egyetlen alkalomtól. Felmérjük a bőröd állapotát, és olyan kezelést javaslunk, amely a te problémádra ad választ: szárazságra, pattanásokra, pigmentfoltokra vagy a feszesség csökkenésére.</p>
<p>Az arckezeléseket <a href="/munkaink/niki/">Niki</a> és <a href="/munkaink/noemi/">Noémi</a> végzi, mikrotűs és hámlasztó kezelésekkel, mindig a vendég igényeire szabva.</p>

<h2>Melyik kezelést válaszd?</h2>
<ul>
  <li><strong>Száraz, érzékeny, irritált bőrre:</strong> Hydra Oasis Ritual a <a href="/koreai-mikrotus-arckezeles-budapest/">koreai mikrotűs kezelések</a> közül.</li>
  <li><strong>Zsíros, aknéra hajlamos bőrre:</strong> Clear Balance Therapy.</li>
  <li><strong>Pigmentfoltokra, egyenetlen bőrszínre:</strong> Bright-Harmony Treatment vagy <a href="/green-peel-budapest/">Green Peel</a>.</li>
  <li><strong>Ráncokra, fakó, tónusvesztett bőrre:</strong> Age-Defy Therapy.</li>
  <li><strong>Nyitottabb tekintetért műszempilla nélkül:</strong> <a href="/szempilla-lifting-budapest/">szempilla lifting</a>.</li>
</ul>`,
    faq: [
      {
        q: "Honnan tudom, melyik arckezelés való nekem?",
        a: "A kezelés előtt felmérjük a bőröd állapotát, és a problémádhoz illő kezelést javasoljuk. Száraz bőrre hidratáló, aknés bőrre tisztító, pigmentfoltokra világosító, tónusvesztett bőrre feszesítő kezelést ajánlunk.",
      },
      {
        q: "Ki végzi az arckezeléseket?",
        a: "Az arckezeléseket Niki és Noémi végzi, mikrotűs és hámlasztó kezelésekkel, a bőröd igényeire szabva.",
      },
      {
        q: "Hol találom az arckezelések árait?",
        a: "Az aktuális árakat és a szabad időpontokat a Fresha foglalási oldalunkon találod, ahol azonnal le is foglalhatod a kezelést.",
      },
    ],
    related: ["sminktetovalas-budapest", "sminktetovalas-eltavolitas-budapest"],
    cta: { title: "Adj időt <em>a bőrödnek</em>", text: "Foglalj arckezelést online, azonnali visszaigazolással." },
  },

  {
    slug: "koreai-mikrotus-arckezeles-budapest",
    group: "aesthetics",
    parent: AEST,
    navLabel: "Koreai mikrotűs kezelések",
    serviceType: "Koreai mikrotűs arckezelés",
    eyebrow: "Koreai high-tech · Esztétikai kezelések",
    h1: "Koreai mikrotűs arckezelés Budapesten – <em>négy célzott kezelés</em>",
    metaTitle: "Koreai mikrotűs arckezelés Budapest | INGART Aesthetics",
    metaDesc:
      "Koreai high-tech mikrotűs arckezelések Budapesten: hidratáló, aknés bőrt nyugtató, pigmentfolt-halványító és anti-aging kezelés, személyre szabva.",
    lead:
      "Négy koreai high-tech kezelés, négy különböző bőrproblémára. A közös alap a mikrotűs technológia, amelyet a bőröd állapotához választott hatóanyagokkal párosítunk.",
    heroImage: "/images/szolg-koreai-mikrotu.jpg",
    heroAlt: "Koreai mikrotűs arckezelés közben az INGART Beauty szalonban",
    facts: [
      { value: "4 kezelés", label: "bőrproblémák szerint" },
      { value: "Koreai", label: "high-tech technológia" },
      { value: "Niki és Noémi", label: "végzi a kezeléseket" },
    ],
    menuTitle: "A négy kezelés",
    menu: [
      {
        name: "Hydra Oasis Ritual",
        text: "Intenzív hidratálás és nyugtatás mikrotűs technológiával, hialuronsavval és őssejtkivonatokkal. Segít visszaállítani a bőr komfortérzetét.",
        for: "Száraz, érzékeny, irritált bőrre",
      },
      {
        name: "Clear Balance Therapy",
        text: "Antibakteriális hatóanyagokkal nyugtatja és tisztítja a bőrt, és csökkenti a gyulladást.",
        for: "Zsíros, aknéra hajlamos bőrre, pattanás utáni hegekre, tág pórusokra",
      },
      {
        name: "Bright-Harmony Treatment",
        text: "Világosító szérumok és mikrotűs technológia egységesíti a bőrtónust, és halványítja a sötét foltokat. A bőr frissebb és ragyogóbb lesz.",
        for: "Pigmentfoltokra, napkárosodás okozta egyenetlen bőrszínre",
      },
      {
        name: "Age-Defy Therapy",
        text: "Peptidekben gazdag hatóanyagokkal serkenti a kollagéntermelést, feszesíti és simítja a bőrt.",
        for: "Ráncokra, finom vonalakra, fakó, tónusvesztett bőrre",
      },
    ],
    body: `
<h2>Mi is az a koreai mikrotűs kezelés?</h2>
<p>Prémium, kollagéntermelést serkentő bőrmegújító eljárás, amelynek alapja a mikrotűs technológia és a koreai high-tech hatóanyagok párosítása.</p>

<h2>Hogyan működik?</h2>
<ul>
  <li>A kezelés során nagyon vékony, steril mikrotűk apró csatornákat hoznak létre a bőrben.</li>
  <li>Ezek a mikroszúrások beindítják a szervezet öngyógyító folyamatait, és aktiválják a kollagén- és elasztintermelést.</li>
  <li>A bőr feszesebb, rugalmasabb, élettel telibb lesz.</li>
  <li>A mikrotűk által megnyitott „kapukon” keresztül a koncentrált koreai hatóanyagok (peptidek, növényi őssejtek, vitaminok, hialuronsav) mélyen bejutnak a bőrbe.</li>
</ul>

<h2>Milyen problémákra jó?</h2>
<ul>
  <li>Finom ráncok halványítása</li>
  <li>A bőr feszesítése, a rugalmasság javítása</li>
  <li>A pórusok méretének csökkentése</li>
  <li>Pigmentfoltok, napkárosodás kezelése</li>
  <li>Hegek (akné, műtéti, striák) enyhítése</li>
  <li>Fakó, fáradt bőr újraélesztése</li>
</ul>

<h2>Hogyan választunk kezelést?</h2>
<p>A kezelés előtt megnézzük a bőröd állapotát, és megbeszéljük, mi zavar leginkább. Ha több problémád is van, sorrendet állítunk fel: először a bőr komfortérzetét és egyensúlyát állítjuk helyre, utána jöhet a tónus és a feszesség.</p>
<p>Ha a bőröd megújítására erősebb, hámlasztó megoldást keresel, nézd meg a <a href="/green-peel-budapest/">Green Peel</a> gyógynövényes kezelést is.</p>`,
    faq: [
      {
        q: "Melyik koreai mikrotűs kezelést válasszam?",
        a: "Száraz, érzékeny bőrre a Hydra Oasis Ritual, zsíros és aknés bőrre a Clear Balance Therapy, pigmentfoltokra a Bright-Harmony Treatment, ráncokra és tónusvesztett bőrre az Age-Defy Therapy ajánlott. A kezelés előtt felmérjük a bőrödet, és segítünk dönteni.",
      },
      {
        q: "Ki végzi a mikrotűs kezeléseket?",
        a: "A kezeléseket Niki és Noémi végzi, mindig a vendég igényeire szabva.",
      },
      {
        q: "Hol találom az árakat és a szabad időpontokat?",
        a: "Az aktuális árak és időpontok a Fresha foglalási oldalunkon láthatók a „Koreai High-Tech Mikrotűs Kezelések” kategóriában.",
      },
    ],
    related: ["green-peel-budapest", "szempilla-lifting-budapest", "arckezelesek-budapest"],
    cta: { title: "Kezdjük a <em>bőröd felmérésével</em>", text: "Foglalj koreai mikrotűs arckezelést online." },
  },

  {
    slug: "green-peel-budapest",
    group: "aesthetics",
    parent: AEST,
    navLabel: "Green Peel",
    serviceType: "Green Peel gyógynövényes peeling",
    eyebrow: "Green Peel · Esztétikai kezelések",
    h1: "Green Peel Budapesten – <em>gyógynövényes bőrmegújítás</em>",
    metaTitle: "Green Peel Budapest – gyógynövényes bőrmegújítás | INGART",
    metaDesc:
      "Green Peel kezelés Budapesten: 100% természetes gyógynövénykeverék savak nélkül. Fresh és Energy kezelés pattanásokra, pigmentfoltokra, fakó bőrre.",
    lead:
      "A Green Peel természetes gyógynövénykeverékkel frissíti fel a bőrt, serkenti a sejtmegújulást, és visszaadja a ragyogást. Nem tartalmaz savakat vagy kémiai összetevőket.",
    heroImage: "/images/szolg-green-peel.jpg",
    heroAlt: "Green Peel gyógynövényes pakolás felvitele az INGART Beauty szalonban",
    facts: [
      { value: "100%", label: "természetes gyógynövény" },
      { value: "0", label: "sav és kémiai összetevő" },
      { value: "2 kezelés", label: "Fresh és Energy" },
    ],
    menuTitle: "Green Peel kezeléseink",
    menu: [
      {
        name: "Green Peel Fresh",
        text: "Gyengéd, mégis látványosan hatékony bőrmegújítás. Természetes gyógynövénykeverékkel frissíti fel a bőrt, serkenti a sejtmegújulást, és visszaadja a ragyogást.",
        for: "Fakó, fáradt bőrre és az Energy kúra utáni fenntartásra",
      },
      {
        name: "Green Peel Energy",
        text: "Intenzív gyógynövényes peeling, amely beindítja a sejtmegújulást, és fokozza a keringést. A bőr friss, feszes és ragyogó lesz tőle.",
        for: "Bőrhibákra, hegekre, pigmentfoltokra, pattanásokra",
      },
    ],
    body: `
<h2>Mi az a Green Peel?</h2>
<p>A Green Peel gyógynövényes hámlasztó kezelés. A hatását nem savak, hanem egy 100% természetes gyógynövénykeverék adja, amely serkenti a bőr saját megújulási folyamatait. Ezért olyanoknak is jó választás lehet, akik a savas hámlasztást kerülnék.</p>

<h2>Fresh vagy Energy?</h2>
<p>A két kezelés erősségben és célban tér el. Az <strong>Energy</strong> az intenzívebb: akkor ajánljuk, ha konkrét bőrhibán, hegen, pigmentfolton vagy pattanásos bőrön szeretnél javítani. A <strong>Fresh</strong> gyengédebb frissítés, amely önmagában is felélénkíti a fakó bőrt, és jó „catch-up” kezelés az Energy kúra után, hogy megmaradjon a ragyogó, egészséges bőrkép.</p>

<h2>Milyen eredményre számíthatsz?</h2>
<p>A kezelés után a bőr frissebb, feszesebb és egyenletesebb. A pontos kezelési tervet a bőröd állapota alapján állítjuk össze, és a kezelés előtt elmondjuk, mire számíts a következő napokban.</p>
<p>Ha a hámlasztás helyett inkább hatóanyag-bevitelre építő kezelést keresel, nézd meg a <a href="/koreai-mikrotus-arckezeles-budapest/">koreai mikrotűs kezeléseket</a>.</p>`,
    faq: [
      {
        q: "Mi a különbség a Green Peel Fresh és az Energy között?",
        a: "Az Energy intenzívebb, sejtmegújító kezelés bőrhibákra, hegekre, pigmentfoltokra és pattanásokra. A Fresh gyengédebb frissítés, amely fakó bőrre és az Energy kúra utáni fenntartásra ajánlott.",
      },
      {
        q: "Tartalmaz savat a Green Peel?",
        a: "Nem. A Green Peel 100% természetes gyógynövénykeverékkel dolgozik, savak és kémiai összetevők nélkül.",
      },
      {
        q: "Hol tudok Green Peel kezelést foglalni Budapesten?",
        a: "Az INGART Beauty szalonban, a VI. kerületi Rózsa utca 64. alatt. Az időpontot a Fresha foglalási oldalunkon tudod lefoglalni, ahol az aktuális árakat is látod.",
      },
    ],
    related: ["koreai-mikrotus-arckezeles-budapest", "szempilla-lifting-budapest", "arckezelesek-budapest"],
    cta: { title: "Ragyogó bőr, <em>természetes úton</em>", text: "Foglalj Green Peel kezelést online." },
  },

  {
    slug: "szempilla-lifting-budapest",
    group: "aesthetics",
    parent: AEST,
    navLabel: "Szempilla lifting",
    serviceType: "Szempilla lifting",
    eyebrow: "Szempilla lifting · Koreai lash lift",
    h1: "Szempilla lifting Budapesten – <em>ívelt pillák műszempilla nélkül</em>",
    metaTitle: "Szempilla lifting Budapest – koreai lash lift | INGART",
    metaDesc:
      "Szempilla lifting Budapesten: a saját pilláidat emeljük és formázzuk, a hatás 4–6 hétig tart. Koreai lash lift, szemöldöklaminálás és combo kezelés.",
    lead:
      "A szempilla lifting a saját pilláidat emeli meg és formázza, így a tekintet nyitottabb és frissebb lesz. Különösen jó választás egyenes vagy lefelé ívelő pillákra, mert műszempilla nélkül ad látványos ívet.",
    heroImage: "/images/gallery/lifting-03.jpg",
    heroAlt: "Megemelt, ívelt szempillák szempilla lifting után",
    facts: [
      { value: "4–6 hét", label: "tartós eredmény" },
      { value: "3 kezelés", label: "pillára, combo is" },
      { value: "0", label: "műszempilla" },
    ],
    menuTitle: "Szempilla lifting kezelések",
    menu: [
      {
        name: "Koreai Szempilla Lifting",
        text: "Több mint egy hagyományos szempillaemelés. A speciális technika egészen a pillák tövétől emel, így látványosabb, tartósabb ívet ad. Az ápoló és erősítő hatóanyagok segítenek megőrizni a pillák rugalmasságát.",
        for: "5–6 hétig tartó hatás",
      },
      {
        name: "Lash Lifting",
        text: "Finoman megemeli a saját pilláid ívét, így hosszabbnak és nyitottabbnak tűnnek szempillaspirál nélkül is. Az árban a szempillafestés is benne van.",
        for: "Körülbelül 4 hétig tartó hatás",
      },
      {
        name: "Szemöldök és szempilla combo",
        text: "Szempilla lifting és szemöldöklaminálás egy alkalommal, festéssel és formázással. Hetekig rendezett, hangsúlyos tekintet smink nélkül is.",
        for: "A két kezelés együtt",
      },
    ],
    body: `
<h2>Kinek ajánljuk a szempilla liftinget?</h2>
<ul>
  <li>Ha a pilláid <strong>egyenesek vagy lefelé ívelnek</strong>, és nyitottabb tekintetet szeretnél.</li>
  <li>Ha unod, hogy minden reggel szempillaspirált kell használnod.</li>
  <li>Ha nem szereted a műszempillát, de természetes, mégis látványos hatásra vágysz.</li>
</ul>

<h2>Koreai vagy klasszikus lifting?</h2>
<p>A klasszikus lash lifting megemeli a pillák ívét, és az ár a festést is tartalmazza. A koreai technika egészen a tőtől emel, ezért az ív látványosabb és tovább tart, az ápoló hatóanyagok pedig a pillák rugalmasságát is támogatják. Ha először próbálod, a konzultáción segítünk választani.</p>

<h2>Meddig tart az eredmény?</h2>
<p>A koreai szempilla lifting 5–6 héten át, a klasszikus lash lifting körülbelül 4 hétig őrzi meg a formáját. A pillák közben egészségesek, ápoltak és természetesen íveltek maradnak.</p>

<h2>Szemöldököt is rendeznél?</h2>
<p>A szempilla lifting jól párosítható szemöldöklaminálással: a combo kezelésnél a kettő egy alkalommal készül el. A laminálásról és a szemöldökstylingról a <a href="/szemoldoklaminalas-budapest/">szemöldöklaminálás</a> oldalon olvashatsz.</p>`,
    faq: [
      {
        q: "Meddig tart a szempilla lifting?",
        a: "A koreai szempilla lifting 5–6 hétig, a klasszikus lash lifting körülbelül 4 hétig őrzi meg a formáját.",
      },
      {
        q: "Kinek ajánlott a szempilla lifting?",
        a: "Azoknak, akiknek egyenesek vagy lefelé ívelnek a pilláik, és műszempilla nélkül szeretnének nyitottabb tekintetet. Jó választás annak is, aki nem szeretne naponta szempillaspirált használni.",
      },
      {
        q: "Benne van az árban a szempillafestés?",
        a: "A Lash Lifting kezelés ára a szempillafestést is tartalmazza, így a pillák sötétebbek és látványosabbak lesznek smink nélkül is.",
      },
      {
        q: "Mi a különbség a koreai és a klasszikus szempilla lifting között?",
        a: "A koreai technika egészen a pillák tövétől emel, ezért látványosabb és tartósabb ívet ad, és ápoló, erősítő hatóanyagokkal dolgozik.",
      },
    ],
    related: ["szemoldoklaminalas-budapest", "szempillasurites-budapest", "szemoldoktetovalas-budapest"],
    cta: { title: "Ébredj <em>kész tekintettel</em>", text: "Foglalj szempilla liftinget vagy combo kezelést online." },
  },

  {
    slug: "szemoldoklaminalas-budapest",
    group: "aesthetics",
    parent: AEST,
    navLabel: "Szemöldöklaminálás",
    serviceType: "Szemöldöklaminálás és szemöldökstyling",
    eyebrow: "Szemöldöklaminálás · Szemöldökstyling",
    h1: "Szemöldöklaminálás Budapesten – <em>rendezett szemöldök tetoválás nélkül</em>",
    metaTitle: "Szemöldöklaminálás Budapest – szemöldökstyling | INGART",
    metaDesc:
      "Szemöldöklaminálás és szemöldökstyling Budapesten, a VI. kerületben: tartósan rendezett, dúsabb hatású szemöldök laminálással, festéssel és formázással.",
    lead:
      "A szemöldöklaminálás hosszabb távra rendezi a szemöldökszálakat, a festés és a precíz formázás pedig karaktert ad. Jó választás, ha rendezett, hangsúlyos szemöldököt szeretnél, de még nem döntöttél a sminktetoválás mellett.",
    heroImage: "/images/gallery/lifting-06.jpg",
    heroAlt: "Rendezett, formázott szemöldök és megemelt szempillák",
    facts: [
      { value: "2 kezelés", label: "önállóan vagy combóban" },
      { value: "Festés", label: "és precíz formázás" },
      { value: "0", label: "tetoválás" },
    ],
    menuTitle: "Szemöldökkezelések",
    menu: [
      {
        name: "Szemöldöklaminálás és styling",
        text: "Tartósan rendezett, dúsabb hatású szemöldök laminálással, festéssel és precíz formázással, az arc karakteréhez igazítva.",
        for: "Ha még nem döntöttél a sminktetoválás mellett",
      },
      {
        name: "Szemöldök és szempilla combo",
        text: "Szempilla lifting és szemöldöklaminálás egy alkalommal, festéssel és formázással. Hetekig rendezett, hangsúlyos tekintet smink nélkül is.",
        for: "A két kezelés együtt",
      },
    ],
    body: `
<h2>Mi az a szemöldöklaminálás?</h2>
<p>A laminálás a saját szemöldökszálaidat rendezi a kívánt irányba, így a szemöldök dúsabbnak, formásabbnak és ápoltabbnak hat. A festés mélyíti a színt, a formázás pedig az arcod karakteréhez igazítja az ívet.</p>

<h2>Kinek ajánljuk?</h2>
<ul>
  <li>Ha van elég szemöldökszálad, csak <strong>rendezetlenek vagy lefelé állnak</strong>.</li>
  <li>Ha kipróbálnád, milyen egy hangsúlyosabb forma, mielőtt a <a href="/szemoldoktetovalas-budapest/">szemöldöktetoválás</a> mellett döntesz.</li>
  <li>Ha reggelente nem szeretnél szemöldökzselével és ceruzával bajlódni.</li>
</ul>

<h2>Laminálás vagy tetoválás?</h2>
<p>A laminálás a meglévő szálakkal dolgozik, ezért akkor ad szép eredményt, ha van miből építkezni. Ha a szemöldököd ritkás, hiányos vagy aszimmetrikus, a púderes szemöldöktetoválás tartósabb megoldás. Ha bizonytalan vagy, a konzultáción megnézzük, melyik illik hozzád.</p>

<h2>Szempillával együtt</h2>
<p>A combo kezelésnél a laminálás mellé <a href="/szempilla-lifting-budapest/">szempilla lifting</a> is készül, egy alkalommal. Így a szemöldök és a pillák együtt adnak rendezett, nyitott tekintetet.</p>`,
    faq: [
      {
        q: "Kinek ajánlott a szemöldöklaminálás?",
        a: "Azoknak, akiknek van elég szemöldökszáluk, de rendezetlenek, és tartósan formás, dúsabb hatású szemöldököt szeretnének tetoválás nélkül.",
      },
      {
        q: "Mi a különbség a szemöldöklaminálás és a szemöldöktetoválás között?",
        a: "A laminálás a saját szálakat rendezi, festi és formázza. A szemöldöktetoválás pigmenttel pótolja a hiányzó részeket, ezért ritkás vagy hiányos szemöldöknél az ad tartósabb eredményt.",
      },
      {
        q: "Kérhetem a laminálást szempilla liftinggel együtt?",
        a: "Igen. A Szemöldök és szempilla combo kezelésnél a kettő egy alkalommal készül el, festéssel és formázással.",
      },
      {
        q: "Hol találom az árakat és a szabad időpontokat?",
        a: "Az aktuális árakat és a szabad időpontokat a Fresha foglalási oldalunkon látod, ott tudsz időpontot is foglalni.",
      },
    ],
    related: ["szempilla-lifting-budapest", "szemoldoktetovalas-budapest", "green-peel-budapest"],
    cta: { title: "Rendezett szemöldök <em>minden reggel</em>", text: "Foglalj szemöldöklaminálást vagy combo kezelést online." },
  },

  /* ============================ LASER ============================ */
  {
    slug: "sminktetovalas-eltavolitas-budapest",
    group: "laser",
    navLabel: "Tetováláseltávolítás",
    serviceType: "Sminktetoválás-eltávolítás (lézeres és enzimes)",
    eyebrow: "Tetováláseltávolítás · Budapest VI. kerület",
    priceFromHuf: 25000,
    h1: "Sminktetoválás-eltávolítás – <em>a múlt pigmentjei nélkül</em>",
    metaTitle: "Sminktetoválás-eltávolítás Budapest – lézer, enzim | INGART",
    metaDesc:
      "Sminktetoválás-eltávolítás Budapesten lézeres és enzimes módszerrel. Régi, elszíneződött szemöldök-, ajak- és szemhéjtetoválás halványítása, javítása.",
    lead:
      "Régi, elszíneződött vagy túl erős sminktetoválás? Tiszta alapot teremtünk, hogy az új forma és szín harmonikusan illeszkedjen az arcodhoz. Lézeres és enzimes eltávolítással is dolgozunk.",
    heroImage: "/images/gallery/eltavolitas-fokep.jpg",
    heroAlt: "Lézeres sminktetoválás-eltávolítás szemöldökön: kezelés előtt és közvetlenül a kezelés után",
    facts: [
      { value: "25 000 Ft", label: "lézeres vagy enzimes" },
      { value: "Egyéni", label: "kezelésszám" },
      { value: "Fotó alapján", label: "előzetes felmérés" },
    ],
    aside: {
      title: "Eltávolítás",
      rows: [
        ["Módszer", "Lézer (carbon is), enzim"],
        ["Terület", "Szemöldök, ajak, szemhéj"],
        ["Kezelésszám", "egyéni"],
        ["Ár", "25 000 Ft"],
      ],
      note: "Foglalás előtt küldj egy jól látható fotót a tetoválásról, hogy a megfelelő módszert tudjuk javasolni.",
    },
    menuTitle: "Két módszer, egy cél",
    menu: [
      {
        name: "Lézeres tetováláseltávolítás",
        text: "Célzott lézertechnológiával bontjuk le a festékpigmenteket, miközben a környező bőr és a szőrtüszők nem sérülnek. Már az első alkalom után látványos a halványodás, a végleges eredményhez azonban több kezelés kell.",
        for: "Sötét, szürkés, elszíneződött pigmentekre",
      },
      {
        name: "Enzimes tetováláseltávolítás",
        text: "Speciális enzimes oldatot juttatunk a bőrbe, amely fellazítja a pigmentet, és segíti a fokozatos távozását. Kíméletes eljárás, amely a bőr regenerációját is támogatja.",
        for: "Sárgás, zöldes és világos pigmentekre, amelyeket a lézer már nem tud kezelni",
      },
    ],
    body: `
<h2>Mikor van szükség eltávolításra?</h2>
<ul>
  <li>Ha a régi sminktetoválás <strong>elszíneződött</strong>: szürkés, kékes vagy pirosas árnyalatú lett.</li>
  <li>Ha a forma <strong>túl erős, túl sötét vagy aszimmetrikus</strong>, és már nem illik hozzád.</li>
  <li>Ha új sminktetoválást szeretnél, de a régi pigment torzítaná az új színt.</li>
</ul>
<p>Sokan azonnali fedést kérnének, de ez ritkán ad szép eredményt. A régi pigmentre rátetovált új szín idővel torzul. Tiszta alapon viszont az új <a href="/sminktetovalas-budapest/">sminktetoválás</a> természetes hatású és hosszú távon is esztétikus lesz.</p>

<h2>Lézeres tetováláseltávolítás</h2>
<p>A kezelések során kiemelt figyelmet fordítunk a bőr épségének megőrzésére és a szőrszálak természetes színének megtartására. Célunk nem csupán a pigment fokozatos eltávolítása, hanem a bőr lehető legkíméletesebb kezelése is.</p>
<p>Nagy hangsúlyt fektetünk a megfelelő technológiára, a precíz beállításokra és a bőr egyéni adottságaira.</p>
<p>A lézeres eltávolítás része a carbon kezelés is. Erre külön nem lehet időpontot foglalni: a helyszínen, a tetoválást élőben látva döntjük el, pontosan melyik lézeres eljárásra van szükség.</p>
<p>A munkánk eredményét saját vendégeink előtte–utána fotóin is megtekintheted.</p>

<h2>Lézeres vagy enzimes?</h2>
<p>A két módszer más-más pigmentre hat jól. A lézer a sötétebb pigmenteket bontja le hatékonyan. Az enzimes eljárást akkor választjuk, ha a pigment sárgás, zöldes vagy annyira világos, hogy a lézer már nem tudja megfelelően kezelni. A legjobb eredmény érdekében a kettőt gyakran kombináljuk, így a halványítás hatékonyabb és jobban irányítható.</p>

<h2>Hány kezelés kell?</h2>
<p>A kezelések száma minden esetben egyéni. Függ a tetoválás típusától, színétől és mélységétől, valamint attól, hogyan reagál a bőröd. Ezért kérünk előre fotót: így már a foglalás előtt reális képet tudunk adni arról, mire számíthatsz.</p>
`,
    faq: [
      {
        q: "Hány kezelés kell a sminktetoválás eltávolításához?",
        a: "A kezelések száma egyéni, a tetoválás típusától, színétől, mélységétől és a bőr reakciójától függ. Már az első alkalom után látható a halványodás, a végleges eredményhez azonban több kezelés szükséges.",
      },
      {
        q: "Lézeres vagy enzimes eltávolítást válasszak?",
        a: "A lézer a sötétebb pigmentekre hat jól. Az enzimes eltávolítást sárgás, zöldes vagy nagyon világos pigmenteknél ajánljuk, amelyeket a lézer már nem tud kezelni. Gyakran a két módszert kombináljuk.",
      },
      {
        q: "Sérülnek a szemöldökszálak a lézeres eltávolításnál?",
        a: "A lézer célzottan a festékpigmenteket bontja le, a környező bőr és a szőrtüszők nem sérülnek.",
      },
      {
        q: "Máshol készült sminktetoválást is eltávolítotok?",
        a: "Igen. Küldj egy jól látható fotót a tetoválásról, és megmondjuk, melyik módszert javasoljuk, illetve hogy utána készíthető-e új sminktetoválás.",
      },
    ],
    related: ["szemoldoktetovalas-budapest", "ajaktetovalas-budapest", "sminktetovalas-budapest"],
    cta: { title: "Kezdjük <em>tiszta lappal</em>", text: "Küldj fotót a régi tetoválásodról, vagy foglalj időpontot eltávolításra online." },
  },

  {
    slug: "ingart-academy",
    group: "academy",
    navLabel: "INGART Academy",
    serviceType: "Sminktetováló továbbképzés",
    eyebrow: "Oktatás · INGART Academy",
    h1: "INGART Academy – <em>sminktetováló továbbképzések Budapesten</em>",
    metaTitle: "Sminktetováló továbbképzés Budapest – INGART Academy",
    metaDesc:
      "Sminktetováló továbbképzés Budapesten Szologhjan Inga mesterrel: Fluffy Brows, Golden Eyeshadow és Shik Lips masterclass 2–3 fős privát csoportokban.",
    lead:
      "Továbbképzések gyakorló sminktetováló szakembereknek, akik magasabb szintre emelnék a technikájukat. Az oktatásokat Szologhjan Inga többszörösen díjnyertes sminktetováló mester tartja.",
    heroImage: "/images/gallery/oktatas-11.jpg",
    heroAlt: "INGART Academy – Szologhjan Inga oktatás közben",
    facts: [
      { value: "1 nap", label: "modulonként" },
      { value: "2–3 fő", label: "privát csoport" },
      { value: "Havonta", label: "induló időpontok" },
    ],
    aside: {
      title: "Jelentkezés",
      rows: [
        ["Kinek", "Gyakorló sminktetoválóknak"],
        ["Időtartam", "1 nap / modul"],
        ["Csoport", "2–3 fő"],
        ["Modell", "a résztvevő hozza"],
      ],
      note: "Az aktuális időpontokért és a részvételi díjért írj nekünk e-mailben.",
      mailto: true,
    },
    menuTitle: "Elérhető modulok",
    menu: [
      { name: "Fluffy Brows Masterclass", text: "Púderes szemöldöktechnika a tervezéstől a gyógyult eredményig.", for: "1 napos modul" },
      { name: "Golden Eyeshadow Masterclass", text: "Barna, átmenetes szemhéjtetoválás lágy, elegáns, mindennapi hatással.", for: "1 napos modul" },
      { name: "Shik Lips Masterclass", text: "Természetes ajaktetoválás: formakorrekció, színválasztás, akvarelltechnika.", for: "1 napos modul" },
    ],
    body: `
<h2>Kinek szól a képzés?</h2>
<p>Jelenleg csak továbbképzést tartunk, gyakorló sminktetoválóknak. Azoknak ajánljuk, akik szeretnék finomítani a technikájukat, és a legújabb trendek szerint fejlődni.</p>

<h2>Hogyan zajlik egy masterclass?</h2>
<p>Minden modul egynapos. A nap élő bemutatóval indul, amelyen lépésről lépésre végigkövetheted a technikát, ezután modellen gyakorolsz, közvetlen visszajelzéssel. A gyakorlómodellt a résztvevő biztosítja.</p>
<p>A képzések mini, 2–3 fős privát csoportokban zajlanak. Így mindenkire jut figyelem, és a nap a te szintedhez, a te kérdéseidhez igazodik.</p>

<h2>Ki tanít?</h2>
<p><a href="/munkaink/szologhjan-inga/">Szologhjan Inga</a> International Permanent Makeup Master, tréner, nemzetközi versenybíró és előadó. A precizitást, a természetes hatást és a prémium minőséget képviseli minden munkájában, és eddig több mint 100 tanulót képzett.</p>

<h2>Időpontok és jelentkezés</h2>
<p>A képzések folyamatosan, havi rendszerességgel indulnak, az aktuális időpontokat rendszeresen frissítjük. Ha kérdésed van, vagy jelentkeznél, írj nekünk e-mailben.</p>`,
    faq: [
      {
        q: "Kezdőknek is indul sminktetováló képzés?",
        a: "Jelenleg csak továbbképzést tartunk, gyakorló sminktetoválóknak.",
      },
      {
        q: "Hány fős csoportokban zajlik a képzés?",
        a: "A képzések mini, 2–3 fős privát csoportokban zajlanak, hogy mindenkire jusson figyelem.",
      },
      {
        q: "Kell modellt hoznom a képzésre?",
        a: "Igen, a gyakorlómodellt neked kell hoznod. Minden modulban van élő bemutató, utána modellen gyakorolsz.",
      },
      {
        q: "Hogyan jelentkezhetek az INGART Academy képzéseire?",
        a: "Írj nekünk e-mailben az ingart.beauty@gmail.com címre. A képzések havi rendszerességgel indulnak, az aktuális időpontokat e-mailben küldjük el.",
      },
    ],
    related: ["szemoldoktetovalas-budapest", "szemhejtetovalas-budapest", "ajaktetovalas-budapest"],
    cta: { title: "Emeld magasabb szintre <em>a technikádat</em>", text: "Írj nekünk, és elküldjük a következő masterclass időpontjait.", mailto: true },
  },
];

// Morzsamenü minden oldalhoz
for (const s of services) {
  s.crumbs = [...(s.parent ? [s.parent] : []), { label: s.navLabel, url: `/${s.slug}/` }];
}

module.exports = services;
