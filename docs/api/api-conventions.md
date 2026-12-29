---
id: DOC-API-CONVENTIONS
status: Today verified from code; Target proposed
load_when: [calling the API; choosing a status code, path or response shape]
verified: 2026-12-23
---

# API Conventions

## Response shape

Success (`utils/httpResponse.ts`):

```json
{ "succcess": true, "statusCode": 200, "message": "...", "data": {} }
```

`succcess` really has three c's. Do not rename it without changing the website types in the same release.

Error (`utils/createHttpError.ts`):

```json
{ "success": false, "statusCode": 400, "message": "...", "data": null, "timestamp": "..." }
```

- Field errors are collected but never returned, so a client sees only "Validation error".
- Outside `ENV=production`, responses also carry `request`, and errors carry `trace`.

| Status | When |
| --- | --- |
| 400 | Joi failure on content, leads and newsletter; bad id; wrong login |
| 401 / 403 | No or bad token / wrong role, blocked user. Registering an email that exists also gives 403 |
| 404 | Not found or soft-deleted |
| 409 | Category or tag name, or package slug, exists |
| 422 | Mongoose validation; Joi failure on register and forgot password |
| 500 | Everything else today, including duplicate titles, names and emails caught only by MongoDB |

## Lists

| Style | Used by | Parameters |
| --- | --- | --- |
| Cursor | blog, package, destination | `cursor` (the last `publishedAt`), `limit` (default 10, max 50) |
| Page | category, tag | `page`, `limit` (default 10, **no maximum**), `type` |

Cursor lists return `{result, pagination, nextCursor, hasMore}`. `pagination.page` is always 1; ignore it. There is no admin list: drafts and archived items cannot be listed by any route.

## Naming and versioning

- Paths are singular nouns: `/package`, `/destination`, `/enquiry`. Follow that for new routes.
- `PUT` updates, and accepts part of a record. There is no `PATCH`.
- JSON fields are `camelCase`. Dates are ISO 8601 in UTC. Money is a number with a currency code.
- **Within `/api/v1`, only add.** Removing, renaming, retyping or tightening something a caller uses is a breaking change: change every caller in the same release. Start `/api/v2` only when an outside caller exists that you cannot change, and record that as a decision.

## Target (proposed)

- Send `success` beside `succcess`, move clients over, then drop the misspelling.
- Return field errors as `errors: [{field, message}]`, with stable codes such as `LEAD_NOT_FOUND`.
- 409 for a version conflict, a duplicate, or a status move that is not allowed.
- Accept an `Idempotency-Key` header on `POST /enquiry`.
