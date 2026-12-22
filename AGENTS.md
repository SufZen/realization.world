# realization.world: rules for every AI agent and coding tool

1. Project rules: read `CLAUDE.md` in this folder and follow it. They stay there for now; this file holds the rules every tool shares.

## Sync between tools (SufZen/suf-personal-agents sync/SYNC-GUIDE.md)

Asaf works on this repo from several AI agents and coding tools. Each one only knows what the repo shows.

- Status file: `STATUS.md`.
- Start of session: `git fetch --all`, read the status file, then the commits since its last update on all branches (with their `Agent:` trailers) and the open PRs. If the status file is behind the commits, fix it first.
- Every commit message ends with a trailer naming your tool and model: `Agent: <tool> / <model>`.
- End of session: commit your files by name, update the status file, and push your branch, even unfinished. Never push to main unless this repo's rules allow it.
- Before asking Asaf whether something is done, check the status file, recent commits, open PRs and the project's Drive folder. Ask only if none of them shows it.
- A tool that reads another rules file (CLAUDE.md, GEMINI.md, .cursorrules and so on) gets a one-line pointer to this file there, not a copy of these rules.
