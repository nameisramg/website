# Decision: SEO: slash-less canonical URLs and generated share images

- **Status:** accepted
- **Date:** 2026-12-18
- **Decided by:** Ram
- **Workflow:** wf-20261218-633f6432

## Context
SEO and share images for v1, verified live; GitHub Pages redirects /x to /x/ for folder pages.

## Decision
Pages are built with `build.format: "file"` and `trailingSlash: "never"`, so canonical URLs, internal links, the sitemap and RSS are all slash-less and served without a redirect. BaseLayout emits the canonical, OG and Twitter summary_large_image tags (creator from the X link) and JSON-LD: Person on home, SoftwareSourceCode on projects, BlogPosting on posts. `og:title` equals the page title, including " — <name>". Projects and posts take an optional `seo { title, description, image }`; site.yaml has a description (placeholder text for now). Share images are 1200×630, light palette only, generated with Satori and resvg from the local fonts: title, description, and "<name> · <role>". Pages without one fall back to the home card. robots.txt disallows /admin and points to the sitemap.

## Alternatives considered
- Trailing slash everywhere: every internal link and many tests change
- og:title without the site suffix
- A dark variant of the share images: platforms show one image to everyone
