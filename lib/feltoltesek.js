// Az admin felületen (/admin/) feltöltött galériaképek beolvasása.
// Bejegyzések: tartalom/kepek/*.json  ·  képfájlok: tartalom/media/ (a build kicsinyíti őket a /media/ alá).
const fs = require("fs");
const path = require("path");
const DIR = path.join(__dirname, "..", "tartalom", "kepek");
const PMU = ["szemoldok", "ajak", "szemhej", "szempillasurites"];

module.exports = function feltoltesek() {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      let d;
      try { d = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")); } catch (e) { return null; }
      if (!d || !d.kep || !d.kategoria || d.rejtett) return null;
      const full = String(d.kep);
      const img = full.startsWith("/media/") ? full.replace("/media/", "/media/t/") : full;
      const healed = !!d.gyogyult;
      return {
        img, full,
        title: d.cim || "",
        artist: d.szakember || "ingart",
        cats: [d.kategoria],
        kat: PMU.includes(d.kategoria) ? "pmu" : d.kategoria,
        tags: [d.cimkek || "", healed ? "gyógyult healed" : ""].join(" ").trim(),
        elore: !!d.elore,
        datum: String(d.datum || ""),
      };
    })
    .filter(Boolean)
    .sort((a, b) => (a.datum < b.datum ? 1 : a.datum > b.datum ? -1 : 0));
};
module.exports.PMU = PMU;
