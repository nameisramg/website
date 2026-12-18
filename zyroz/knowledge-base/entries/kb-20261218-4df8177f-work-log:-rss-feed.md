---
id: kb-20261218-4df8177f
title: "Work log: RSS feed"
tags: [work-log, feature]
created_at: 2026-12-18T16:41:38.518349+00:00
source_workflow: wf-20261218-9a6d4604
---

# Work log: RSS feed

## What was done
Added an RSS feed at /rss.xml with @astrojs/rss. It lists published posts as summaries (title, date, description, absolute link), newest first, with drafts excluded through getPublishedPosts(). Every page's head advertises the feed to feed readers; nothing visible changed. Ram verified it live and kept the trailing-slash and file-name-identity defaults.

## Affected files
- package.json, pnpm-lock.yaml — @astrojs/rss ^4.0.20
- src/pages/rss.xml.ts — feed endpoint (new)
- src/layouts/BaseLayout.astro — RSS alternate link
- tests/rss.spec.ts — 3 tests (new)
- zyroz/docs/decisions/2026-12-18-rss-feed-summaries-autodiscovery-only-links-from-file-names.md — verification decisions

## Changelog
- Added @astrojs/rss
- Added /rss.xml from published posts
- Added the autodiscovery link to every page

## Tests
pnpm test: 102 passed, 6 skipped (mobile-only, by design); pnpm check 0 errors; drafts and escaping verified by a temporary build

## Follow-ups
- SEO: canonical URLs and a site-wide trailingSlash setting, so feed links (with a trailing slash) and site links agree
- The feed uses the placeholder domain https://example.com until astro.config.mjs site is set
- pnpm format:check flags the app's untracked .claude/launch.json: add .claude/ to .prettierignore
- .claude/launch.json hard-codes Node 22.24.0's path; update it if that Node version is removed
- Next features: SEO and share images, Sveltia CMS, GitHub Pages deploy
- Push and PR still pending: no remote, gh not signed in
