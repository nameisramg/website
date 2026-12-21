# Personal website

Ram's personal site, a static [Astro](https://astro.build) site styled with Tailwind CSS. The design follows `design-reference/`.

## Overview

The site promotes Ram's open-source projects, publishes his writing and gives him a professional presence. It is for developers who use his projects, readers, potential clients and partners, and recruiters.

The first version includes:

- **Home page** with four sections:
  - **Work**: company, role and years
  - **Software**: projects, each linking to its own page
  - **Writing**: posts with their dates
  - **Elsewhere**: GitHub, X and email
- **Project pages**: overview, usage, design choices, a GitHub link and the install command.
- **Blog post pages**, written in Markdown.
- **Light and dark themes.**
- **Sveltia CMS** at `/admin`, for editing content in the browser. Edits are committed to this repo.
- **SEO**: meta tags, sitemap, JSON-LD and generated share images.
- **RSS feed** for posts.
- **Hosting** on GitHub Pages, on a custom domain, at no cost.

The full scope is in [zyroz/docs/idea.md](zyroz/docs/idea.md).

## Tech stack

- **Framework:** Astro 7, building a static site
- **Language:** TypeScript 6, in strict mode
- **Styling:** Tailwind CSS 4, with the design tokens in `src/styles/global.css`
- **Fonts:** JetBrains Mono and Instrument Sans, served from the site through Fontsource
- **Content:** Markdown/MDX and YAML
- **CMS:** Sveltia CMS
- **Tests:** Playwright
- **Tooling:** pnpm and Prettier
- **Hosting:** GitHub Pages, deployed with GitHub Actions
- **Analytics:** Cloudflare Web Analytics, with no cookies. The site token is `analyticsToken` in `src/data/site.yaml`, and only the deployed build loads it.

Details and reasons are in [zyroz/docs/techstack.md](zyroz/docs/techstack.md).

## Prerequisites

