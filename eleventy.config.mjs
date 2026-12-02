export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/css": "css", "src/CNAME": "CNAME", "src/robots.txt": "robots.txt" });
  const f = "node_modules/@fontsource";
  eleventyConfig.addPassthroughCopy({
    [`${f}/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2`]: "fonts/plex-mono-400.woff2",
    [`${f}/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2`]: "fonts/plex-mono-600.woff2",
    [`${f}/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2`]: "fonts/plex-sans-400.woff2",
    [`${f}/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2`]: "fonts/plex-sans-600.woff2",
  });

  // "[regional number]" in the copy library becomes the number for this edition.
  eleventyConfig.addFilter("regional", (s, n = "911") => String(s).replaceAll("[regional number]", n));
  eleventyConfig.addFilter("situation", (all, id) => all.find((s) => s.id === id));
  // Group consecutive steps by phase (B before, D during, A after), keeping their order.
  eleventyConfig.addFilter("byPhase", (steps) =>
    steps.reduce((groups, st) => {
      const g = groups.at(-1);
      if (g && g.p === st.p) g.steps.push(st);
      else groups.push({ p: st.p, steps: [st] });
      return groups;
    }, [])
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md"],
  };
}
