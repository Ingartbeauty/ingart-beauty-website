// Az egész oldalon használt alapadatok. Ha valami itt változik (telefon, cím,
// nyitvatartás, Fresha link), minden oldalon és a keresőknek szánt sémában is frissül.
module.exports = {
  // A Netlify építéskor megadja a saját címét (URL). Saját domain beállítása után automatikusan az lesz.
  url: (process.env.URL || "http://localhost:8765").replace(/\/$/, ""),
  name: "INGART Beauty – PMU & Aesthetics",
  shortName: "INGART Beauty",
  legalName: "Ingart Beauty Kft",
  slogan: "Where Art Meets Beauty",
  tagline: "Harmony. Elegance. Naturalness.",
  description:
    "Prémium sminktetoválás, koreai high-tech arckezelések, Green Peel és lézeres tetoválás-eltávolítás Budapest szívében, a VI. kerületben.",
  phone: "+36303593332",
  phoneDisplay: "+36 30 359 3332",
  email: "ingart.beauty@gmail.com",
  address: { street: "Rózsa utca 64.", zip: "1064", city: "Budapest", district: "VI. kerület", country: "HU" },
  geo: { lat: 47.508945, lng: 19.06703 },
  hours: { text: "Bejelentkezés alapján, hétköznap 9:00–19:00", opens: "09:00", closes: "19:00" },
  booking: "https://www.fresha.com/hu/a/ingart-pmu-aesthetics-budapest-rozsa-utca-64-vfjm9iuh",
  instagram: "https://www.instagram.com/ingart_beauty/",
  instagramPmu: "https://www.instagram.com/ingart_pmu/",
  // Facebook-oldal teljes címe. Amíg üres, a Facebook-gomb nem jelenik meg.
  facebook: "https://www.facebook.com/ingartbeauty",
  mapsEmbed: "https://www.google.com/maps?q=R%C3%B3zsa+utca+64,+1064+Budapest&output=embed",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=INGART+Beauty+R%C3%B3zsa+utca+64+Budapest",
  rating: { value: "5,0", count: 78, source: "Fresha" },
  ogImage: "/images/inga-hero.jpg",
  year: new Date().getFullYear(),
};
