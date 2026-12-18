---
id: kb-20261218-d9827b91
title: "Decision: codebase layout and local environment"
tags: [bootstrap, layout, local-services, decision]
created_at: 2026-12-18T15:14:36.403168+00:00
source_workflow: wf-20261218-c70b8198
---

# Decision: codebase layout and local environment

# Codebase layout and local environment

## Layout
**Decision:** one repo with one Astro project at the root.
- `src/content/{projects,posts}`
- `src/data/*.yaml`
- `src/pages`, with the routes `/software/<slug>` and `/writing/<slug>`
- `src/layouts`, `src/components`, `src/styles/global.css` (the tokens), `src/lib`
- `public/admin` (Sveltia)
- `.github/workflows/deploy.yml`
- `tests/` (Playwright)

**Why:** a single static site needs no monorepo. The folders follow Astro's conventions, so the CMS config can point straight at the collection folders.

## Tooling, tests and conventions
- **Tooling:** pnpm, Prettier with prettier-plugin-astro, and `astro check`. There are no pre-commit hooks; the user chose none.
- **Tests:** Playwright smoke tests run against the production build in light, dark and mobile modes.
- **Conventions:** Conventional Commits; `feature/`, `fix/` and `chore/` branches with PRs into main; kebab-case files; PascalCase components.

## Design tokens
**Decision:** the mockups pair `light-*` and `dark-*` classes on every element. The code uses semantic CSS variables instead (`bg-surface`, `text-on-surface`, ...), swapped by a `.dark` class. This halves the class lists and keeps the two palettes in one place.

## Local environment
**Decision:**
- No local services, Docker, `.env` or secrets.
- `nvm use` then `pnpm install`.
- The CMS can be used locally through Sveltia's "Work with Local Repository" mode (Chrome or Edge).
- Seed content is the mockups' sample data, marked as placeholder.

**Gotcha:** Astro 7's `dev` and `preview` commands use a lock file and refuse a second instance. Playwright's webServer therefore runs `astro preview --port 4322 --ignore-lock`. Stop stray servers with `astro preview stop` or `astro dev stop`.
