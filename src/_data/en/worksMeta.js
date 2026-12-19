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
// Portfolio sub-pages (/en/portfolio/<path>/): heading, Google title and description.
const katPages = {
  pmu: { path: "permanent-makeup", h1: "Permanent makeup before and after", em: "fresh and healed results",
    metaTitle: "Permanent makeup before & after photos Budapest | INGART",
    metaDesc: "Powder brows, lip blush, permanent eyeliner and lash line enhancement photos from Budapest. Filter by area and artist, or view healed results only.",
    lead: "Filter by area and by artist, or view the healed results separately. Click an image to see it full size." },
  eltavolitas: { path: "pmu-removal", h1: "PMU removal", em: "before and after",
    metaTitle: "PMU removal before & after photos Budapest | INGART",
    metaDesc: "Permanent makeup removal before and after photos from the INGART Beauty salon in Budapest: see how old, discoloured or unwanted permanent makeup fades.",
    lead: "Removal of old, discoloured or unwanted permanent makeup, before and after. Click an image to see it full size." },
  lifting: { path: "lash-lift", h1: "Lash lift photos", em: "real results",
    metaTitle: "Lash lift photos Budapest – real results | INGART",
    metaDesc: "Lash lift photos from the INGART Beauty salon in Budapest: lifted, curled natural lashes without extensions. See the results of our guests here.",
    lead: "Lifted, curled natural lashes without extensions. Click an image to see it full size." },
  styling: { path: "brow-styling", h1: "Brow styling photos", em: "lamination, tinting, shaping",
    metaTitle: "Brow styling photos Budapest – lamination | INGART",
    metaDesc: "Brow styling photos from the INGART Beauty salon in Budapest: brow lamination, tinting and shaping. New images are added to this page regularly.",
    lead: "Brow lamination, tinting and shaping. New images are added regularly." },
  arc: { path: "facial-treatments", h1: "Facial treatments", em: "before and after",
    metaTitle: "Facial treatments before & after Budapest | INGART",
    metaDesc: "Before and after photos of facial treatments at the INGART Beauty salon in Budapest: Green Peel herbal skin renewal results, filterable by therapist.",
    lead: "Results of Green Peel and Korean microneedling treatments. You can filter by therapist; click an image to see it full size." },
};
const artistUrls = { inga: "/en/portfolio/inga-szologhjan/", niki: "/en/portfolio/niki/", noemi: "/en/portfolio/noemi/" };

module.exports = {
  artists: hu.artists.map((a) => ({ ...a, url: artistUrls[a.key] || a.url })),
  artistLabels: { ...hu.artistLabels, ingart: "INGART studio" },
  cats: hu.cats.map((c) => ({ ...c, label: catLabels[c.key] || c.label, url: catUrls[c.key] || c.url })),
  catLabels: { ...hu.catLabels, ...catLabels },
  catTitles,
  kats: hu.kats.map((k) => (kats[k.key] ? { key: k.key, label: kats[k.key][0], url: kats[k.key][1], text: kats[k.key][2], ...katPages[k.key], page: `/en/portfolio/${katPages[k.key].path}/` } : k)),
  pmuCats: hu.pmuCats,
};
