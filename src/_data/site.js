// Az egész oldalon használt alapadatok. Ha valami itt változik (telefon, cím,
// nyitvatartás, Fresha link), minden oldalon és a keresőknek szánt sémában is frissül.
module.exports = {
  // A Netlify építéskor megadja a saját címét (URL). Saját domain beállítása után automatikusan az lesz.
  url: (process.env.URL || "http://localhost:8765").replace(/\/$/, ""),
  // Építésenként változó jel: a CSS/JS címéhez fűzzük, hogy a böngészők mindig a friss fájlt töltsék be.
  buildId: Date.now().toString(36),
  name: "INGART – PMU & Aesthetics",
  shortName: "INGART Beauty",
  legalName: "Ingart Beauty Kft",
  slogan: "Where Beauty Meets Art",
  tagline: "Harmónia. Elegancia. Természetesség.",
  description:
    "Prémium sminktetoválás, koreai high-tech arckezelések, Green Peel és lézeres tetováláseltávolítás Budapest szívében, a VI. kerületben.",
  phone: "+36303593332",
  phoneDisplay: "+36 30 359 3332",
  email: "ingart.beauty@gmail.com",
  address: { street: "Rózsa utca 64.", zip: "1064", city: "Budapest", district: "VI. kerület", country: "HU" },
  geo: { lat: 47.508945, lng: 19.06703 },
  hours: { text: "Bejelentkezés alapján, minden nap 8:00–20:00", opens: "08:00", closes: "20:00" },
  booking: "https://www.fresha.com/hu/a/ingart-pmu-aesthetics-budapest-rozsa-utca-64-vfjm9iuh",
  instagram: "https://www.instagram.com/ingart_beauty/",
  instagramPmu: "https://www.instagram.com/ingart_pmu/",
  // Facebook-oldal teljes címe. Amíg üres, a Facebook-gomb nem jelenik meg.
  facebook: "https://www.facebook.com/ingartbeauty",
  mapsEmbed: "https://www.google.com/maps?q=R%C3%B3zsa+utca+64,+1064+Budapest&output=embed",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=INGART+Beauty+R%C3%B3zsa+utca+64+Budapest",
  rating: { value: "5,0", count: "380+", source: "Facebook és Fresha" },
  ogImage: "/images/inga-hero.jpg",
  // Mérőkódok. Amíg üresek, semmi nem töltődik be. Ha kitöltöd (pl. "G-XXXXXXXXXX"),
  // a kód CSAK akkor indul el, ha a látogató a sütiablakban hozzájárult (src/js/consent.js).
  ga4Id: "",
  metaPixelId: "",
  year: new Date().getFullYear(),
};
