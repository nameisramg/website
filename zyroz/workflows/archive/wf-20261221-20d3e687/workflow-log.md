# wf-20261221-20d3e687 — Sveltia CMS at /admin

## What was done
Added Sveltia CMS at /admin: a static page and a config.yml for the GitHub backend on nameisramg/website main. It edits site settings (including the analytics token), work history, links, projects and posts. Ram confirmed: publish on save, a fine-grained token, images beside the content (proven with a build probe: optimized to webp, and a missing image fails the build), and Markdown-only posts. New entries default to draft, and the placeholder flag is hidden and kept. The config validates against Sveltia's JSON schema and loads in dev. Tests guard the page, the config paths and the field names.

## Affected files
- public/admin/index.html — CMS page (noindex, Sveltia script)
- public/admin/config.yml — backend, singletons, collections, media
- tests/admin.spec.ts — page, config paths, field names vs schema
- README.md — Editing content (CMS) section, structure line
- zyroz/docs/techstack.md — CMS details, image location, admin test
- zyroz/docs/decisions/2026-12-21-sveltia-cms-publish-on-save-fine-grained-token-images-beside.md — decision
- CLAUDE.md, AGENTS.md, .clinerules, .cursor/rules/zyroz.mdc, zyroz/AGENTS.md — regenerated doc lists

## Changelog
- Probed the image path with a real build (./images/x.png optimized; missing image fails)
- Red: 3 admin tests failed x3 projects
- Added public/admin/index.html and config.yml
- Validated config against Sveltia's schema; loaded in dev
- Docs, decision, commit 011e761, PR #4

## Tests
144/144 passing, 6 skipped by design (mobile-only); pnpm check 0 errors; config valid against Sveltia's JSON schema

## Follow-ups
- After merging PR #4: create the fine-grained token, sign in at https://thenameisramg.in/admin/, save Site settings unchanged and confirm site.yaml keeps its site: key and work.yaml its list shape (not yet verified)
- Replace placeholder projects and posts with real ones via the CMS; add real links (GitHub, X)
- After merging #3: confirm a visit shows in Cloudflare Web Analytics
- Deploy workflow wf-20261218-d81d2b73 still stuck at its ship step (record names chore/bootstrap-site)
- Add .claude/ to .prettierignore
