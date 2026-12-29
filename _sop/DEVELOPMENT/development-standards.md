# Development standards

What the existing code does, or should do from now on. Follow the file you are in when it differs, and do not restyle old code.

| Topic | Rule |
| --- | --- |
| TypeScript | Strict. No new `any`; use `unknown` and narrow it. Types for API data live in `types/` and `dto/` |
| Names | `camelCase` values, `PascalCase` components and types. API enums start with `E`, interfaces with `I` |
| API files | `<singular>.<kind>.ts`, such as `package.controller.ts` |
| Website files | Component files `PascalCase.tsx`, shadcn files in `components/ui/` `lowercase.tsx`, route folders `kebab-case` |
| Errors, API | `next(new AppError(message, status))` inside `asyncHandler`. Never swallow an error that means lost data |
| Errors, website | Show the visitor a plain message. Never show success before the API confirms |
| Logging | `logger` with a `LogEventsKey`. Ids, not personal data. No `console.log` |
| Validation | Joi in the API is the real check. Zod in the website mirrors its limits |
| Await | Await every promise, or handle its error on purpose. `user.save()` in `verification` is not awaited today |
| Comments | Say why, not what. Do not add commented-out code |
| Dependencies | Ask first. Say what it replaces and why existing code cannot do it. Use pnpm: `pnpm --filter @fctrips/api add <name>`, or `@fctrips/website`. List every package the code imports |
| API version | Add to `/api/v1`. See [`../../docs/api/api-conventions.md`](../../docs/api/api-conventions.md) |
| Stored data | Scripts with a preview. See [`../DATABASE/changing-the-database.md`](../DATABASE/changing-the-database.md) |

## Git and review

The project folder is **not a git repository today**, so there is no history to go back to. Keep a copy before a large change. Once it is one:

- One change per branch and commit. Say what and why in the message.
- Never commit `.env` files, `logs/`, `dist/` or `node_modules/`. Take the passwords out of the three files named in `AGENT.md` **before the first commit**, because history keeps them.
- A reviewer checks, in this order: is it correct, is it secure, does it break a caller, is it tested, are the documents right. Style comes last.
