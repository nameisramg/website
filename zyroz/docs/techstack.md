# Tech stack

The site is static, has no server and costs nothing to run.

## Stack

- **Runtime:** Node 22 LTS (>= 22.23.4, as Astro 7 requires), managed with **nvm**.
  - The project pins the version in `.nvmrc`; run `nvm use` in the project folder.
  - Node 22.24.0 is installed through nvm. The machine's default nvm alias stays at 20.10.
- **Language:** TypeScript 6.0 in strict mode (`astro/tsconfigs/strict`).
  - It is pinned to ^6 because `astro check` does not support TypeScript 7 yet.
- **Package manager:** pnpm 10.24.0, pinned in `packageManager`.
- **Framework:** Astro 7.5.2 in static output mode.
  - Generated with `pnpm create astro@latest --template minimal`.
  - Integrations were added with `astro add`: tailwind, @astrojs/mdx 8.2 and @astrojs/sitemap 3.7.
- **Styling:** Tailwind CSS 4.3.5 via `@tailwindcss/vite`. The tokens live in `src/styles/global.css`.
  - Colors are semantic CSS variables (`bg-surface`, `text-on-surface`, `text-primary`, ...) defined for `:root` (light) and `.dark`, and mapped with `@theme inline`.
  - Also defined: the type scale (`text-display-lg`, `text-body-md`, ...), spacing (`gutter-*`, `section`, `page-margin`), `max-w-column` (640px), radii and easing.
  - Dark mode uses `@custom-variant dark` on the `.dark` class. BaseLayout's inline script applies the saved theme or the system preference before paint.
- **Fonts and icons:**
  - JetBrains Mono and Instrument Sans (weights 400, 500 and 600), self-hosted through Fontsource 5.3.
  - Icons are inline SVG; the mockups' Material Symbols font is not used.
- **Content:** Astro content collections.
  - `projects` and `posts` are Markdown/MDX files. Both have a `draft` switch; drafts are left out of the site.
  - Work history, links and site settings are YAML files.
- **Code highlighting:** Shiki, with light and dark themes.
- **CMS:** Sveltia CMS at `/admin` (`public/admin/index.html` loads it from unpkg, unpinned as its docs advise; `public/admin/config.yml` maps the content).
  - The owner signs in with a fine-grained GitHub token for this repo only (Contents read and write), kept in that browser.
  - Each save commits straight to `main` and goes live on the next manual Deploy run. There is no server and no OAuth proxy.
  - Singletons edit `site.yaml` (one `site` object) and `work.yaml`/`links.yaml` (root lists); collections edit projects and posts, with new entries starting as drafts and a hidden `placeholder` flag kept.
  - Uploaded images go next to the content (`src/content/{projects,posts}/images/`, referenced as `./images/...`) so Astro's `image()` optimizes them; a missing image fails the build.
  - `output.omit_empty_optional_fields` keeps empty optional fields out of the files. CMS posts are Markdown; MDX is written by hand.
- **SEO:**
  - Each page has its own title and description, a canonical URL on the custom domain, and Open Graph and Twitter card tags.
  - `@astrojs/sitemap` generates the sitemap.
  - `robots.txt` disallows `/admin`.
  - JSON-LD: `Person` on the home page, `BlogPosting` on posts and `SoftwareSourceCode` on project pages.
  - The CMS has SEO fields: title, description and share image.
- **Share images:** generated at build time with Satori and resvg, in the design system's style.
- **Feed:** an RSS feed of posts via `@astrojs/rss`.
- **Analytics:** Cloudflare Web Analytics, using its JavaScript beacon with no cookies or browser storage. DNS stays at the registrar.
  - The site token is `analyticsToken` in `src/data/site.yaml`. It is public by design; with no token, no script is added.
  - BaseLayout adds the beacon only in a production build without `TEST_FIXTURES`, so the dev server and the Playwright build never count visits.
- **Hosting:** GitHub Pages, deployed by the GitHub Actions Deploy workflow, which runs only when started by hand (`workflow_dispatch` on `main`); nothing runs on push or pull requests.
  - The owner's custom domain is configured in the Pages settings, with A, AAAA and CNAME records at the registrar.
  - HTTPS is enforced.
- **Tooling:** Prettier 3.10 with prettier-plugin-astro; @astrojs/check 0.9 (`astro check`); Playwright 1.66 with Chromium.

