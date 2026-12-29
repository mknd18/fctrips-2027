# FCTRIPS

The website, API and planned CRM of First Choice Trips, a travel company in Delhi that sells leisure, trade fair and MICE packages worldwide.

```text
Next.js website ─┐
                 ├─ REST /api/v1 ─ Express API ─ MongoDB
Next.js CRM ─────┘  (planned)         └─ Redis ─ BullMQ email worker
```

| Path | What it is | Local address |
| --- | --- | --- |
| `apps/website` | Public site, [fctrips.com](https://fctrips.com). Next.js | http://localhost:4100 |
| `apps/api` | REST API and email worker. Express, MongoDB, Redis | http://localhost:4101/api/v1 |
| `apps/crm` | Staff CRM and CMS. **Not built yet**, the folder is empty | |

## Run it

You need Node.js 24 or newer, pnpm 11, MongoDB and Redis. Run these in this folder, and start the API first, each app in its own terminal.

```bash
pnpm install       # once, and after packages change
pnpm dev:api
pnpm dev:website
```

One `pnpm-lock.yaml` holds the package versions of every app. Do not run `npm install` or `npm ci` here.

Each app reads a `.env` file that is not shared. The variable names are in [`context/API/api-overview.md`](context/API/api-overview.md) and [`context/WEBSITE/website-overview.md`](context/WEBSITE/website-overview.md). `pnpm build` in `apps/website` fails unless the API is running, because the blog page is built from API data.

## Where things are

| Path | What it holds |
| --- | --- |
| [`AGENT.md`](AGENT.md) | The rules for every AI agent and developer |
| [`CLAUDE.md`](CLAUDE.md), [`AGENTS.md`](AGENTS.md) | Entry points that lead to `AGENT.md` |
| [`context/`](context/README.md) | **Start here for a task.** Short facts, and the map from task to files |
| [`_sop/`](_sop/README.md) | How work is done, step by step |
| [`docs/`](docs/README.md) | How the system is designed. Start at [`system-architecture.md`](docs/architecture/system-architecture.md) |
| [`docs/decisions/`](docs/decisions/README.md) | Architecture decisions and their status |
| [`docs/requirements/`](docs/requirements/open-questions.md) | Open questions, and the review of source material |
| [`docs/traceability.md`](docs/traceability.md) | Each requirement, its code, its test and its state |
| [`docs/pending-changes.md`](docs/pending-changes.md) | Fixes in this folder that are not live yet, and the steps to release them |
| [`_agents/`](_agents/README.md) | Skills and roles, for any AI tool |
| [`_templates/`](_templates/) | Blank forms for specs, decisions, endpoints and so on |
| `scripts/` | `check-docs.mjs` finds broken links and structure problems in these documents |
| `.claude/skills/` | Claude Code shortcuts to `_agents/skills/` |

## Using an AI agent

Describe the result you want in one or two sentences. The agent finds the context and procedure itself.

- "Add a phone number field to the newsletter form and save it."
- "Create the Canton Fair 2027 package page." The agent will ask you for the prices and itinerary.

Claude Code starts from `CLAUDE.md`. Other tools start from `AGENTS.md`. Both lead to the same rules.
