# Releasing

Only Mukesh, or someone Mukesh asks, releases to the live server. An agent prepares the change and the steps. The server layout: [`../../docs/deployment/deployment-architecture.md`](../../docs/deployment/deployment-architecture.md).

## Before

1. In each changed app: `pnpm typecheck`, `pnpm lint`, `pnpm build`. Run `pnpm test` in `apps/api` if it exists.
2. List what changes on the server: code, environment variables, database scripts, Nginx, PM2.
3. Back up the database if a script will run. Keep a copy of the current app folder, so that you can go back.
4. Run `scripts/server-check.sh` on the server. It only reads, and shows the PM2 names, folders, ports and versions.
5. The apps need **Node 24 or newer**. The server had 24.14.0 on 29 December 2026, which works. Other sites use it too, so do not change it. Install pnpm for this user only: `npm install -g --prefix ~/tools pnpm@11.5.0`, then put `~/tools/bin` in `PATH`.

## Order

Build the new release beside the running one, then switch. This was rehearsed on 29 December 2026 on a copy: the switch took about a second.

1. **Database additions** that the old code can ignore.
2. **Code.** Copy the whole project to one new folder on the server, `releases/<date>`: the main folder's `package.json`, `ecosystem.fctrips.config.js`, `pnpm-lock.yaml` and `pnpm-workspace.yaml`, `apps/`, `docs/database/` and `scripts/`. Leave out `node_modules`, `.next`, `dist`, `logs` and `private-files`. `scripts/keep-settings.sh` writes the running apps' settings to `shared/`. Link each app's `.env` to its file there. In the main folder run `pnpm install --frozen-lockfile --prod=false`: the build needs the development packages.
3. **Build.** `pnpm --filter @fctrips/api build`, then `pnpm --filter @fctrips/website build`. An API must be running, or the website build stops at `/blog`: the old one will do.
4. **Switch.** `pm2 stop` the old FCTRIPS processes by name, which frees ports 4100 and 4101. Then `pm2 start ecosystem.fctrips.config.js` in the new folder. That file names only the FCTRIPS apps. Check `GET /api/v1/config`, then `pm2 save`.
5. **Database removals**, in a later release.

An index that the old API models would create again is dropped **after** the new API is live. The fixes of 23 December 2026 are such a case: follow [`../../docs/database/migration-history.md`](../../docs/database/migration-history.md).

## After

1. Open the home page, a blog post, a package page and `/tradefair`.
2. Send one enquiry marked TEST, and see the email arrive. Tell Mukesh, so that it is removed.
3. Update "State" in [`../../docs/traceability.md`](../../docs/traceability.md), and the dates in `migration-history.md`.

## Go back

`pm2 stop` the new processes and `pm2 start` the old ones, which stay in PM2 until the release has proved itself. The 2025 API runs on the changed database, but creates its old slug indexes again, so repeat the database step at the next try. If a script changed data, decide first whether the old code can read the new data. Restoring a backup loses every enquiry since it was made, so that is Mukesh's decision.

## Breaking change

If the API and website must change together, release the API with **both** forms, then the website, then remove the old form later. If that is impossible, plan a short time when enquiries may fail, and ask Mukesh to pick it.
