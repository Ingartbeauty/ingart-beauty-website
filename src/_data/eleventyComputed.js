// Strukturált adatok (schema.org JSON-LD) minden oldalra.
// Az alapadatok a site.js-ből jönnek; itt nem kell semmit kézzel átírni.
const strip = (s) => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

module.exports = {
  schemaJson: (data) => {
    const site = data.site;
    if (!site || !data.page || !data.page.url) return "{}";
    const url = site.url + data.page.url;
    const salonId = site.url + "/#szalon";
    // Angol oldalak (/en/): a leírás, a főoldal és a foglalási link angol.
    const isEn = data.lang === "en";
    const enSite = (data.en && data.en.site) || {};
    const home = isEn ? "/en/" : "/";
    const booking = (isEn && enSite.booking) || site.booking;

    const salon = {
      "@type": "BeautySalon",
      "@id": salonId,
      name: site.name,
      legalName: site.legalName,
      description: (isEn && enSite.description) || site.description,
      url: site.url + home,
      telephone: site.phone,
      email: site.email,
      image: ["/images/salon-1.jpg", "/images/salon-2.jpg", "/images/inga-hero.jpg"].map((i) => site.url + i),
      priceRange: "$$$",
      currenciesAccepted: "HUF",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        postalCode: site.address.zip,
        addressLocality: site.address.city,
        addressRegion: "Budapest",
        addressCountry: "HU",
      },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      areaServed: { "@type": "City", name: "Budapest" },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: site.hours.opens,
          closes: site.hours.closes,
        },
      ],
      founder: isEn
        ? { "@type": "Person", name: "Inga Szologhjan", url: site.url + "/en/portfolio/inga-szologhjan/" }
        : { "@type": "Person", name: "Szologhjan Inga", url: site.url + "/munkaink/szologhjan-inga/" },
      sameAs: [site.instagram, site.instagramPmu, site.facebook, site.booking].filter(Boolean),
      potentialAction: {
        "@type": "ReserveAction",
        target: { "@type": "EntryPoint", urlTemplate: booking, inLanguage: isEn ? "en" : "hu" },
        result: { "@type": "Reservation", name: isEn ? "Appointment booking" : "Időpontfoglalás" },
      },
    };

    const graph = [
      salon,
      {
        "@type": "WebSite",
        "@id": site.url + (isEn ? "/en/#website" : "/#weboldal"),
        url: site.url + home,
        name: site.shortName,
        inLanguage: isEn ? "en" : "hu-HU",
        publisher: { "@id": salonId },
      },
    ];

    // Morzsamenü
    const crumbs =
      (data.layout === "post.njk" && [
        { label: "Blog", url: "/blog/" },
        { label: data.title, url: data.page.url },
      ]) ||
      data.crumbs ||
      (data.service && data.service.crumbs) ||
      (data.member && data.member.crumbs) ||
      (data.kat && data.kat.page && [
        { label: isEn ? "Portfolio" : "Munkáink", url: isEn ? "/en/portfolio/" : "/munkaink/" },
        { label: data.kat.label, url: data.kat.page },
      ]);
    if (Array.isArray(crumbs) && crumbs.length) {
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: [{ label: isEn ? "Home" : "Főoldal", url: home }, ...crumbs].map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          item: site.url + c.url,
        })),
      });
    }

    // Szolgáltatás
    const s = data.service;
    if (s && s.slug) {
      const svc = {
        "@type": "Service",
        "@id": url + "#szolgaltatas",
        name: s.schemaName || strip(s.h1),
        serviceType: s.serviceType || s.navLabel,
        description: s.metaDesc,
        url,
        image: site.url + s.heroImage,
        provider: { "@id": salonId },
        areaServed: { "@type": "City", name: "Budapest" },
      };
      if (s.priceFromHuf) {
        svc.offers = {
          "@type": "Offer",
          priceCurrency: "HUF",
          price: s.priceFromHuf,
          url: booking,
          availability: "https://schema.org/InStock",
        };
      }
      graph.push(svc);
    }

    // GYIK
    const faq = data.faqList || (s && s.faq) || (data.member && data.member.faq);
    if (Array.isArray(faq) && faq.length) {
      graph.push({
        "@type": "FAQPage",
        "@id": url + "#gyik",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: strip(f.a) },
        })),
      });
    }

    // Csapattag
    const m = data.member;
    if (m && m.slug) {
      graph.push({
        "@type": "Person",
        "@id": url + "#szemely",
        name: m.fullName,
        jobTitle: m.role,
        description: m.metaDesc,
        image: site.url + m.photo,
        url,
        worksFor: { "@id": salonId },
        knowsAbout: m.specialties,
        ...(m.awards ? { award: m.awards } : {}),
        ...(m.sameAs ? { sameAs: m.sameAs } : {}),
      });
    }

    // Blogcikk
    if (data.layout === "post.njk") {
      graph.push({
        "@type": "BlogPosting",
        "@id": url + "#cikk",
        headline: data.title,
        description: data.description,
        image: site.url + (data.image || site.ogImage),
        datePublished: new Date(data.page.date).toISOString(),
        dateModified: new Date(data.updated || data.page.date).toISOString(),
        inLanguage: "hu-HU",
        mainEntityOfPage: url,
        author: { "@type": "Organization", name: site.shortName, url: site.url + "/" },
        publisher: { "@id": salonId },
        keywords: (data.keywords || []).join(", "),
      });
    }

    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  },
};
