// English version of ../team.js – keep both in sync when facts change.
// Each member gets a page at /en/portfolio/<slug>/. "works" matches the artist key in works.json.
const hu = require("../team.js");
const gal = require("./galleries.js");
const byHu = (slug) => hu.find((m) => m.slug === slug);

const team = [
  {
    ...byHu("szologhjan-inga"),
    slug: "inga-szologhjan",
    huSlug: "szologhjan-inga",
    name: "Inga",
    fullName: "Inga Szologhjan",
    role: "Founder, master PMU artist and educator",
    tagline: "International Permanent Makeup Master · Judge · Speaker · Educator",
    photoAlt: "Portrait of Inga Szologhjan, master permanent makeup artist",
    introPhotoAlt: "Inga Szologhjan giving a talk",
    metaTitle: "Inga Szologhjan – master PMU artist in Budapest | INGART",
    metaDesc:
      "Inga Szologhjan is an international permanent makeup master, judge, speaker and educator, and the founder of INGART Budapest. Meet her and see her work.",
    short:
      "Founder of INGART, international master permanent makeup artist, educator and speaker. Hungarian champion, award winner and judge at international championships.",
    badges: ["Hungarian champion", "EtalonMix ambassador", "International educator and speaker", "100+ students"],
    bio: `
<p>Welcome, I am Inga Szologhjan, international master permanent makeup artist, educator and speaker, and the founder of INGART Beauty in Budapest.</p>
<p>I am of Armenian descent and have lived in Hungary since I was three. Although I graduated as an economist, I always knew that art and aesthetics would be my path. I laid my professional foundations in Asia, and in 2021 I started my permanent makeup career in Hungary.</p>
<p>Since then my journey has been shaped by constant development, international experience and building my own professional style. Along the way I have developed my own techniques, where precision, refined aesthetics and a natural look meet.</p>
<p>In a short time I achieved outstanding results at Hungarian and international championships: Hungarian champion titles and international podium finishes. Today I also take part in the industry's leading events as an international judge, speaker and educator.</p>
<p>In recent years teaching and sharing knowledge have become an ever more important part of my work. With INGART Beauty I created an exclusive beauty concept where professional excellence, modern aesthetics and respect for individual beauty come together.</p>`,
    awardsTitle: "Achievements and recognition",
    awardGroups: [
      {
        title: "Awards and championship results",
        items: [
          "Hungarian champion – EtalonMix Hungary 2024 and 2025",
          "Grand Prix winner and three international podium finishes – WULOP Dubai 2024",
          "4th place – WULOP Permanent Makeup World Championship",
          "Champion title – Prive Forum, Romania",
        ],
      },
      {
        title: "Speaking and teaching invitations",
        items: [
          "International Speaker – Browista Hungary Worldwide 2025",
          "International Speaker – Worlds Serbia 2024",
          "International Speaker – World Beauty Top Slovakia 2024",
          "Prime Speaker – Hello PMU Hungary",
          "Prime Speaker – EtalonMix Sofia, Bulgaria",
          "Master Speaker – EtalonMix Greece",
        ],
      },
      {
        title: "International judging",
        items: [
          "Judge – WULOP Grand Final 2025",
          "Judge – WULOP Dubai 2025",
          "Judge – WORLDS Grand Final 2026",
          "Judge – World Beauty Top International Championship",
          "Judge – Worlds Serbia International Championship",
          "Judge – EtalonMix Championship 2026: Costa Rica, Serbia, Spain, United Kingdom, Albania, Benelux",
          "Judge – Face Festival Armenia",
        ],
      },
      {
        title: "Leadership and event organisation",
        items: [
          "EtalonMix ambassador",
          "Founder – INGART Beauty",
          "Founder and educator – INGART Academy",
          "Organiser – WORLDS Hungary 2026",
        ],
      },
    ],
    awards: [
      "Hungarian champion – EtalonMix Hungary 2024 and 2025",
      "Grand Prix – WULOP Dubai 2024",
      "4th place – WULOP Permanent Makeup World Championship",
    ],
    specialties: ["Powder brows", "Lip blush", "Permanent eyeliner", "Lash line enhancement", "Permanent makeup training"],
    services: ["powder-brows-budapest", "lip-blush-budapest", "permanent-eyeliner-budapest", "lash-line-enhancement-budapest", "pmu-training-budapest"],
    gallery: gal.inga,
  },
  {
    ...byHu("niki"),
    slug: "niki",
    huSlug: "niki",
    role: "PMU artist, beautician",
    tagline: "PMU artist · Trained by Inga",
    photoAlt: "Niki, permanent makeup artist at INGART Beauty",
    metaTitle: "Niki – PMU artist and beautician in Budapest | INGART",
    metaDesc:
      "Niki is a PMU artist at INGART Beauty Budapest, trained by Inga. Powder brows, lash line enhancement, lip blush, microneedling and peeling facials.",
    short:
      "PMU artist at INGART, trained by Inga. Her favourite areas are powder brows and lash line enhancement, and she also offers lip blush and facial treatments.",
    badges: ["Powder brows – 1st place", "Permanent makeup and facials"],
    bio: `
<p>Niki is a permanent makeup artist in the INGART Beauty team and a student of Inga, with several years of experience in the beauty industry. Her work is defined by precision, natural harmony and a commitment to keeping the skin healthy.</p>
<p>Her favourite areas include powder brows and lash line enhancement. She always aims for a soft, natural result that suits the character and features of the face, bringing out the guest's own beauty without changing who they are.</p>
<p>She proved her skills at the Hungarian Queen's Night championship, where she won first place in the powder brows category.</p>
<p>She also offers personalised lip blush, as well as microneedling and peeling facial treatments.</p>
<p>She believes the most beautiful result is when beauty stays natural, yet becomes noticeably more radiant.</p>`,
    specialties: ["Powder brows", "Lash line enhancement", "Lip blush", "Korean microneedling facial", "Green Peel", "Permanent makeup removal"],
    services: [
      "powder-brows-budapest",
      "lash-line-enhancement-budapest",
      "lip-blush-budapest",
      "korean-microneedling-facial-budapest",
      "green-peel-budapest",
      "permanent-makeup-removal-budapest",
    ],
    quote: {
      text: "Niki is an incredibly kind girl, and the treatment went by in a great atmosphere. She answered my questions professionally and explained everything.",
      by: "Henriett P. · Fresha review (translated from Hungarian)",
    },
  },
  {
    ...byHu("noemi"),
    slug: "noemi",
    huSlug: "noemi",
    role: "Beautician, PMU artist",
    tagline: "Beautician · PMU artist · Brow and lash stylist",
    photoAlt: "Noémi, beautician and permanent makeup artist at INGART Beauty",
    metaTitle: "Noémi – lip blush artist, beautician, Budapest | INGART",
    metaDesc:
      "Noémi is a beautician, permanent makeup artist and brow and lash stylist at INGART Beauty Budapest. Lip blush, brow lamination, lash lift and facials.",
    short:
      "Beautician, PMU artist and brow and lash stylist at INGART. Lip blush is especially close to her heart, and she also offers brow lamination, lash lifts and facials.",
    badges: ["Lip blush", "Brows and lashes", "Facial treatments"],
    bio: `
<p>Noémi is a beautician, permanent makeup artist and brow and lash stylist in the INGART Beauty team.</p>
<p>Her work is defined by naturalness, precision and a harmonious overall look. Lip blush is especially close to her heart: she gently emphasises the natural line of the lips, giving them a visually fuller, more shapely look while keeping their natural beauty.</p>
<p>She also offers beautiful brow styling that suits the character of the face, brow lamination and Korean lash lifts.</p>
<p>As a beautician she provides personalised facial treatments too, always with the individual needs of the skin and a visible, harmonious result in mind.</p>
<p>She believes real beauty lies not in excess, but in small details, balance and natural elegance.</p>`,
    specialties: ["Lip blush", "Brow styling and brow lamination", "Korean lash lift", "Facial treatments"],
    services: ["lip-blush-budapest", "lash-lift-budapest", "brow-lamination-budapest", "korean-microneedling-facial-budapest", "green-peel-budapest"],
  },
];

for (const m of team) {
  m.url = `/en/portfolio/${m.slug}/`;
  m.crumbs = [
    { label: "Portfolio", url: "/en/portfolio/" },
    { label: m.fullName, url: m.url },
  ];
}

module.exports = team;
