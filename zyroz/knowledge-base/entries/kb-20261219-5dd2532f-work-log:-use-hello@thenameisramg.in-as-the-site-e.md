---
id: kb-20261219-5dd2532f
title: "Work log: Use hello@thenameisramg.in as the site email"
tags: [work-log, bugfix]
created_at: 2026-12-19T07:18:32.144596+00:00
source_workflow: wf-20261219-2b305411
---

# Work log: Use hello@thenameisramg.in as the site email

## What was done
The site showed the resume's Gmail address; switched site.yaml's email to Ram's public address hello@thenameisramg.in and updated the two email tests. Recorded a decision superseding the resume-email line.

## Affected files
- src/data/site.yaml — email hello@thenameisramg.in
- tests/home.spec.ts — email link and copy tests expect the new address
- zyroz/docs/decisions/2026-12-19-public-email-is-hello-thenameisramg-in.md

## Changelog
- Site email is hello@thenameisramg.in

## Tests
pnpm test: 129 passed, 6 skipped (mobile-only, by design); pnpm check 0 errors

## Follow-ups
- Deploy (wf-20261218-d81d2b73, paused at the domain question): ask whether the site lives on thenameisramg.in (the email's domain), bare or www
- Open a PR for chore/bootstrap-site into main once gh is signed in, or on github.com
