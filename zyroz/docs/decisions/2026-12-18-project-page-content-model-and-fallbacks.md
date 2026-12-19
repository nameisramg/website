# Decision: Project page content model and fallbacks

- **Status:** accepted
- **Date:** 2026-12-18
- **Decided by:** Ram
- **Workflow:** wf-20261218-5dbfe44e

## Context
Project pages follow the Tracekit mockup, but most projects have only their home page fields. The mockup also hand-tunes some text for mobile.

## Decision
Every detail field is optional, and each block hides when it's empty; the title block's bottom line only shows when there are buttons. Stack text is the same on all screen sizes, with no short mobile variant. Usage code is one version, which scrolls sideways on small screens. The tagline gets a period on the project page only. Code uses the Shiki github-light and github-dark themes. Why: one set of fields for the CMS to edit, and pages that look finished with any amount of detail.

## Alternatives considered
- A short mobile stack field ("TS · Rust"): more to edit, for little gain
- Hand-wrapped mobile code: two copies of every code sample to keep in sync
