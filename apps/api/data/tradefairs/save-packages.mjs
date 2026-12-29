// Creates the packages in packages.json, or updates the ones it created before.
// Adds and publishes the China destination first, if the server has none.
// Run it again after every edit of packages.json. New packages are drafts. Add
// --publish with slugs to publish them; the API refuses an incomplete one and
// says what is missing. A package that is already published stays published.
//
//   API=http://localhost:4101 ADMIN_EMAIL=... ADMIN_PASSWORD=... node save-packages.mjs
//   ... node save-packages.mjs --publish canton-fair,appp-expo
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const {
  API = "http://localhost:4101",
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
} = process.env;
const flag = process.argv.indexOf("--publish");
const publish = flag < 0 ? [] : (process.argv[flag + 1] ?? "").split(",");
const file = (name) => new URL(name, import.meta.url);
const packages = JSON.parse(readFileSync(file("packages.json"), "utf8"));

const unknown = publish.filter(
  (slug) => !packages.some((pkg) => pkg.slug === slug),
);
if (unknown.length) {
  console.error(
    `Not in packages.json: ${unknown.join(", ") || "(no slug given)"}`,
  );
  process.exit(1);
}

// Remembers which package on this server belongs to which slug. Not .json,
// because `pnpm dev:api` restarts when a .json file changes.
const idsFile = file(`ids.${new URL(API).host.replace(":", "-")}.txt`);
const ids = existsSync(idsFile)
  ? JSON.parse(readFileSync(idsFile, "utf8"))
  : {};

const call = async (method, path, body, token) => {
  const res = await fetch(`${API}/api/v1${path}`, {
    method,
    headers: {
      "content-type": "application/json",
      ...(token && { authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  return {
    ok: res.ok,
    status: res.status,
    message: json.message,
    data: json.data,
    res,
  };
};

const stop = (message) => {
  console.error(message);
  process.exit(1);
};

const login = await call("POST", "/login", {
  email: ADMIN_EMAIL,
  password: ADMIN_PASSWORD,
});
if (!login.ok) stop(`Login failed: ${login.message}`);
const token = login.res.headers
  .getSetCookie()
  .find((cookie) => cookie.startsWith("accessToken="))
  ?.split(";")[0]
  .slice("accessToken=".length);

const destinations = await call("GET", "/destination?limit=50");
let china = destinations.data?.result?.find(({ slug }) => slug === "china");
if (!china) {
  const source = file("../destination-data/china.destination.json");
  const created = await call(
    "POST",
    "/destination",
    { ...JSON.parse(readFileSync(source, "utf8")), status: "published" },
    token,
  );
  if (!created.ok) stop(`China destination not created: ${created.message}`);
  china = created.data;
  console.log("Created destination china: published");
}

for (const pkg of packages) {
  const id = ids[pkg.slug];
  const { status, ...details } = pkg;
  const body = { ...details, destination: china._id };
  if (publish.includes(pkg.slug)) body.status = "published";
  else if (!id) body.status = status;
  const saved = id
    ? await call("PUT", `/package/${id}`, body, token)
    : await call("POST", "/package", body, token);
  if (saved.ok) {
    ids[pkg.slug] = saved.data._id;
    writeFileSync(idsFile, JSON.stringify(ids, null, 2) + "\n");
    console.log(
      `${id ? "Updated" : "Created"} ${pkg.slug}: ${saved.data.status}`,
    );
  } else {
    console.error(`FAILED  ${pkg.slug}: ${saved.message}`);
    process.exitCode = 1;
  }
}
