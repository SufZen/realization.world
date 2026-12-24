# Rules for Claude sessions in realization.world

@AGENTS.md

This repo is the website only. Everything else Realization makes (brand, strategy, content engine, campaigns, avatar studio) lives in `SufZen/realization-studio`, normally cloned next to this one at `../realization-studio`. Heavy media lives on Google Drive. Don't add non-website material here.

Several Claude sessions work at the same time, sometimes in the same folder. The active-session board is `../realization-studio/SESSIONS.md`; full rules are in `../realization-studio/CLAUDE.md`. In short:

## Start of session

1. `git pull`, then read `SESSIONS.md` and add or update your row (task, branch, folder, paths you own, status).
2. Work on your own branch **in your own git worktree**. The main checkout belongs to whichever session `SESSIONS.md` names as its owner.
3. Edit only paths you own. Shared hotspots (`src/app/globals.css`, `src/app/sitemap.ts`, `src/lib/mail.ts`, `src/content/*`, `README.md`) are edited only by the session that owns them; otherwise ask Asaf.

## Never, in a folder another session may be using

- `git checkout` / `git switch`, `git stash`, `git reset`, `git clean`
- `git add -A`, `git add .`, `git commit -a`. Stage files by name.
- Force-push, rewrite history, or delete or move files you don't own

## Automated routines use this repo

Two scheduled cloud routines (the content engine, details in `../realization-studio/SESSIONS.md`) run from this repo. **If you are one of those routines:** follow your routine prompt and the RUNBOOK; the session-board and worktree steps above don't apply to you.

For everyone else:

- Never delete, rename, rebase or force-push `claude/funny-darwin-d3s6gf` (engine code), `content-media` (public image host for Buffer and Metricool) or `content/field-note-*` (field-note PRs). Breaking them breaks publishing.
- This repo is **public**. Never commit private context: client names, prices, addresses, meeting notes.
- Field-note PRs all edit `src/content/site.ts`; don't restructure that file without checking for open field-note PRs.

## Shipping

- `main` changes only through a pull request. Follow the merge order in `SESSIONS.md`.
- Before a PR: `npm run lint` and `npm run build` pass.
- End of session: commit by name, push, update your row in `SESSIONS.md`.

## Pre-approved classes (operating model v2 §2; trial until 25.12.2026, then they lapse unless Asaf renews them)

Rules: `knowledge/operating-model.md` in realization-skills. This section counts only because it was merged with Asaf's own written OK. The red list always wins. **Here a merge to `main` deploys to production** (the server pulls `main` every five minutes), so every class A merge is also a class B deploy and must meet both.

### Green paths (the only files a class A or B change may touch)
- Copy strings in `src/content/**`, except the red items below.
- Stylesheets: `src/app/globals.css`, `src/**/*.module.css`.
- Images: `public/media/**`, `public/work/**`, `public/brand/**` (webp, png, jpg, svg).
- Docs: `docs/**`, `README.md`.

### Red here (always Asaf's own written message naming the item)
- Forms and the data they collect: `src/app/api/**`, `src/lib/mail.ts`, form components, privacy and consent text.
- Legal pages: `src/app/legal/**`, `src/app/privacy/**`.
- Prices, legal, tax and regulatory figures, investor numbers, project stage claims.
- Tracking and analytics (Umami), verification tags, structured data (`src/lib/schema.ts`), the llms and public-data text (`src/lib/markdown.ts`, `src/lib/public-data.ts`), sitemap, robots and redirects.
- Code and config: components and pages other than the listed stylesheets, `next.config.*`, middleware, `Dockerfile`, `.github/**`, `package.json`, lockfiles, build arguments.
- The branches the content routines depend on (see above).
- This file, `AGENTS.md` and `.claude/**`.
- This repo is public: never commit private context (see above), class or no class.

### Class A + B, merge and deploy
A PR whose diff stays in the green paths merges, and so deploys, without a separate OK when:
- `npm run lint`, `npm run build` and CI pass;
- both reviewers below finished on the current head with nothing blocking;
- every factual claim passes the fact check;
- the PR goes into the 19:00 digest with its one-click rollback: the revert PR for the merge commit (`gh pr create` from `git revert -m 1 <merge>`), which deploys within about ten minutes once merged.

If a reviewer did not finish (limit, error, T3 down), no class applies: ask Asaf.

### Review gate (both, in parallel, on the current head)
- Codex `gpt-6.2-sol`, effort high, through T3 `delegate_task`.
- Claude `claude-sonnet-5-5`, with a fresh brief holding the diff and the goal.
