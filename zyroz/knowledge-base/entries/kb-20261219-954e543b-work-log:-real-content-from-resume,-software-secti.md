---
id: kb-20261219-954e543b
title: "Work log: Real content from resume, Software section hidden"
tags: [work-log, feature]
created_at: 2026-12-19T07:06:36.369604+00:00
source_workflow: wf-20261219-208a7e18
---

# Work log: Real content from resume, Software section hidden

## What was done
Replaced the placeholder site settings, work history and links with Ram's real details from his resume (name kept as "Ram", role Engineering Manager, resume email, 7 work rows; phone, street and education kept off). Added a draft switch to projects, read through getPublishedProjects(), and drafted the 4 placeholder projects so the Software section, project pages, share images and sitemap entries are hidden until a project is published, later through the CMS. Tests now build with TEST_FIXTURES=1 against tests/fixtures/projects, with a drafted fixture proving drafts stay hidden. Ram verified it live and kept all defaults.

## Affected files
- src/data/site.yaml — real role, email, description, updated date
- src/data/work.yaml — 7 rows from the resume
- src/data/links.yaml — placeholder profiles removed (empty list)
- src/content.config.ts — projects draft field; fixtures loader base under TEST_FIXTURES
- src/lib/projects.ts — getPublishedProjects() (new)
- src/pages/index.astro, software/[slug].astro, og/[...slug].png.ts — use getPublishedProjects()
- src/content/projects/*.md — draft: true
- playwright.config.ts — TEST_FIXTURES=1 for the test build
- tests/fixtures/projects/ — 4 published test projects plus a drafted one (new)
- tests/home.spec.ts, tests/seo.spec.ts — real content, draft test, no X creator
- zyroz/docs/techstack.md — draft switch, test fixtures, content state
- zyroz/docs/decisions/2026-12-19-real-content-from-the-resume-projects-hidden-as-drafts-tests.md

## Changelog
- Real site settings and work history from the resume
- Placeholder GitHub and X links removed
- Projects draft switch and getPublishedProjects()
- Placeholder projects drafted: Software section hidden
- Tests run against test-only project fixtures

## Tests
pnpm test: 126 passed, 6 skipped (mobile-only, by design); pnpm check 0 errors; draft test proven against a broken filter

## Follow-ups
- Add real GitHub (and other) profiles to links.yaml; the empty-links build warning goes away then
- Replace the 4 placeholder posts with real writing (CMS)
- Publish real projects by turning draft off in the CMS; the CMS must expose the projects draft switch
- Resume the paused deploy workflow wf-20261218-d81d2b73 at its domain question
- The resume email is spelled 'gunasekeran' (published exactly as written, as Ram confirmed)
