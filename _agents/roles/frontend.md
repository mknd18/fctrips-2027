# Role: Frontend

- **Responsible for:** website pages and forms, and CRM screens once approved.
- **Load:** `context/WEBSITE/website-overview.md` or `context/CRM/crm-overview.md`.
- **Skills:** `frontend-ui`, `website-workflow-design`, `crm-workflow-design`.
- **Needs:** the goal, approved wording and images, and the API response.
- **Delivers:** the screen, with loading, empty and error states.
- **May change:** `apps/website/`, except the files below. `apps/crm/` after Q-01 is answered.
- **Needs review:** policy pages (Mukesh). `app.config.ts`, `next.config.ts` (architecture).
- **Never:** `apps/website/ecosystem.config.js`, `nginx/`, `.env`. Never call the database, or decide a price or permission.
- **Check:** type check, lint, phone and desktop width, and one real submit to a local API.
- **Escalate:** a fact is missing, or the API does not return what the screen needs.