- **Node 22** (22.23.4 or later), managed with [nvm](https://github.com/nvm-sh/nvm). The version is pinned in `.nvmrc`.
- **pnpm 10**.

No database, Docker or other local services are needed. There are no environment variables or secrets, so there is no `.env` file. The site URL is set in `astro.config.mjs`.

## Getting started

```bash
nvm use
pnpm install
pnpm exec playwright install chromium   # once, for the tests
pnpm dev                                # http://localhost:4321
```

## Commands

| Command             | What it does                                                                                  |
| ------------------- | --------------------------------------------------------------------------------------------- |
| `pnpm dev`          | Starts the dev server at http://localhost:4321                                                |
| `pnpm build`        | Builds the static site into `dist/`                                                           |
| `pnpm preview`      | Serves the built site                                                                         |
| `pnpm check`        | Type-checks the site and its content schemas (`astro check`)                                  |
| `pnpm test`         | Builds the site, serves it on port 4322, and runs the smoke tests in light, dark and mobile modes |
| `pnpm format`       | Formats the code with Prettier                                                                |
| `pnpm format:check` | Checks formatting without changing any files                                                  |

Astro 7 allows only one dev server and one preview server at a time. To manage a dev server running in the background, use `pnpm exec astro dev stop`, `status` or `logs`. The same subcommands work for `astro preview`.

## Project structure

```
src/content/        projects and posts (Markdown/MDX)
src/data/           site settings, work history, links (YAML)
src/pages/          routes: /, /software/<slug>, /writing/<slug>, /rss.xml
src/layouts/        BaseLayout: head, SEO, theme script
src/components/     UI components
src/styles/         global.css: design tokens for light and dark
src/lib/            helpers (SEO, share images, formatting)
public/admin/       Sveltia CMS: index.html and config.yml
public/CNAME        custom domain for GitHub Pages
.github/workflows/  deploy.yml: check, test, build, deploy to GitHub Pages
tests/              Playwright smoke tests
design-reference/   design system and mockups (read-only)
zyroz/              project docs, knowledge base and workflows
```

The scaffold created `src/layouts`, `src/pages/index.astro`, `src/styles` and `tests`. Feature work adds the other folders.

## Deploying

The site is live at https://thenameisramg.in, served by GitHub Pages from this repo.

`.github/workflows/deploy.yml` runs only when started by hand, so merges and CMS saves reach
`main` but not the live site until you run it. To publish, open **Actions → Deploy → Run workflow**
on GitHub and keep the branch as `main`, or run:

```bash
gh workflow run deploy.yml --repo nameisramg/website --ref main
```

A run type-checks, runs the Playwright tests and builds the real site, then deploys `dist/` to
GitHub Pages. If any step fails, nothing is deployed and the previous version stays live. Nothing
runs on pull requests, so run `pnpm check` and `pnpm test` locally before merging.

### One-time setup (repo owner)

1. **Pages source:** in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
2. **DNS** at the domain registrar for `thenameisramg.in`:

   | Type  | Name  | Value                 |
   | ----- | ----- | --------------------- |
   | A     | `@`   | `185.199.108.153`     |
   | A     | `@`   | `185.199.109.153`     |
   | A     | `@`   | `185.199.110.153`     |
   | A     | `@`   | `185.199.111.153`     |
   | AAAA  | `@`   | `2606:50c0:8000::153` |
   | AAAA  | `@`   | `2606:50c0:8001::153` |
   | AAAA  | `@`   | `2606:50c0:8002::153` |
   | AAAA  | `@`   | `2606:50c0:8003::153` |
   | CNAME | `www` | `nameisramg.github.io` |

   With the `www` record, GitHub Pages redirects `www.thenameisramg.in` to the bare domain.
   Remove any other A, AAAA or CNAME records for `@` and `www` (for example a registrar's parking page).
3. **Custom domain:** in **Settings → Pages**, enter `thenameisramg.in` under **Custom domain** and save.
   GitHub checks the DNS; this can take from minutes to a day.
4. **HTTPS:** once the certificate is issued, tick **Enforce HTTPS** on the same page.
5. **Optional, recommended:** verify the domain in your GitHub account's **Settings → Pages**
   (a TXT record), so no other account can claim it.

## Editing content (CMS)

[Sveltia CMS](https://sveltiacms.app) at https://thenameisramg.in/admin/ edits the site settings
(including the analytics token), work history, links, projects and posts. Each save is a commit
to `main`; it goes live the next time you run the Deploy workflow (see Deploying). New projects and posts start as
drafts; switch **Draft** off to publish one. Images uploaded for a project or post are stored next
to it (`src/content/projects/images/`, `src/content/posts/images/`) so the build optimizes them.
Posts made in the CMS are Markdown; MDX posts are written by hand.

### Signing in

1. On GitHub, open **Settings → Developer settings → Personal access tokens → Fine-grained tokens →
   Generate new token**.
2. **Repository access:** _Only select repositories_ → `nameisramg/website`.
3. **Permissions → Repository permissions → Contents:** _Read and write_. Nothing else.
4. Choose an expiry, generate the token and copy it.
5. Open https://thenameisramg.in/admin/, choose **Sign In Using Access Token** and paste it.
   The token stays in that browser only. When it expires, generate a new one the same way.

### Editing locally

Run `pnpm dev`, open http://localhost:4321/admin/index.html in Chrome or Edge, choose
**Work with Local Repository** and select this folder. Edits are written to the files on disk;
commit them yourself.

The CMS settings are in `public/admin/config.yml`. Field names must match
`src/content.config.ts`; `tests/admin.spec.ts` checks the project and post fields.

## Conventions

- **Names:** kebab-case for file names and URL slugs; PascalCase for components.
- **Commits:** follow the [Conventional Commits](https://www.conventionalcommits.org) format (`feat:`, `fix:`, `chore:` and so on).
- **Branches:** `feature/`, `fix/` and `chore/` branches, merged into `main` through pull requests.
- **Formatting:** run `pnpm format` before committing.

<!-- zyroz:begin — managed by Zyroz, edits inside this block are overwritten -->
## Development with Zyroz

This project is developed with [Zyroz](https://github.com/zyrozHQ/zyroz), which guides AI coding
assistants (Claude Code, Codex, Cursor, Cline, ...) through gated development workflows.

- **Project docs:** `zyroz/docs/` holds the source of truth (`idea.md`, `techstack.md`, `decisions/2026-12-18-blog-post-page-layout-and-drafts.md`, `decisions/2026-12-18-project-page-content-model-and-fallbacks.md`, `decisions/2026-12-18-rss-feed-summaries-autodiscovery-only-links-from-file-names.md`, `decisions/2026-12-18-seo-slash-less-canonical-urls-and-generated-share-images.md`, `decisions/2026-12-19-placeholder-posts-hidden-as-drafts-test-builds-use-their-own.md`, `decisions/2026-12-19-public-email-is-hello-thenameisramg-in.md`, `decisions/2026-12-19-real-content-from-the-resume-projects-hidden-as-drafts-tests.md`, `decisions/2026-12-21-cookieless-cloudflare-web-analytics-on-the-deployed-site-onl.md`, `decisions/2026-12-21-deploys-run-only-by-hand-placeholder-content-removed.md`, `decisions/2026-12-21-sveltia-cms-publish-on-save-fine-grained-token-images-beside.md`). Every AI session reads
  them in full; update them when a decision changes.
- **Get set up:** install Zyroz and connect your AI client once per machine (see the Zyroz
  README), then open an AI session in this folder. Zyroz greets you in the assistant's first reply.
- **Work:** describe the task (*"add CSV export"*, *"fix the login timeout"*). The assistant
  starts the matching workflow, searches the knowledge base, and asks for your approval where a
  step needs it.
- **What's committed:** `zyroz/` (docs, profile, rules, skills, knowledge base, workflows) and
  the Zyroz blocks in `CLAUDE.md`, `AGENTS.md`, `.clinerules` and `.cursor/rules/zyroz.mdc`.
  `zyroz/logs/`, `zyroz/worklogs/` and `zyroz/.cache/` stay on your machine.
<!-- zyroz:end -->
