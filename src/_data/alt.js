// Nyelvi párok: melyik magyar oldalnak melyik az angol megfelelője (és fordítva).
// Ebből készül a hreflang jelölés és a fejléc HU | EN váltója (base.njk).
const pairs = [
  ["/", "/en/"],
  ["/munkaink/", "/en/portfolio/"],
  ["/csapat/", "/en/about/"],
  ["/arlista/", "/en/prices/"],
  ["/gyik/", "/en/faq/"],
  ["/kapcsolat/", "/en/contact/"],
];
for (const s of require("./en/services.js")) pairs.push([`/${s.huSlug}/`, `/en/${s.slug}/`]);
for (const k of require("./en/worksMeta.js").kats) pairs.push([require("./worksMeta.json").kats.find((x) => x.key === k.key).page, k.page]);
for (const m of require("./en/team.js")) pairs.push([`/munkaink/${m.huSlug}/`, `/en/portfolio/${m.slug}/`]);

const map = {};
for (const [hu, en] of pairs) {
  map[hu] = { hu, en };
  map[en] = { hu, en };
}
module.exports = map;
