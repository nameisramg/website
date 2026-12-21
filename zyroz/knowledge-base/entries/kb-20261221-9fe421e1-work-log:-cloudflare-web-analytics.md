---
id: kb-20261221-9fe421e1
title: "Work log: Cloudflare Web Analytics"
tags: [work-log, feature]
created_at: 2026-12-21T04:39:11.512792+00:00
source_workflow: wf-20261219-c09f92a3
---

# Work log: Cloudflare Web Analytics

## What was done
Added cookieless Cloudflare Web Analytics, chosen by Ram over GoatCounter, Umami and GA4. The public site token is in site.yaml. BaseLayout adds Cloudflare's module beacon only in a production build without TEST_FIXTURES, so the dev server and the Playwright build never count visits. Analytics moved from out of scope into v1 in idea.md and techstack.md, and a decision was recorded. TDD: the new test failed 3 times with the beacon unguarded, then passed.

## Affected files
- src/content.config.ts — optional analyticsToken on the site schema
- src/data/site.yaml — the Cloudflare site token
- src/layouts/BaseLayout.astro — guarded Cloudflare beacon at the end of <head>
- tests/seo.spec.ts — 'no analytics in the test build'
- README.md — Analytics line in the tech stack
- zyroz/docs/idea.md — analytics in v1, out of scope adjusted
- zyroz/docs/techstack.md — Analytics bullet; Not used now 'Cookie-based analytics'
- zyroz/docs/decisions/2026-12-21-cookieless-cloudflare-web-analytics-on-the-deployed-site-onl.md — decision
- CLAUDE.md, AGENTS.md, .clinerules, .cursor/rules/zyroz.mdc, zyroz/AGENTS.md — regenerated doc lists

## Changelog
- Red test: no Cloudflare beacon in the test build (failed 3x with an unguarded beacon)
- analyticsToken in the site schema and site.yaml
- Beacon in BaseLayout behind PROD && !TEST_FIXTURES
- Docs and decision updated
- Committed 4a2a303, pushed, PR #3 opened

## Tests
135/135 passing, 6 skipped by design (mobile-only); pnpm check 0 errors; real build has the beacon, dist-test and the dev server have none

## Follow-ups
- After merging PR #3: visit the live site without an ad blocker and confirm a visit in Cloudflare Web Analytics
- CMS (next work): expose analyticsToken in the site settings, plus the draft switches and SEO fields
- No automated positive test of the beacon in the real build (Playwright only serves the test build)
- Deploy workflow wf-20261218-d81d2b73 is stuck at its ship step: its record names chore/bootstrap-site, but the work shipped from chore/github-pages-deploy (PR #2, merged)
- Recheck that http://thenameisramg.in redirects to https now that Enforce HTTPS is on
