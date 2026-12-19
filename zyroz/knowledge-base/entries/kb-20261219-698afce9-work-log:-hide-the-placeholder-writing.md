---
id: kb-20261219-698afce9
title: "Work log: Hide the placeholder writing"
tags: [work-log, feature]
created_at: 2026-12-19T07:14:28.972047+00:00
source_workflow: wf-20261219-8b0eda69
---

# Work log: Hide the placeholder writing

## What was done
Hid the placeholder writing: the 4 posts are drafts kept as CMS examples, so the Writing section, post pages, share images, sitemap entries and RSS items are gone until a post is published; /rss.xml stays as a valid empty feed. Post tests moved to tests/fixtures/posts under TEST_FIXTURES with a drafted post proving drafts stay hidden. Found that test and real builds shared dist/ and the content cache (fixture content leaked into the real build and dev server, and a CI order could deploy the test site); test builds now use dist-test/ and node_modules/.astro-test. Ram verified it live.

## Affected files
- src/content/posts/*.md — draft: true
- src/content.config.ts — posts loader reads tests/fixtures/posts under TEST_FIXTURES
- astro.config.mjs — test builds use dist-test/ and node_modules/.astro-test
- .gitignore, .prettierignore — dist-test/
- tests/fixtures/posts/ — 4 published test posts plus a drafted one (new)
- tests/post.spec.ts — drafted posts are hidden test
- tests/seo.spec.ts — built-file check reads dist-test
- zyroz/docs/techstack.md — post fixtures, separate test output, content state
- zyroz/docs/decisions/2026-12-19-placeholder-posts-hidden-as-drafts-test-builds-use-their-own.md

## Changelog
- Placeholder posts drafted: Writing section hidden
- Post tests on test-only fixtures
- Test builds separated from the real build output and cache

## Tests
pnpm test: 129 passed, 6 skipped (mobile-only, by design); pnpm check 0 errors; draft test proven against a broken filter; real build checked after a test run

## Follow-ups
- Repo given: git@github.com:nameisramg/website.git — add the remote and push main and chore/bootstrap-site only on Ram's go-ahead
- Deploy (wf-20261218-d81d2b73, paused at the domain question): a repo named 'website' serves at nameisramg.github.io/website unless a custom domain is set or the repo is renamed nameisramg.github.io; CI may run pnpm test and pnpm build in either order now
- CMS must expose the draft switch on posts and projects
- Write real posts and publish real projects
- Shortcut at astro.config.mjs:19: placeholder domain, replace with the owner's custom domain before the first deploy.
