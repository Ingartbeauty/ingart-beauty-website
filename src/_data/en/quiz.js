// English texts for the treatment finder on the home page. The structure comes from ../quiz.json
// (the "result" values stay the Hungarian page keys); only the visible texts are replaced here.
// A text missing from the list stays Hungarian – add it when the Hungarian quiz changes.
const hu = require("../quiz.json");
const t = {
  "Min szeretnél változtatni?": "What would you like to change?",
  "A szemöldökömön": "My eyebrows",
  "Az ajkaimon": "My lips",
  "A szememen, a tekintetemen": "My eyes, my look",
  "Az arcbőrömön": "My skin",
  "Egy régi sminktetováláson": "An old permanent makeup",
  "Milyen most a szemöldököd?": "What are your eyebrows like now?",
  "Ritkás, hiányos vagy aszimmetrikus, naponta ki kell rajzolnom": "Sparse, patchy or uneven – I have to pencil them in every day",
  "Van elég szál, csak rendezetlen, és még nem döntöttem a tetoválás mellett": "I have enough hairs, they are just unruly, and I have not decided on permanent makeup yet",
  "Régi tetoválás van rajta, ami elszíneződött vagy nem tetszik a formája": "I have old permanent makeup that has changed colour or a shape I do not like",
  "Mit szeretnél az ajkaidnál?": "What would you like for your lips?",
  "Élénkebb, egyenletesebb színt és szebb kontúrt rúzs nélkül": "A brighter, more even colour and a nicer contour without lipstick",
  "Régi ajaktetoválásom van, amit eltüntetnék vagy kijavíttatnék": "I have an old lip tattoo that I would like removed or corrected",
  "Mit szeretnél a szemednél?": "What would you like for your eyes?",
  "Finom tusvonalat vagy szemhéjárnyalást, ami nem kenődik el": "A soft eyeliner or eyelid shading that does not smudge",
  "Dúsabbnak ható szempillatövet, észrevétlenül": "A fuller-looking lash line, without anyone noticing",
  "Ívelt, felfelé álló saját pillákat műszempilla nélkül": "Curled, lifted natural lashes without extensions",
  "Mi zavar leginkább a bőrödön?": "What bothers you most about your skin?",
  "Száraz, érzékeny, feszülő": "Dry, sensitive, tight",
  "Zsíros, pattanásra hajlamos, tág pórusú": "Oily, breakout-prone, with enlarged pores",
  "Akné vagy pattanás után megmaradt hegek": "Scars left after acne or breakouts",
  "Pigmentfoltos, egyenetlen színű": "Pigmentation spots, uneven tone",
  "Ráncok, finom vonalak, feszességvesztés": "Wrinkles, fine lines, loss of firmness",
  "Fakó, fáradt, természetes megújulást szeretnék": "Dull and tired – I would like natural renewal",
  "Milyen színű most a régi tetoválás?": "What colour is the old permanent makeup now?",
  "Sötét, szürkés vagy kékes": "Dark, greyish or bluish",
  "Sárgás, zöldes vagy nagyon világos": "Yellowish, greenish or very light",
  "Nem tudom megítélni": "I cannot tell",
};
const tr = (s) => {
  if (!t[s]) console.warn("[en/quiz] missing English text for:", s);
  return t[s] || s;
};
const questions = {};
for (const [key, q] of Object.entries(hu.questions)) {
  questions[key] = { text: tr(q.text), options: q.options.map((o) => ({ ...o, label: tr(o.label) })) };
}
module.exports = { start: hu.start, questions };
