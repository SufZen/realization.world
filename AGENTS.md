# realization.world: guide for coding agents

These rules apply to any coding agent (Claude Code, Codex, Cursor and others) working in this repository. Claude sessions also follow `CLAUDE.md`, which adds the rules for working beside other sessions. Setup and deployment: `README.md`.

## What this repo is
The realization.world website only. Brand, strategy, content and campaign material live elsewhere; don't add them here.

## Rules
- **This repo is public.** Never commit private context: client names, prices, addresses, meeting notes, keys or tokens.
- **Merging to `main` is the deploy** (`README.md`, "Deployment"): the live site rebuilds from `main` within minutes. `main` changes only through a pull request; treat every merge as a release.
- **Protected branches.** Never delete, rename, rebase or force-push `claude/funny-darwin-d3s6gf`, `content-media` or `content/field-note-*`: scheduled publishing depends on them.
- Field-note pull requests all edit `src/content/site.ts`; don't restructure that file without checking for open field-note pull requests.
- Keep each change to what was asked.

## Before a pull request is ready
- `npm run lint`, `npm test` and `npm run build` pass.
- Review bar: a finding blocks only when you can say who does what and what goes wrong for a real visitor. Security, privacy leaks, broken forms and lost content always block. Over-building is a finding too: say how it could be simpler.

## Commits
End each commit message with a line naming the agent: `Agent: <tool> / <model>`.
