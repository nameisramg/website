# Decision: Blog post page layout and drafts

- **Status:** accepted
- **Date:** 2026-12-18
- **Decided by:** Ram
- **Workflow:** wf-20261218-cbc9070e

## Context
There is no post mockup; the page was designed from the Editorial Index system and verified live.

## Decision
The header is the title, then the description, then the date ("12 November 2026", UTC), with no reading time. Post paragraphs are full ink, and inline code gets a grey chip; the project Overview keeps the mockup's muted later paragraphs and plain code. The footer has "All writing" plus Newer/Older with full titles, by date, with no wrap. `draft: true` leaves a post out of the build and the home page, through the shared getPublishedPosts(). Markdown code fences use Shiki github-light and github-dark. The newest placeholder post carries a sample body to show the styles. Why: consistent with the system and the project page, and posts stay readable at length.

## Alternatives considered
- Reading time in the meta line: dropped by Ram
- The date above the title as a kicker
- Newer/Older arrows without titles
