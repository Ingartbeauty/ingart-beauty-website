// The portfolio images with English titles. Source: ../worksAll.js (works.json + admin uploads).
// A title that is not in the list below stays Hungarian – add it here when a new title appears.
const titles = {
  "Ajaktetoválás": "Lip blush",
  "Púderes szemöldöktetoválás": "Powder brows",
  "Szemöldöktetoválás – előtte és utána": "Powder brows – before and after",
  "Gyógyult ajaktetoválás": "Healed lip blush",
  "Púderes szemöldök": "Powder brows",
  "Szempillasűrítés": "Lash line enhancement",
  "Gyógyult szemhéjtetoválás": "Healed permanent eyeliner",
  "Golden Eyeshadow szemhéjtetoválás": "Golden Eyeshadow permanent eyeliner",
  "Fluffy Brows púderes szemöldök": "Fluffy Brows powder brows",
  "Ajaktetoválás – előtte és utána": "Lip blush – before and after",
  "Shik Lips ajaktetoválás": "Shik Lips lip blush",
  "Szemhéjtetoválás tusvonallal": "Permanent eyeliner with a winged line",
  "Gyógyult szempillasűrítés": "Healed lash line enhancement",
  "Gyógyult púderes szemöldök": "Healed powder brows",
  "Baby Liner szemhéjtetoválás": "Baby Liner permanent eyeliner",
};
const tagWords = { "gyógyult": "healed", "természetes": "natural", "előtte": "before", "utána": "after", "friss": "fresh", "púderes": "powder", "korrekció": "touch-up" };

const src = require("../worksAll.js");
const list = typeof src === "function" ? src() : src;
module.exports = list.map((w) => {
  const hay = `${w.title} ${w.tags || ""}`.toLowerCase();
  const extra = Object.keys(tagWords).filter((k) => hay.includes(k)).map((k) => tagWords[k]);
  return {
    ...w,
    title: titles[w.title] || w.title,
    tags: [w.tags || "", w.title, ...extra].join(" ").trim(),
    healed: hay.includes("gyógyult") || hay.includes("healed"),
  };
});
