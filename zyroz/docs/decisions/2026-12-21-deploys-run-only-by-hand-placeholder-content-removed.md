# Decision: Deploys run only by hand; placeholder content removed

- **Status:** accepted
- **Date:** 2026-12-21
- **Decided by:** Ram
- **Workflow:** wf-20261221-dc00d00f

## Context
Ram asked for no automatic runs at all ("fully manual"), including no pull request checks. He also deleted all placeholder projects and posts through the CMS. Git then dropped the empty folders, my CMS test failed, and the deploy after PR #4 was blocked.

## Decision
The Deploy workflow triggers only on workflow_dispatch: Actions → Deploy → Run workflow on main, or `gh workflow run deploy.yml --ref main`. It still runs check, test and build before deploying. Merges and CMS saves reach main but go live only on the next manual run. This supersedes "each save commits to main and deploys" in the 2026-12-21 CMS decision. tests/deploy.spec.ts keeps it manual-only. Pull requests run no checks, so run `pnpm check` and `pnpm test` locally before merging. The placeholder projects and posts are gone, which supersedes "kept as CMS examples"; .gitkeep files keep src/content/projects and src/content/posts in Git.

## Alternatives considered
- Manual deploys but keep pull request checks: Ram chose fully manual
- Keep deploying on push to main: Ram wants to choose when the site changes
- Relax the CMS test to allow missing folders: weaker than keeping the folders
