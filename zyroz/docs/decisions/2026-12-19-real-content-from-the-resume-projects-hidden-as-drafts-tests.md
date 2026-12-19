# Decision: Real content from the resume; projects hidden as drafts; tests on fixture projects

- **Status:** accepted
- **Date:** 2026-12-19
- **Decided by:** Ram
- **Workflow:** wf-20261219-208a7e18

## Context
Ram's resume replaces the placeholder site settings, work history and links; the Software section should stay hidden until real projects are added through the CMS. Verified live.

## Decision
The site shows "Ram", role "Engineering Manager", and the resume email exactly as written; phone, street area and education never go on the site. Work history is 7 rows (Saama split into Engineering Manager 2026–Present and Technical Architect & Lead 2023–2026; Contus 2014–2016, correcting the resume's overlapping date). links.yaml is empty until real profiles exist, so Elsewhere shows the email only and there's no twitter:creator; the empty-collection build warning is accepted. Projects have a `draft` switch like posts, read through getPublishedProjects(); drafts get no home row, page, share image or sitemap entry, and the 4 placeholder projects are drafts kept as CMS examples. The Playwright build sets TEST_FIXTURES=1 so the projects loader reads tests/fixtures/projects (the 4 placeholders published, plus a drafted hidden-project), keeping project page tests independent of real content. The 4 placeholder posts stay published for now.

## Alternatives considered
- Delete the placeholder projects: no examples left for the CMS
- Show drafts in the test build: nothing would prove drafts are hidden
- Full name "Ramachandran Gunasekaran" as the site name: Ram chose "Ram"
- One Saama row as Engineering Manager 2023–Present: Ram chose two rows
