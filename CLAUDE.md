# CLAUDE.md

@AGENT.md

## Claude Code only

- The rules above are complete. Do not put project rules in this file; edit `AGENT.md`.
- **Entry:** find the task in `context/README.md`, or let a skill in `.claude/skills/` match. Each skill is a pointer to `_agents/skills/` and `_sop/`. To change how work is done, edit those files, not the wrapper.
- `apps/api/CLAUDE.md` and `apps/website/CLAUDE.md` load that app's context when you open a file there. Do not read `context/API/api-overview.md` or `context/WEBSITE/website-overview.md` a second time.
- Do not use `@` imports for `docs/` files. They load in every session.
- One agent does the work by default. Use subagents only when the person asks, and give each one role file from `_agents/roles/`.
- A decision or fact worth keeping goes in `docs/decisions/` or `context/`, not only in Claude's own memory, so that other tools see it.
- Commit only when asked. Ask before any command that deletes data, rewrites git history or reaches the production server.
