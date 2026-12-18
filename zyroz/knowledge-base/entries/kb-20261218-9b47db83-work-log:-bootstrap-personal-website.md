---
id: kb-20261218-9b47db83
title: "Work log: Bootstrap personal website"
tags: [work-log, bootstrap]
created_at: 2026-12-18T15:19:04.197527+00:00
source_workflow: wf-20261218-c70b8198
---

# Work log: Bootstrap personal website

## What was done
Bootstrapped Ram's personal website from an empty folder plus design-reference/.

The interview settled four things:
- **Scope:** a portfolio with a home page, project pages and post pages, a light/dark theme, Sveltia CMS, SEO with share images, RSS and GitHub Pages on a custom domain. The site does not mention Zyroz.
- **Stack:** Astro 7, Tailwind 4, TypeScript 6, pnpm and Node 22 via nvm.
- **Layout:** one Astro project at the repo root.
- **Local services:** none.

The base was scaffolded with create-astro and astro add. It has:
- semantic light/dark design tokens
- self-hosted fonts
- a theme script that runs before paint
- Prettier, astro check and Playwright smoke tests

The base was verified, documented (idea.md, techstack.md, README, 3 KB entries, profile, agent files) and committed locally. No PR was opened: there is no remote and no gh login.

## Affected files
- zyroz/ — Zyroz profile, rules, skills, docs (idea.md, techstack.md), knowledge base entries and workflow records
- CLAUDE.md, AGENTS.md, .clinerules, .cursor/rules/zyroz.mdc — Zyroz agent pointers with project summary
- design-reference/ — the owner's design system and mockups, committed as the design source
- package.json, pnpm-lock.yaml — Astro 7.5.2, Tailwind 4.3.5, MDX, sitemap, Fontsource, TypeScript 6, Prettier, Playwright; scripts
- astro.config.mjs — integrations and placeholder site URL
- tsconfig.json — strict; excludes design-reference and zyroz
- src/styles/global.css — design tokens (semantic light/dark colors, type scale, spacing, radii, easing, fonts)
- src/layouts/BaseLayout.astro — head and pre-paint theme script
- src/pages/index.astro — hello-world page using the tokens
- playwright.config.ts, tests/smoke.spec.ts — smoke tests in light, dark and mobile on port 4322
- .nvmrc, .gitignore, .prettierrc.json, .prettierignore, .vscode/ — tooling
- README.md — overview, setup, commands, structure, conventions, and the Zyroz section

## Changelog
- Initialized Zyroz and ran the bootstrap interview (idea, stack, layout, local services)
- Installed Node 22.24.0 via nvm
- Generated the Astro minimal template and added tailwind, mdx and sitemap with astro add
- Added the design tokens, fonts, BaseLayout and hello page
- Added Prettier, astro check (TypeScript pinned to ^6) and Playwright smoke tests on their own port with --ignore-lock
- Wrote the README, techstack.md and idea.md updates, KB entries, profile and agent files
- Committed 0d6c73c on main (Zyroz + design reference) and 5183280 on chore/bootstrap-site (site base)

## Tests
6/6 passing (Playwright smoke tests: light, dark, mobile); astro check 0 errors; format check clean

## Follow-ups
- Push and open the PR once gh is logged in: create the personal-website repo, push main and chore/bootstrap-site, then open the PR (commands in the pull_request artifact)
- Replace the placeholder site URL https://example.com in astro.config.mjs with the owner's custom domain, and add public/CNAME
- Git identity is set repo-locally (name 'Ram'); the owner may want a global identity or a GitHub noreply email
- Feature workflows in MVP order: content model + seed data; home page; project page; blog post page; SEO + share images; RSS; Sveltia CMS; GitHub Pages deploy + custom domain
- TypeScript is pinned to ^6 until astro check supports TypeScript 7 (shortcut)
- Shortcut at astro.config.mjs:10: placeholder domain, replace with the owner's custom domain before the first deploy.
