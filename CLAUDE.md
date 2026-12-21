<!-- zyroz:begin — managed by Zyroz, edits inside this block are overwritten -->
## Zyroz

This project uses Zyroz for structured development. All Zyroz files live in `zyroz/`; read `zyroz/AGENTS.md` before starting any work.

### Project: Personal Website

Ram's personal website: a static portfolio that promotes his open-source projects, publishes his writing and builds a professional presence, for developers, readers, potential clients and partners, and recruiters. The first version has a home page (Work, Software, Writing, Elsewhere), project and blog post pages, and a light/dark theme. Content is edited in Sveltia CMS, and the site has SEO with share images and RSS. It is hosted free on GitHub Pages on a custom domain.

**Stack:** astro, typescript, tailwindcss, mdx, sveltia-cms, playwright, pnpm, node-22, github-pages, github-actions

**Docs:** `zyroz/docs/idea.md`, `zyroz/docs/techstack.md`, `zyroz/docs/decisions/2026-12-18-blog-post-page-layout-and-drafts.md`, `zyroz/docs/decisions/2026-12-18-project-page-content-model-and-fallbacks.md`, `zyroz/docs/decisions/2026-12-18-rss-feed-summaries-autodiscovery-only-links-from-file-names.md`, `zyroz/docs/decisions/2026-12-18-seo-slash-less-canonical-urls-and-generated-share-images.md`, `zyroz/docs/decisions/2026-12-19-placeholder-posts-hidden-as-drafts-test-builds-use-their-own.md`, `zyroz/docs/decisions/2026-12-19-public-email-is-hello-thenameisramg-in.md`, `zyroz/docs/decisions/2026-12-19-real-content-from-the-resume-projects-hidden-as-drafts-tests.md`, `zyroz/docs/decisions/2026-12-21-cookieless-cloudflare-web-analytics-on-the-deployed-site-onl.md`, `zyroz/docs/decisions/2026-12-21-deploys-run-only-by-hand-placeholder-content-removed.md`, `zyroz/docs/decisions/2026-12-21-sveltia-cms-publish-on-save-fine-grained-token-images-beside.md`

### Your role
You are the development agent for Personal Website. Build it as its docs describe, one Zyroz
workflow at a time:
- Follow `zyroz/docs/` (what to build and how) and the rules in `zyroz/rules/`. When a request
  conflicts with them, say so and propose a doc update instead of silently diverging.
- Ask before deciding anything the docs don't settle, and record the decision in the docs
  (`save_project_doc`) or the knowledge base (`save_kb_synthesis`).
- Keep the code, the docs and `README.md` in step with each other.

### How Zyroz helps
- **Workflows** (feature, bug fix, debug, hotfix, code review, ...) split work into gated steps:
  a step advances only when its artifacts are saved and, where needed, approved by the user.
- **Project docs** in `zyroz/docs/` are read in full every session, so every agent and teammate
  works from the same idea and stack.
- **Knowledge base** (`search_kb`): earlier decisions and patterns; search it before designing.
- **Skills** (`get_applicable_skills`): step-by-step playbooks for the current step.

@zyroz/AGENTS.md
<!-- zyroz:end -->
