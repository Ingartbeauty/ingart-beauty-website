// Sminktetoválás-galéria: a kézzel rendezett works.json + az admin felületen feltöltött képek.
// Az „Elöl jelenjen meg” jelölésű feltöltések a lista elejére, a többi a végére kerül.
const base = require("./works.json");
const fel = require("../../lib/feltoltesek.js");
module.exports = () => {
  const up = fel().filter((x) => x.kat === "pmu");
  return [...up.filter((x) => x.elore), ...base, ...up.filter((x) => !x.elore)];
};
