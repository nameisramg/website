# Idea: Personal Website (Ram)

## What it is
Ram's personal website, a static portfolio built from Markdown content.

It exists to promote his open-source projects, publish his writing and build a professional presence.

## Who it is for
- Developers who use or might use Ram's open-source projects
- Readers of his technical writing
- Potential clients and partners
- Recruiters

## Design
`design-reference/` is the visual source of truth.
- `ram_portfolio_design_system.md` defines the "Editorial Index" system:
  - One 640px column (24px side padding on mobile), on a 4px spacing grid
  - Fonts: JetBrains Mono for the name, headings, dates and numbers; Instrument Sans for body text
  - Slate-indigo links on paper white in light mode (the default), with a dark mode
  - Flat: thin dividers, a background tint on hover, no shadows or blur
  - Short motion: 120–220ms
- HTML mockups cover the home page and a project page, each in light and dark on desktop and mobile.

## Version 1
1. **Home page**: the name and "Software Developer", then four lists.
   - Work: company, role and years.
   - Software: project, one-line description and downloads; each row links to its project page.
   - Writing: title and date.
   - Elsewhere: GitHub, X, and email with a copy button.
2. **Project pages**: one per project, following the Tracekit mockup.
   - Title, version and tagline
   - Downloads, stack and license
   - GitHub link and a copyable install command
   - Overview, Usage and Design choices sections
   - "All software" and "Next" links
3. **Blog post pages**: one per post, written in Markdown. These have no mockup and are designed to match the system.
4. **Light/dark toggle.**
5. **CMS**: Sveltia CMS at `/admin`. It signs in with GitHub and commits Markdown to the repo, with no server.
6. **SEO**:
   - Meta tags, canonical URLs, sitemap, robots.txt and JSON-LD
   - Auto-generated share images for each page
7. **RSS feed** for posts.
8. **Hosting** on GitHub Pages on the owner's custom domain. It is free.
9. **Analytics**: Cloudflare Web Analytics, which is free and uses no cookies, so no cookie banner is needed. It counts visits, pages, referrers and Core Web Vitals, on the deployed site only.

## Out of scope for version 1
- Any mention of or link to Zyroz
- Downloadable resume
- Contact form (email link only)
- Pages listing all projects or all posts
- Comments and search
- Cookie-based or other analytics tools
- Any paid service or server

## Done when
- Home, project and blog post pages match the mockups in light and dark mode on desktop and mobile.
- All content comes from Markdown/YAML files and can be edited in the CMS.
- The site builds to static files and runs locally with no errors.
