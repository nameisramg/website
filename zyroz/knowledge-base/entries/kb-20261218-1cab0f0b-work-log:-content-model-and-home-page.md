---
id: kb-20261218-1cab0f0b
title: "Work log: Content model and home page"
tags: [work-log, feature]
created_at: 2026-12-18T15:37:20.361821+00:00
source_workflow: wf-20261218-d35722c1
---

# Work log: Content model and home page

## What was done
Built the content model and the home page. Content now comes from editable files:
- Astro collections for site settings, work and links (YAML)
- projects and posts (Markdown)

All are seeded with the mockups' placeholder content.

The home page reproduces design-reference on desktop and mobile, in light and dark:
- header with the last-updated date and a persistent theme toggle
- Work, Software (thumbnail or letter tile), Writing (newest first) and Elsewhere, with a copy-email button

Steps:
- Work followed TDD: 11 acceptance tests were written first and confirmed red.
- The user verified the page live and accepted 6 judgment calls.
- Code review fixed an unguarded localStorage read in the pre-paint theme script.

## Affected files
- src/content.config.ts — collections site, work, links (file loader, YAML) and projects, posts (glob, Markdown) with zod schemas
- src/data/site.yaml, work.yaml, links.yaml — placeholder settings, work history and profile links
- src/content/projects/*.md (4), src/content/posts/*.md (4) — placeholder projects and posts, placeholder: true
- src/lib/format.ts — UTC year and date formatting
- src/lib/rows.ts — shared mobile/desktop row classes
- src/components/Icon.astro, ThemeToggle.astro, SiteHeader.astro, Section.astro, WorkRow.astro, SoftwareRow.astro, ProjectThumb.astro, WritingRow.astro, LinkRow.astro, EmailRow.astro — home page building blocks
- src/pages/index.astro — home page assembled from the collections
- src/layouts/BaseLayout.astro — pre-paint theme script now survives blocked storage
- tests/home.spec.ts — 11 acceptance tests for the home page

## Changelog
- Wrote 11 failing home page tests (red)
- Added content collections and placeholder seed data
- Added format helpers, icons, theme toggle and header
- Added section and row components and rebuilt index.astro
- Verified at 1280 and 390px in both themes; the user approved
- Review fixes: guarded localStorage in the theme script; rel="me" on profile links
- Committed 46a0c18 on chore/bootstrap-site

## Tests
37 passed, 2 skipped (mobile-only layout test skipped in the light and dark desktop projects by design); astro check 0 errors

## Follow-ups
- Push and open the PR once gh is logged in (commands in the pull_request artifact); the branch now carries both the bootstrap and the home page
- Software and Writing rows link to /software/<slug> and /writing/<slug>, which 404 until the project page and post page features
- Replace the placeholder content (site.yaml, work.yaml, links.yaml, projects, posts) with real details, or do it once the CMS is set up
- Next features: project page, blog post page, SEO and share images, RSS, Sveltia CMS, GitHub Pages deploy with the custom domain
- No automated test for blocked localStorage; covered by code review only
