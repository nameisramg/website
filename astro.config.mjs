// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // shortcut: placeholder domain, replace with the owner's custom domain before the first deploy.
  site: "https://example.com",

  vite: {
    plugins: [tailwindcss()],
  },

  // Code fences carry both themes; global.css switches to the dark set under .dark.
  markdown: {
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
  },

  integrations: [mdx(), sitemap()],
});
