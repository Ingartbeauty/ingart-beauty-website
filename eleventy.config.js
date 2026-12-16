// INGART Beauty – Eleventy beállítás
// Forrás: src/  →  kész oldal: _site/  (ezt teszi ki a Netlify)
module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/css": "css", "src/js": "js", "src/images": "images", "src/fonts": "fonts" });

  // Dátum magyarul: 2026. december 1.
  eleventyConfig.addFilter("huDate", (d) =>
    new Intl.DateTimeFormat("hu-HU", { year: "numeric", month: "long", day: "numeric", timeZone: "Europe/Budapest" }).format(new Date(d))
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("where", (arr, key, val) => (arr || []).filter((x) => (Array.isArray(x[key]) ? x[key].includes(val) : x[key] === val)));
  eleventyConfig.addFilter("bySlugs", (arr, slugs) => (slugs || []).map((s) => (arr || []).find((x) => x.slug === s)).filter(Boolean));
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("stripTags", (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
  eleventyConfig.addFilter("readingTime", (s) => Math.max(1, Math.round(String(s || "").replace(/<[^>]+>/g, " ").split(/\s+/).length / 180)));

  // Blog: a "draft: true" cikk az éles oldalon nem jelenik meg,
  // de a Netlify előnézeti linkjén (deploy preview) és helyben igen.
  eleventyConfig.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && process.env.CONTEXT === "production") return false;
  });
  eleventyConfig.addCollection("posts", (c) =>
    c.getFilteredByGlob("src/blog/*.md").sort((a, b) => b.date - a.date)
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: false,
    templateFormats: ["njk", "md"],
  };
};