## Codebase layout

There is one repo, with one Astro project at the root and no monorepo.

This is the target layout. The scaffold created `.nvmrc`, `astro.config.mjs`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/styles/global.css` and `tests/smoke.spec.ts`. Feature work adds the rest.

```
.nvmrc                          Node 22
astro.config.mjs                site URL (custom domain), integrations
src/content.config.ts           collections: projects, posts; yaml data
src/content/projects/*.md       one file per open-source project
src/content/posts/*.md(x)       one file per post
src/data/site.yaml              name, title, description, socials, email
src/data/work.yaml              work history rows
src/data/links.yaml             Elsewhere rows
src/pages/index.astro           home
src/pages/software/[slug].astro project page
src/pages/writing/[slug].astro  post page
src/pages/rss.xml.ts            RSS
src/pages/og/[...slug].png.ts   share images
src/pages/robots.txt.ts
src/layouts/                    BaseLayout (head, SEO, theme script)
src/components/                 PascalCase .astro components
src/styles/global.css           Tailwind @theme tokens, light and dark
src/lib/                        seo, og, format, posts and projects helpers
public/admin/                   Sveltia CMS (index.html, config.yml)
src/content/*/images/           CMS-uploaded images, next to their content
public/CNAME                    custom domain
.github/workflows/deploy.yml    manual only: check, test, build, deploy to Pages
tests/                          Playwright smoke tests
tests/fixtures/{projects,posts}/ test-only content (TEST_FIXTURES=1)
design-reference/               design source, read-only
```

URLs: `/`, `/software/<slug>`, `/writing/<slug>`, `/rss.xml` and `/admin`.

## Testing

- Each Deploy run runs `astro check`, the Playwright tests and `astro build` before deploying; `tests/deploy.spec.ts` keeps the workflow manual-only. Pull requests run nothing, so run the checks locally before merging.
- `tests/admin.spec.ts` checks that `/admin` serves the CMS, that every file and folder in its config exists, and that its project and post field names are schema keys.
- The smoke tests load `/`, a project page and a post page in light and dark mode, and check that there are no console errors.
- The Playwright build sets `TEST_FIXTURES=1`, so projects and posts come from `tests/fixtures/projects/` and `tests/fixtures/posts/` (published copies of the placeholders plus one draft each) instead of `src/content/`. The tests therefore don't depend on which real projects and posts are published. That build writes to `dist-test/` with its own content cache (`node_modules/.astro-test`), so test content never reaches `dist/` or the real cache.

## Conventions

- kebab-case for file names and slugs; PascalCase for components
- Conventional Commits
- Branches `feature/`, `fix/` and `chore/`, with PRs into `main`
- No pre-commit hooks

## Local Services

- **Services:** none (no database, cache or Docker).
- **Setup:** `nvm use` (reads `.nvmrc`), then `pnpm install`. Run `pnpm exec playwright install chromium` once for the tests.
- **Astro 7 note:** `astro dev` and `astro preview` use a lock file, so only one of each can run at a time. Use `astro dev --background` with `astro dev stop`/`status`/`logs`; the tests use their own port.
- **Configuration:** no `.env` file and no secrets.
  - The site URL (custom domain) is set in `astro.config.mjs`.
  - `public/CNAME` holds the domain for GitHub Pages.
- **CMS locally:** open http://localhost:4321/admin/index.html in Chrome or Edge and choose "Work with Local Repository". It edits the files on disk.
- **Content:** site settings and work history are real (from the owner's resume). The owner deleted the placeholder projects and posts through the CMS; `src/content/{projects,posts}/.gitkeep` keeps the empty folders in Git.

### Developer commands

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server on http://localhost:4321 |
| `pnpm build` | Static build into `dist/` |
| `pnpm preview` | Serve the built site |
| `pnpm check` | `astro check` (types and content schemas) |
| `pnpm test` | Builds the site with the test fixtures into `dist-test/`, serves it with `astro preview --port 4322 --ignore-lock`, and runs the Playwright smoke tests (light, dark, mobile) |
| `pnpm format:check` | Prettier check without writing |
| `pnpm format` | Prettier |

## Not used

- A database
- Visitor accounts
- Cookie-based analytics
- Any paid service or server
