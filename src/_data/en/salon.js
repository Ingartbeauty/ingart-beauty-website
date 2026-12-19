// English descriptions for the salon photos in ../salon.json.
const alts = {
  "/images/salon-1.jpg": "INGART Beauty – reception area",
  "/images/salon-2.jpg": "INGART Beauty – reception and staircase",
  "/images/salon-5.jpg": "INGART Beauty – reception with the waiting area",
  "/images/salon-3.jpg": "INGART Beauty – treatment room",
  "/images/salon-4.jpg": "INGART Beauty – treatment beds",
  "/images/salon-6.jpg": "INGART Beauty – consultation table and treatment station",
  "/images/salon-7.jpg": "INGART Beauty – treatment room",
};
module.exports = require("../salon.json").map((s) => ({ ...s, alt: alts[s.img] || s.alt }));
