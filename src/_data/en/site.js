// English overrides for the texts in ../site.js (phone, address etc. come from there).
const site = require("../site.js");
module.exports = {
  description:
    "Premium permanent makeup, Korean high-tech facials, Green Peel and laser PMU removal in the heart of Budapest, District VI. English-speaking salon.",
  tagline: "Harmony. Elegance. Naturalness.",
  hoursText: "By appointment, every day 8:00–20:00",
  // Fresha in English (the Hungarian site links to the /hu/ version).
  booking: site.booking.replace("fresha.com/hu/a/", "fresha.com/a/"),
  ratingValue: "5.0",
  ratingSource: "Facebook and Fresha",
};
