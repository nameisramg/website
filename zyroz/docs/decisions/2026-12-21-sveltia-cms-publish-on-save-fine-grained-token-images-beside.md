# Decision: Sveltia CMS: publish on save, fine-grained token, images beside content

- **Status:** accepted
- **Date:** 2026-12-21
- **Decided by:** Ram
- **Workflow:** wf-20261221-20d3e687

## Context
The v1 CMS at /admin. Ram confirmed each point in the requirements interview. The config validates against Sveltia's schema and loads in dev.

## Decision
Sveltia CMS is a static public/admin page that loads the unpinned unpkg script, as Sveltia advises. Each save commits to main and deploys, with no pull request per edit. Sign-in uses a fine-grained token for nameisramg/website only, with Contents read/write. Uploaded images go to src/content/{projects,posts}/images and are referenced as ./images/..., so Astro optimizes them; a missing image fails the build. New projects and posts default to draft. `placeholder` is a hidden field that's preserved. Empty optional fields are omitted. Posts made in the CMS are Markdown only. tests/admin.spec.ts keeps the config's paths and field names in step with the schema.

## Alternatives considered
- Editorial workflow (a PR per edit): slower for a one-person site
- Classic GitHub token: reaches every repo
- public/images/uploads with z.string() images: no optimization, schema change
- Pinning the Sveltia version: discouraged by its docs, misses fixes
