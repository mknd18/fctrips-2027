# ADR-0004: Project knowledge does not depend on one AI tool

- **Status:** Accepted by Mukesh, in the project brief
- **Date:** 2026-12-23
- **Requirements:** AI-01, AI-02

**Context.** Claude Code, other AI tools and people all work from this repository. Each tool looks for its own file name.

**Options.** Full instructions per tool. One set of neutral files with small adapters.

**Decision.** Rules live in `AGENT.md`. Facts, design and procedures live in `context/`, `docs/`, `_sop/` and `_agents/`. `CLAUDE.md`, `AGENTS.md` and `.claude/skills/` only point to them.

**Why.** Copies drift apart. Pointers also cost few tokens until a task needs the detail.

**Consequences.** An adapter that grows its own rule is a fault. `scripts/check-docs.mjs` fails when a skill wrapper or entry file gets long. A new tool needs only a new pointer file.
