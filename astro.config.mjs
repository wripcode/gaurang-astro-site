import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://gaurang.pro",
  output: "static",
  trailingSlash: "always", // one URL form everywhere: /about/
  build: { format: "directory" },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      // Two themes as CSS variables, so code follows the site theme (see prose.css).
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
    },
  },
});
