// INGART Beauty – Eleventy beállítás
// Forrás: src/  →  kész oldal: _site/  (ezt teszi ki a Netlify)
module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/css": "css", "src/js": "js", "src/images": "images", "src/fonts": "fonts", "src/admin": "admin" });

  // Az admin felületen feltöltött képek (tartalom/media) kicsinyítése a kész oldalba:
  // /media/<fájl> (legfeljebb 1600 px) és /media/t/<fájl> (640 px széles bélyegkép).
  eleventyConfig.addWatchTarget("./tartalom/");
  eleventyConfig.on("eleventy.after", async ({ dir }) => {
    const fs = require("fs");
    const path = require("path");
    const src = path.join(__dirname, "tartalom", "media");
    if (!fs.existsSync(src)) return;
    const out = path.join(dir.output, "media");
    fs.mkdirSync(path.join(out, "t"), { recursive: true });
    let sharp = null;
    try { sharp = require("sharp"); } catch (e) { console.warn("[media] a sharp csomag nem érhető el, a képek eredeti méretben kerülnek ki"); }
    for (const f of fs.readdirSync(src)) {
      const from = path.join(src, f);
      if (f.startsWith(".") || !fs.statSync(from).isFile()) continue;
      const big = path.join(out, f), small = path.join(out, "t", f);
      const fresh = (p) => fs.existsSync(p) && fs.statSync(p).mtimeMs >= fs.statSync(from).mtimeMs;
      if (fresh(big) && fresh(small)) continue;
      try {
        if (!sharp || !/\.(jpe?g|png|webp)$/i.test(f)) throw new Error("másolás");
        await sharp(from).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 84, mozjpeg: true, force: false }).png({ palette: true, quality: 90, force: false }).webp({ quality: 82, force: false }).toFile(big);
        await sharp(from).rotate().resize({ width: 640, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true, force: false }).png({ palette: true, quality: 85, force: false }).webp({ quality: 78, force: false }).toFile(small);
      } catch (e) {
        if (e.message !== "másolás") console.warn("[media] nem sikerült átméretezni:", f, e.message);
        fs.copyFileSync(from, big);
        fs.copyFileSync(from, small);
      }
    }
  });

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
