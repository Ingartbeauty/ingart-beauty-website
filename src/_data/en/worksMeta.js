// English labels for the portfolio (keys are the same as in ../worksMeta.json).
const hu = require("../worksMeta.json");
const catLabels = {
  szemoldok: "Brows",
  ajak: "Lips",
  szemhej: "Eyelids",
  szempillasurites: "Lash line enhancement",
  eltavolitas: "PMU removal",
  lifting: "Lash lift",
  styling: "Brow styling",
  arc: "Facial treatment",
};
// Longer names for headings above the image strips on the treatment pages.
const catTitles = {
  szemoldok: "Powder brows",
  ajak: "Lip blush",
  szemhej: "Permanent eyeliner",
  szempillasurites: "Lash line enhancement",
};
const catUrls = {
  szemoldok: "/en/powder-brows-budapest/",
  ajak: "/en/lip-blush-budapest/",
  szemhej: "/en/permanent-eyeliner-budapest/",
  szempillasurites: "/en/lash-line-enhancement-budapest/",
  eltavolitas: "/en/permanent-makeup-removal-budapest/",
  lifting: "/en/lash-lift-budapest/",
};
const kats = {
  pmu: ["Permanent makeup", "/en/permanent-makeup-budapest/", "Brows, lips, eyeliner and lash line enhancement"],
  eltavolitas: ["PMU removal", "/en/permanent-makeup-removal-budapest/", "Laser and enzyme removal, before and after"],
  lifting: ["Lash lift", "/en/lash-lift-budapest/", "Lifted, curled natural lashes"],
  styling: ["Brow styling", "/en/brow-lamination-budapest/", "Brow lamination, tinting and shaping"],
  arc: ["Facial treatments", "/en/facial-treatments-budapest/", "Korean microneedling facials and Green Peel"],
};
const artistUrls = { inga: "/en/portfolio/inga-szologhjan/", niki: "/en/portfolio/niki/", noemi: "/en/portfolio/noemi/" };

module.exports = {
  artists: hu.artists.map((a) => ({ ...a, url: artistUrls[a.key] || a.url })),
  artistLabels: { ...hu.artistLabels, ingart: "INGART studio" },
  cats: hu.cats.map((c) => ({ ...c, label: catLabels[c.key] || c.label, url: catUrls[c.key] || c.url })),
  catLabels: { ...hu.catLabels, ...catLabels },
  catTitles,
  kats: hu.kats.map((k) => (kats[k.key] ? { key: k.key, label: kats[k.key][0], url: kats[k.key][1], text: kats[k.key][2] } : k)),
  pmuCats: hu.pmuCats,
};
