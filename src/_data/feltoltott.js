// Az admin felületen feltöltött, nem sminktetoválás kategóriájú képek
// (tetováláseltávolítás, szempilla lifting, szemöldök styling, arckezelés).
const fel = require("../../lib/feltoltesek.js");
module.exports = () => fel().filter((x) => x.kat !== "pmu");
