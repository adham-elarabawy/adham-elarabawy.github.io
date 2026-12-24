module.exports = function (eleventyConfig) {
  const writingPreview = process.env.WRITING_PREVIEW === "1";
  eleventyConfig.addGlobalData("writingPreview", writingPreview);
  eleventyConfig.setServerPassthroughCopyBehavior("copy");
  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);
  eleventyConfig.addFilter("readingTime", (html) => {
    const text = String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const words = text ? text.split(" ").length : 0;
    const mins = Math.max(1, Math.round(words / 220));
    return `${mins} min read`;
  });

  eleventyConfig.addPassthroughCopy({ public: "/" });
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });


  eleventyConfig.addCollection("projects", function (collectionApi) {
    return collectionApi.getFilteredByGlob("./src/projects/*.md").filter(item => !/\/index\.(md|liquid|njk)$/.test(item.inputPath));
  });

  const getWriting = (collectionApi) => collectionApi
    .getFilteredByGlob("./src/blog/*.md")
    .filter(item => item.data.writing === true && (item.data.published !== false || writingPreview))
    .sort((a, b) => b.date - a.date);

  eleventyConfig.addCollection("writing", getWriting);
  eleventyConfig.addCollection("selectedWriting", (collectionApi) => getWriting(collectionApi)
    .filter(item => item.data.featured === true)
    .sort((a, b) => (a.data.featuredOrder ?? Infinity) - (b.data.featuredOrder ?? Infinity))
    .slice(0, 5));


  return {
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site",
    },
  };
};
