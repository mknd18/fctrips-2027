// Copies the published packages of the live site into the API on your own
// computer. Reads the live site only through its public API and never writes to
// it. Adds the tags and destinations a package needs, if they are missing. A
// package, tag or destination that is already there is left as it is, so it is
// safe to run again. Trade fairs are skipped: ../tradefairs/save-packages.mjs.
//
//   ADMIN_EMAIL=... ADMIN_PASSWORD=... node copy-live-packages.mjs
const {
  FROM = "https://api.fctrips.com",
  API = "http://localhost:4101",
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
} = process.env;

const stop = (message) => {
  console.error(message);
  process.exit(1);
};
if (!["localhost", "127.0.0.1"].includes(new URL(API).hostname)) {
  stop(`API must be on this computer, not ${API}`);
}

const call = async (host, method, path, body, token) => {
  const res = await fetch(`${host}/api/v1${path}`, {
    method,
    headers: {
      "content-type": "application/json",
      ...(token && { authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  }).catch((error) => stop(`Cannot reach ${host}: ${error.message}`));
  const json = await res.json().catch(() => ({}));
  const details = json.errors ?? json.error;
  return {
    ok: res.ok,
    status: res.status,
    data: json.data,
    message: `${json.message}${details ? ` ${JSON.stringify(details)}` : ""}`,
    res,
  };
};
const read = async (path) => {
  const { ok, status, data } = await call(FROM, "GET", path);
  if (!ok) stop(`${FROM}/api/v1${path} answered ${status}`);
  return data;
};

const login = await call(API, "POST", "/login", {
  email: ADMIN_EMAIL,
  password: ADMIN_PASSWORD,
});
if (!login.ok) stop(`Login failed: ${login.message}`);
const token = login.res.headers
  .getSetCookie()
  .find((cookie) => cookie.startsWith("accessToken="))
  ?.split(";")[0]
  .slice("accessToken=".length);

const create = async (kind, path, name, body) => {
  const made = await call(API, "POST", path, body, token);
  if (!made.ok) throw new Error(`${kind} ${name}: ${made.message}`);
  console.log(`Created ${kind} ${name}`);
  return made.data._id;
};
const local = async (path) => {
  const found = await call(API, "GET", path);
  if (!found.ok) stop(`${API}/api/v1${path} answered ${found.status}`);
  return new Map(found.data.result.map((item) => [item.slug, item._id]));
};

// Drops the ids and fields that belong to the live database
const clean = (value) => {
  if (Array.isArray(value)) return value.map(clean);
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key, item]) => key !== "_id" && item !== null)
      .map(([key, item]) => [key, clean(item)]),
  );
};
const content = ({
  author,
  tags,
  createdAt,
  updatedAt,
  publishedAt,
  ...rest
}) => clean(rest);

const liveTags = (await read("/tag?limit=500")).result;
const tags = await local("/tag?limit=500");
const destinations = await local("/destination?limit=50");
const packages = await local("/package/list");

const tagIds = async (used = []) => {
  const ids = [];
  for (const { slug } of used) {
    if (!tags.has(slug)) {
      const {
        name,
        description,
        type,
        featuredImage,
        seoTitle,
        seoDescription,
      } = liveTags.find((tag) => tag.slug === slug);
      tags.set(
        slug,
        await create("tag", "/tag", slug, {
          ...clean({
            name,
            description,
            type,
            featuredImage,
            seoTitle,
            seoDescription,
          }),
        }),
      );
    }
    ids.push(tags.get(slug));
  }
  return ids;
};

const destinationId = async (slug) => {
  if (!destinations.has(slug)) {
    const live = await read(`/destination/slug/${slug}`);
    const { slug: _slug, ...body } = content(live);
    destinations.set(
      slug,
      await create("destination", "/destination", slug, {
        ...body,
        tags: await tagIds(live.tags),
      }),
    );
  }
  return destinations.get(slug);
};

// Oldest first, so that they keep the order of the live site
const live = [];
for (const { slug } of (await read("/package/list")).result) {
  live.push(await read(`/package/slug/${slug}`));
}
live.sort((a, b) => String(a.publishedAt).localeCompare(String(b.publishedAt)));

for (const pkg of live) {
  if (pkg.packageCategory.name === "tradefair") continue;
  if (packages.has(pkg.slug)) {
    console.log(`Already there: ${pkg.slug}`);
    continue;
  }
  try {
    await create("package", "/package", pkg.slug, {
      ...content(pkg),
      destination: await destinationId(pkg.destination.slug),
      tags: await tagIds(pkg.tags),
    });
  } catch (error) {
    console.error(`FAILED  ${error.message}`);
    process.exitCode = 1;
  }
}
