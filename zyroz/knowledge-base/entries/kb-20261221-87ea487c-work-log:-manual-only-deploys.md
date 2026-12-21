---
id: kb-20261221-87ea487c
title: "Work log: Manual-only deploys"
tags: [work-log, feature]
created_at: 2026-12-21T05:02:56.231782+00:00
source_workflow: wf-20261221-dc00d00f
---

# Work log: Manual-only deploys

## What was done
Made the Deploy workflow manual-only (workflow_dispatch), as Ram asked ("fully manual", no PR checks). Also fixed what blocked the CMS deploy: Ram deleted every placeholder project and post through the CMS, Git dropped the empty content folders, and the admin test failed the main run after PR #4. .gitkeep files keep the folders. A test keeps the workflow manual-only. The docs and a decision say how to publish.

## Affected files
- .github/workflows/deploy.yml — workflow_dispatch only; pull_request guards removed
- tests/deploy.spec.ts — manual-only and checks-before-deploy test
- src/content/projects/.gitkeep, src/content/posts/.gitkeep — keep the empty content folders
- README.md — Deploying and CMS sections
- zyroz/docs/techstack.md — hosting, CMS, testing, layout, content
- zyroz/docs/decisions/2026-12-21-deploys-run-only-by-hand-placeholder-content-removed.md — decision
- CLAUDE.md, AGENTS.md, .clinerules, .cursor/rules/zyroz.mdc, zyroz/AGENTS.md — regenerated doc lists

## Changelog
- Red: deploy test 3x and admin folder test 3x (6 failed)
- deploy.yml manual-only; .gitkeep folders
- Docs and decision
- Committed 033806d, PR #5

## Tests
147/147 passing, 6 skipped by design (mobile-only); pnpm check 0 errors

## Follow-ups
- After merging PR #5: run Actions → Deploy → Run workflow on main and confirm https://thenameisramg.in/admin/ returns 200 (the CMS is not live yet)
- Then sign in to the CMS with the fine-grained token and save Site settings unchanged; confirm site.yaml keeps its site: key (still unverified)
- Confirm a visit in Cloudflare Web Analytics after that deploy
- Pull requests now run no checks: run pnpm check and pnpm test before merging
- Deploy workflow wf-20261218-d81d2b73 still stuck at its ship step
