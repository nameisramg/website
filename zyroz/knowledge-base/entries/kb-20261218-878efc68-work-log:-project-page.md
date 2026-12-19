---
id: kb-20261218-878efc68
title: "Work log: Project page"
tags: [work-log, feature]
created_at: 2026-12-18T15:58:31.824988+00:00
source_workflow: wf-20261218-5dbfe44e
---

# Work log: Project page

## What was done
Built the project page at /software/<slug>, following the Tracekit mockups on desktop and mobile, in light and dark. Every detail field in the projects schema is optional, and each block hides when it's empty, so projects with only home page data still get a clean page. Next wraps from the last project to the first. The usage code uses Shiki colors that follow the theme toggle. The install command copies with a check and "Copied". Ram verified it live and chose the default on all six judgment calls.

## Affected files
- src/content.config.ts — projects gain optional version, downloadsPeriod, stack, license, repo, install, preview+previewAlt (refine), usage, highlights
- src/content/projects/tracekit.md — mockup detail content (placeholder)
- src/content/projects/{snapdiff,pgwire,cronlint}.md — placeholder body line removed so their Overview hides
- src/components/Icon.astro — arrow_back, arrow_forward
- src/components/ProjectHeader.astro — back link and theme toggle
- src/components/MetaGrid.astro — Downloads/Stack/License dl, empty items hidden
- src/components/CopyCommand.astro — copy-install button with Copied state and status region
- src/components/CodeBlock.astro — Astro Code with github-light/dark
- src/pages/software/[slug].astro — the project page
- src/styles/global.css — Shiki token background and dark colors; .prose-overview styles
- tests/project.spec.ts — 12 acceptance tests
- zyroz/docs/decisions/2026-12-18-project-page-content-model-and-fallbacks.md — the verification decisions

## Changelog
- Projects schema extended with optional detail fields
- Tracekit seeded with the mockup's detail content
- Project page components and route added
- Shiki dual-theme code blocks and Overview prose styles
- Title block's bottom line shown only when there are buttons (verification decision)
- Copy button's accessible name includes the command (review fix)

## Tests
pnpm test: 71 passed, 4 skipped (mobile-only tests in the desktop projects, by design); pnpm check 0 errors; format:check clean

## Follow-ups
- Blog post page (/writing/<slug>) is next; Writing links on the home page still 404
- Snapdiff, Pgwire and Cronlint have no detail content: add it through the CMS once that exists
- No project has a preview image; the mockup's Google-hosted image can't be reused
- Push and PR still pending: no remote, gh not signed in (commands in the pull_request artifact)
- The placeholder domain https://example.com in astro.config.mjs must be replaced before deploy
