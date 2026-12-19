# Decision: RSS feed: summaries, autodiscovery only, links from file names

- **Status:** accepted
- **Date:** 2026-12-18
- **Decided by:** Ram
- **Workflow:** wf-20261218-9a6d4604

## Context
Shape of the /rss.xml feed and how readers find it; verified live.

## Decision
/rss.xml ("<name> — Writing") lists published posts through getPublishedPosts(), newest first: title, date, description and an absolute link, without the full text. Every page advertises it with a head alternate link; there's no visible RSS link. Item links and guids come from the post file name, with the trailing slash @astrojs/rss adds. Trailing-slash consistency is left to the SEO work's canonical URLs. Why: small, works for MD and MDX, and nothing extra to edit per post.

## Alternatives considered
- Full post HTML in items: needs extra rendering for MDX
- A visible RSS link: not in the mockups
- A fixed guid field per post: one more field to fill in
