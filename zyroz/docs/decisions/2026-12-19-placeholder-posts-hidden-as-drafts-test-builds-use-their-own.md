# Decision: Placeholder posts hidden as drafts; test builds use their own output and cache

- **Status:** accepted
- **Date:** 2026-12-19
- **Decided by:** Ram
- **Workflow:** wf-20261219-8b0eda69

## Context
Ram asked to remove the placeholder writing; while hiding it, test and real builds were found to share dist/ and the content cache. Verified live.

## Decision
The 4 placeholder posts are drafts kept as CMS examples, so the Writing section, post pages, share images, sitemap entries and RSS items are gone until a post is published; /rss.xml stays as a valid empty feed and is still advertised. Post tests read tests/fixtures/posts under TEST_FIXTURES (4 published copies plus a drafted hidden-post), like projects. Test builds write to dist-test/ with cacheDir node_modules/.astro-test, so fixture content can never reach dist/ (what gets deployed) or the real content cache.

## Alternatives considered
- Delete the placeholder posts: no examples left for the CMS
- Drop the RSS feed until there is writing: early subscribers would be lost
- Share dist/ and the cache between test and real builds: fixture content leaked into the real build and dev server
