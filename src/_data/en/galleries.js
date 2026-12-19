// English headings and image descriptions for the galleries in ../galleries.json (keys stay Hungarian).
const hu = require("../galleries.json");
const heads = {
  "szempilla-lifting-budapest": { eyebrow: "Our work", title: "Lash lift", em: "– real results" },
  "sminktetovalas-eltavolitas-budapest": { eyebrow: "Results", title: "Permanent makeup removal", em: "– before and after" },
  "green-peel-budapest": { eyebrow: "Results", title: "Green Peel", em: "– before and after" },
  "ingart-academy": { eyebrow: "INGART Academy", title: "Our students", em: "after the courses" },
};
const alts = [
  ["Green Peel kezelés, előtte és utána – INGART Budapest", "Green Peel treatment, before and after – INGART Budapest"],
  ["Green Peel gyógynövényes pakolás felvitele – INGART Budapest", "Green Peel herbal mask being applied – INGART Budapest"],
  ["Lézeres sminktetoválás-eltávolítás, előtte és utána – INGART Budapest", "Laser permanent makeup removal, before and after – INGART Budapest"],
  ["INGART Academy – tanulók a képzés után oklevéllel", "INGART Academy – students with their certificates after the course"],
  ["Szempilla lifting eredmény – INGART Budapest", "Lash lift result – INGART Budapest"],
  ["Szologhjan Inga élő bemutatón", "Inga Szologhjan at a live demonstration"],
  ["Szologhjan Inga oklevéllel és díjjal", "Inga Szologhjan with a certificate and an award"],
  ["Szologhjan Inga munka közben egy szakmai rendezvényen", "Inga Szologhjan at work at an industry event"],
  ["Szologhjan Inga előadóként a színpadon", "Inga Szologhjan on stage as a speaker"],
  ["Szologhjan Inga előadást tart a WORLDS rendezvényen", "Inga Szologhjan speaking at the WORLDS event"],
  ["Szologhjan Inga előadás közben", "Inga Szologhjan giving a talk"],
  ["Szologhjan Inga előadás előtt", "Inga Szologhjan before a talk"],
  ["Szologhjan Inga első helyezettként – Eyeliner Shadow kategória", "Inga Szologhjan as first-place winner – Eyeliner Shadow category"],
  ["Szologhjan Inga egy szakmai rendezvényen", "Inga Szologhjan at an industry event"],
  ["Szologhjan Inga díjjal – The Queen's Night Hungary", "Inga Szologhjan with an award – The Queen's Night Hungary"],
  ["Szologhjan Inga díjjal és virágcsokorral", "Inga Szologhjan with an award and a bouquet"],
  ["Szologhjan Inga díjjal a WULOP versenyen", "Inga Szologhjan with an award at the WULOP championship"],
  ["Szologhjan Inga díjjal a WORLDS versenyen", "Inga Szologhjan with an award at the WORLDS championship"],
  ["Szologhjan Inga bemutató kezelés közben", "Inga Szologhjan during a demonstration treatment"],
  ["Szologhjan Inga a versenyen nyert kupákkal", "Inga Szologhjan with the trophies she won at the championship"],
  ["Szologhjan Inga a győztesek között – szemöldök kategória", "Inga Szologhjan among the winners – brow category"],
  ["Szologhjan Inga a díjátadón", "Inga Szologhjan at the award ceremony"],
  ["Szologhjan Inga a WORLDS színpadán, Belgrádban", "Inga Szologhjan on the WORLDS stage in Belgrade"],
];
// The Hungarian texts may carry a running number ("… 3"), so we replace the known part and keep the rest.
const tr = (s) => {
  for (const [a, b] of alts) if (String(s).startsWith(a)) return b + String(s).slice(a.length);
  return s;
};
const out = {};
for (const [key, g] of Object.entries(hu)) {
  if (Array.isArray(g)) out[key] = g.map((x) => ({ ...x, alt: tr(x.alt) }));
  else out[key] = { ...g, ...(heads[key] || {}), items: (g.items || []).map((x) => ({ ...x, alt: tr(x.alt) })) };
}
module.exports = out;
