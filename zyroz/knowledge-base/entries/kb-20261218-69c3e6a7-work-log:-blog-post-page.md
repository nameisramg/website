---
id: kb-20261218-69c3e6a7
title: "Work log: Blog post page"
tags: [work-log, feature]
created_at: 2026-12-18T16:22:40.153734+00:00
source_workflow: wf-20261218-cbc9070e
---

# Work log: Blog post page

## What was done
Built the blog post page at /writing/<slug>. There's no mockup, so it was designed from the Editorial Index system to match the project page. It has the back header, title, lede and UTC date, the Markdown/MDX body with full prose styles, and a footer with All writing and Newer/Older (no wrap). Code fences site-wide follow the light/dark toggle. A draft field hides posts from the routes and home through a shared getPublishedPosts(). Ram verified it live; reading time was dropped at his request.

## Affected files
- astro.config.mjs — markdown.shikiConfig github-light/dark
- src/content.config.ts — posts.draft
- src/lib/posts.ts — getPublishedPosts (new)
- src/lib/format.ts — formatLongDate
- src/pages/index.astro — Writing uses getPublishedPosts
- src/pages/writing/[slug].astro — post page (new)
- src/styles/global.css — shared prose rules plus .prose-post
- src/content/posts/idempotent-queues.md — sample body (placeholder)
- tests/post.spec.ts — 8 tests (new)
- zyroz/docs/decisions/2026-12-18-blog-post-page-layout-and-drafts.md — verification decisions

## Changelog
- posts gain a draft field; shared getPublishedPosts() used by home and the post route
- Markdown code fences get dual Shiki themes
- Post page with header, prose body and Newer/Older footer
- Overview prose rules generalised to cover posts
- Sample post body for style checking

## Tests
pnpm test: 93 passed, 6 skipped (mobile-only tests in the desktop projects, by design); pnpm check 0 errors; this work's files pass Prettier. pnpm format:check fails only on the untracked .claude/launch.json from the app, which is not part of this work. Drafts were verified with a temporary build.

## Follow-ups
- RSS must use getPublishedPosts() so drafts don't leak into the feed
- pnpm format:check flags the app's untracked .claude/launch.json: add .claude/ to .prettierignore (and decide whether to gitignore it)
- Next features: SEO and share images, RSS, Sveltia CMS, GitHub Pages deploy
- Push and PR still pending: no remote, gh not signed in
- The placeholder domain https://example.com in astro.config.mjs must be replaced before deploy
- Replace the sample and placeholder posts with real writing
- Shortcut at astro.config.mjs:10: placeholder domain, replace with the owner's custom domain before the first deploy.
