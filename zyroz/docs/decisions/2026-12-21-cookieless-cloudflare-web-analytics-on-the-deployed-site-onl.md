# Decision: Cookieless Cloudflare Web Analytics on the deployed site only

- **Status:** accepted
- **Date:** 2026-12-21
- **Decided by:** Ram
- **Workflow:** wf-20261219-c09f92a3

## Context
Analytics was out of scope for v1. Ram asked for tracking without cookies, after comparing GoatCounter, Cloudflare Web Analytics, Umami and Google Analytics 4. The beacon was verified in the real build.

## Decision
The site uses Cloudflare Web Analytics, which is free, uses no cookies or storage, needs no cookie banner, and leaves DNS at GoDaddy. The public site token is the optional `analyticsToken` in site.yaml; with no token there's no script. BaseLayout adds Cloudflare's type="module" beacon only in a production build without TEST_FIXTURES, so dev and Playwright never count visits. idea.md and techstack.md now list it in v1. Why: page views, referrers and Core Web Vitals, with no cookies and no cost.

## Alternatives considered
- GoatCounter: unique visitors and custom events, but no Core Web Vitals; Ram preferred Cloudflare
- Umami Cloud: free tier has event limits; self-hosting needs a server
- Google Analytics 4: sets cookies and needs a consent banner, heavier script
