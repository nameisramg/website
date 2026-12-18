---
id: kb-20261218-daa65439
title: "Decision: product scope for v1"
tags: [bootstrap, scope, decision]
created_at: 2026-12-18T15:14:36.392105+00:00
source_workflow: wf-20261218-c70b8198
---

# Decision: product scope for v1

# Product scope for v1

**Decision:** Ram's static portfolio, following `design-reference/`. It has:
- a home page with Work, Software, Writing and Elsewhere
- a page per project
- a Markdown post page per post
- a light/dark toggle
- Sveltia CMS
- SEO, including generated share images
- RSS
- free GitHub Pages hosting on the owner's custom domain

**Why:** the site exists to promote the open-source projects, publish writing and build a professional presence. It is for developers, readers, potential clients and partners, and recruiters.

**Changed during the interview:**
- **Zyroz mention:** first proposed for the home page, then rejected by the user. The site does not mention or link to Zyroz.
- **CMS:** first marked out of scope, then made a requirement. The user wants to edit content without touching files.
- **RSS and SEO share images:** first out of scope, then added on request.

**Out of scope for v1:**
- Downloadable resume
- Contact form (email link only)
- Pages listing all projects or all posts
- Comments, analytics and search
- Any paid service or server

**Done when:**
- The pages match the mockups in light and dark mode on desktop and mobile.
- All content comes from Markdown/YAML and can be edited in the CMS.
- The static build runs with no errors.
