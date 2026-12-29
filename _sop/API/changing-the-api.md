# Changing the API

Facts and patterns: [`../../context/API/api-overview.md`](../../context/API/api-overview.md).

## Add a route

Copy the closest route. `package` is the fullest example.

1. **Schema:** add the Joi schema and types in `dto/`. Give strings the same maximum length as the model.
2. **Message:** add the response text to `constants/responseMessages.ts`.
3. **Handler:** add it to the controller, inside `asyncHandler`. Check an id with `Types.ObjectId.isValid`. Build the response field by field; do not return the whole document.
4. **Route:** decide whether it is public or protected, and place it on the right side of `router.use(authenticateUser, …)`. Put named paths before `/:id`. Mount a new router in `routes/v1/v1.routes.ts`.
5. **API docs:** add the route to `paths` in `openapi/spec.ts`, and its body to `requestBodies` with a made-up example. `pnpm test` fails until you do.

If the person did not say who may use the route, use `admin` and say so.

## Add a field

A field is dropped silently if one of these is missed:

1. `types/`: the interface
2. `models/`: the schema. Make it optional or give it a default, because existing records lack it
3. `dto/`: the create schema, the update schema and the response type
4. The controller: the response builder, and `.select(…)` in list queries
5. `apps/website/types/` and the page, if the site shows it

In the API docs, a field of a request or a full record appears by itself. Add it to the list items in `openapi/spec.ts` by hand.

## Change or remove something callers use

Adding is safe. Renaming, removing, retyping or tightening is a **breaking change**.

1. Find every caller: `apps/website/lib/`, `apps/website/app/actions/`, `apps/website/types/`, and `apps/crm` once it exists.
2. Add the new form beside the old one. Move the callers. Remove the old one in a later release.
3. If that is not possible, change the API and all callers together and release them together: [`../RELEASE/releasing.md`](../RELEASE/releasing.md).

## Check

1. `pnpm typecheck` and `pnpm lint`.
2. If `apps/api/tests/api.test.js` exists, add a test there and run `pnpm test`. It empties the `fctrips-test` database.
3. Call the route with valid input, invalid input (400), and an unknown id (404).
4. For a protected route, also call it with no token (401) and as a user who is not allowed (403).
5. Update [`../../docs/api/endpoints.md`](../../docs/api/endpoints.md). For a new field or index, also update [`../../docs/architecture/data-model.md`](../../docs/architecture/data-model.md).
