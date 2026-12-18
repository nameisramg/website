---
id: kb-20261218-ce941a4c
title: "Decision: tech stack (Astro 7, Tailwind 4, Sveltia CMS, GitHub Pages)"
tags: [bootstrap, stack, decision]
created_at: 2026-12-18T15:14:36.397859+00:00
source_workflow: wf-20261218-c70b8198
---

# Decision: tech stack (Astro 7, Tailwind 4, Sveltia CMS, GitHub Pages)

# Tech stack

## Decisions
- **Framework:** Astro 7.5 in static output mode.
- **Language:** TypeScript 6, in strict mode.
- **Package manager:** pnpm.
- **Runtime:** Node 22 via nvm.
- **Styling:** Tailwind 4 with semantic design tokens.
- **Fonts:** self-hosted through Fontsource.
- **Content:** Markdown/YAML content collections.
- **CMS:** Sveltia CMS.
- **SEO:** sitemap, JSON-LD, and share images from Satori/resvg.
- **Feed:** RSS via @astrojs/rss.
- **Hosting:** GitHub Pages via Actions.

## Why
- **Constraints:** the owner has no server, no hosting and no budget, so everything must be free and GitHub-based.
- **Astro:** static HTML is good for SEO and needs no server.
- **Tailwind:** the mockups are already written in Tailwind.
- **Sveltia CMS:** the only option that is open source, needs no server and works with GitHub. The owner signs in with a GitHub personal access token, so no OAuth proxy is needed.

## Alternatives rejected
- **Decap CMS:** needs an OAuth helper, such as a Cloudflare Worker.
- **Keystatic:** its GitHub mode needs a server runtime; without one it only edits locally.
- **Pages CMS:** depends on a third-party hosted service.
- **TinaCMS:** needs Tina Cloud or a self-hosted backend.
- **Next.js:** more than a static site needs.
- **Plain HTML:** has no content pipeline.

## Version constraints found during the scaffold
- **Node:** Astro 7 requires Node 22.23.4 or later. The machine's 20.10 was too old, so Node 22.24.0 was installed via nvm.
- **TypeScript:** `astro check` refuses TypeScript 7, so TypeScript is pinned to ^6. Revisit when `astro check` (or @astrojs/ts-content-mapper) supports TypeScript 7.
- **Material Symbols:** the mockups load this icon font from the Google CDN. It is replaced with inline SVG for performance.
