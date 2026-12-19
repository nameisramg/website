// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// The Playwright build (TEST_FIXTURES) gets its own output folder and content cache, so
// test-only projects and posts never mix with the real site or its cache.
const testBuild = !!process.env.TEST_FIXTURES;

// https://astro.build/config
export default defineConfig({
  ...(testBuild && {
    outDir: "./dist-test",
    cacheDir: "./node_modules/.astro-test",
  }),

  // shortcut: placeholder domain, replace with the owner's custom domain before the first deploy.
  site: "https://example.com",

  // Pages are written as x.html, which GitHub Pages serves at /x with no redirect, so the
  // canonical URL (no trailing slash) matches every internal link.
  build: { format: "file" },
  trailingSlash: "never",

  vite: {
    plugins: [tailwindcss()],
  },

  // Code fences carry both themes; global.css switches to the dark set under .dark.
  markdown: {
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
  },

  integrations: [mdx(), sitemap()],
});
