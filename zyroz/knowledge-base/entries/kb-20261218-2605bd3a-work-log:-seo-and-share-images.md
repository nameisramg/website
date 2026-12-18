---
id: kb-20261218-2605bd3a
title: "Work log: SEO and share images"
tags: [work-log, feature]
created_at: 2026-12-18T16:53:06.111527+00:00
source_workflow: wf-20261218-633f6432
---

# Work log: SEO and share images

## What was done
Added SEO and share images. Pages are now built as x.html, so canonical URLs, internal links, the sitemap and the RSS feed are all slash-less and served without a redirect on GitHub Pages. Every page has canonical, Open Graph and Twitter large-image tags and JSON-LD (Person, SoftwareSourceCode, BlogPosting). Projects and posts take optional SEO overrides, and site.yaml has a description. robots.txt blocks /admin and points to the sitemap. Each page gets a 1200×630 share image generated at build time with Satori and resvg in the light palette. Ram verified it live and kept all defaults.

## Affected files
- astro.config.mjs — build.format file, trailingSlash never
- package.json, pnpm-lock.yaml — satori, @resvg/resvg-js
- src/content.config.ts — site.description; seo overrides on projects and posts
- src/data/site.yaml — placeholder description
- src/lib/seo.ts — canonical, og path, JSON-LD helpers (new)
- src/lib/og.ts — share image renderer (new)
- src/layouts/BaseLayout.astro — canonical, OG, Twitter, JSON-LD
- src/pages/index.astro, software/[slug].astro, writing/[slug].astro — pass SEO data
- src/pages/og/[...slug].png.ts — share image route (new)
- src/pages/robots.txt.ts — robots (new)
- src/pages/rss.xml.ts — slash-less item links
- tests/seo.spec.ts — 7 tests (new)
- zyroz/docs/decisions/2026-12-18-seo-slash-less-canonical-urls-and-generated-share-images.md

## Changelog
- Pages are built as .html files with slash-less canonical URLs
- Head SEO tags and JSON-LD per page type
- Optional SEO overrides and a site description
- robots.txt
- Generated share images for every page

## Tests
pnpm test: 123 passed, 6 skipped (mobile-only, by design); pnpm check 0 errors; overrides and escaping verified with temporary edits

## Follow-ups
- After deploy on the real domain: validate link previews (LinkedIn Post Inspector, X)
- Replace the placeholder site description and the X handle (@ram_builds) with real values
- The placeholder domain https://example.com in astro.config.mjs must be replaced before deploy (canonical URLs, og:image, sitemap and RSS all use it)
- pnpm format:check flags the app's untracked .claude/launch.json: add .claude/ to .prettierignore
- Next features: Sveltia CMS (expose the seo fields and the site description), GitHub Pages deploy
- Push and PR still pending: no remote, gh not signed in
- Shortcut at astro.config.mjs:10: placeholder domain, replace with the owner's custom domain before the first deploy.
- Shortcut at src/layouts/BaseLayout.astro:25: Astro.site is the placeholder domain until astro.config.mjs has the real one.
