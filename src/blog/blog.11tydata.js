// A blog mappa minden cikkére érvényes beállítások.
module.exports = {
  layout: "post.njk",
  ogType: "article",
  permalink: (data) => `/blog/${data.page.fileSlug}/`,
};
