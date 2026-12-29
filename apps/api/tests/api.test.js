// API tests. Needs MongoDB and Redis running. Run with: pnpm test
// Uses its own database, which it EMPTIES first. Sends no email.
const TEST_DB =
  process.env.TEST_DATABASE_URL || "mongodb://127.0.0.1:27017/fctrips-test";
if (!/\/[^/?]*test[^/?]*(\?|$)/.test(TEST_DB)) {
  throw new Error("TEST_DATABASE_URL must name a database containing 'test'");
}
Object.assign(process.env, {
  DATABASE_URL: TEST_DB,
  ENV: "production", // Errors as a live visitor sees them
  SERVER_URL: "http://localhost:4101",
  FRONTEND_URL: "http://localhost:4100",
  ACCESS_TOKEN_SECRET: "test-access",
  REFRESH_TOKEN_SECRET: "test-refresh",
  REFRESH_TOKEN_EXPIRY: "1d",
});
require("ts-node/register/transpile-only");

const { test, before, after, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");

// Replace the email queue before the controllers load it
const emails = [];
require("../src/queues/emailQueue").addEmailQueue = async (job) => {
  emails.push(job);
};

const app = require("../src/app").default;
const nodemailer = require("nodemailer");
const sendMail = require("../src/services/email.service").default;
const { enquiryEmailTemplate } = require("../src/utils/emailTemplates");
const { connectDB, disconnectDB } = require("../src/config/db");
const { connectRedis, disconnectRedis } = require("../src/config/redis");
const { generateAccessToken } = require("../src/services/jwt.service");
const User = require("../src/models/user.model").default;
const Package = require("../src/models/package.model").default;
const Destination = require("../src/models/destination.model").default;
const Post = require("../src/models/post.model").default;
const Lead = require("../src/models/lead.model").default;

let server, base, admin, token, china;

async function call(method, path, body, auth) {
  const res = await fetch(base + path, {
    method,
    headers: {
      "content-type": "application/json",
      ...(auth && { authorization: `Bearer ${auth}` }),
    },
    body: body && JSON.stringify(body),
  });
  const json = await res.json().catch(() => null);
  return { status: res.status, message: json?.message, data: json?.data };
}

const newUser = (email, extra = {}) =>
  User.create({
    fullname: "Test User",
    email,
    password: "Passw0rd1",
    phone: {
      isoCode: "IN",
      countryCode: "91",
      internationalNumber: "+919876543210",
    },
    timezone: "Asia/Kolkata",
    accountConfirmation: { status: true, token: "t", code: "123456" },
    consent: true,
    ...extra,
  });

const draft = (title, extra = {}) => ({
  title,
  packageCategory: { name: "tradefair", grouping: "group" },
  destination: String(china._id),
  ...extra,
});

const complete = (title, extra = {}) =>
  draft(title, {
    excerpt: "Short text",
    content: "Long text",
    durationNights: 4,
    itinerary: [{ day: "Day 1", description: "Arrive" }],
    price: { listPrice: 1000 },
    status: "published",
    ...extra,
  });

const create = async (body) => {
  const res = await call("POST", "/package", body, token);
  assert.equal(res.status, 201, res.message);
  return res.data;
};

before(async () => {
  await connectDB();
  await connectRedis();
  await mongoose.connection.dropDatabase();
  await Promise.all(
    [User, Package, Destination, Post, Lead].map((m) => m.syncIndexes()),
  );
  admin = await newUser("admin@example.com", { role: "admin" });
  token = await generateAccessToken({ id: admin.id });
  china = await Destination.create({
    name: "China",
    title: "China",
    excerpt: "x",
    content: "x",
    location: { country: "China", region: "East Asia", city: "Beijing" },
    author: admin._id,
    status: "published",
  });
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1`;
});

beforeEach(async () => {
  emails.length = 0;
  await Promise.all([Package.deleteMany(), Lead.deleteMany()]);
});

after(async () => {
  server?.close();
  await disconnectRedis();
  await disconnectDB();
});

// ---- Packages

test("several incomplete drafts can exist", async () => {
  for (const title of ["One", "Two", "Three"]) {
    assert.equal((await create(draft(title))).status, "draft");
  }
});

test("an incomplete draft cannot be published, and says why", async () => {
  const pkg = await create(draft("Unfinished", { excerpt: "Short" }));
  const res = await call(
    "PUT",
    `/package/${pkg._id}`,
    { status: "published" },
    token,
  );
  assert.equal(res.status, 400);
  assert.match(res.message, /content, durationNights, itinerary/);
  assert.equal((await Package.findById(pkg._id)).status, "draft");
});

test("publishing with PUT sets the publish date, for more than one", async () => {
  for (const title of ["One", "Two"]) {
    const pkg = await create(complete(title, { status: "draft" }));
    assert.equal(pkg.publishedAt, undefined);
    const res = await call(
      "PUT",
      `/package/${pkg._id}`,
      { status: "published" },
      token,
    );
    assert.equal(res.status, 200, res.message);
    assert.ok(res.data.publishedAt);
  }
});

test("a later edit keeps the package published, dated and at its address", async () => {
  const pkg = await create(
    complete("Fair", { slug: "canton-fair", template: "expo" }),
  );
  const res = await call(
    "PUT",
    `/package/${pkg._id}`,
    { title: "New title" },
    token,
  );
  assert.equal(res.status, 200, res.message);
  assert.equal(res.data.title, "New title");
  assert.equal(res.data.status, "published");
  assert.equal(res.data.template, "expo");
  assert.equal(res.data.slug, "canton-fair");
  assert.equal(res.data.publishedAt, pkg.publishedAt);
});

test("package photos are saved, and none gives an empty list", async () => {
  const images = ["/a.jpg", "/b.jpg"];
  assert.deepEqual((await create(complete("A", { images }))).images, images);
  assert.deepEqual((await create(complete("B"))).images, []);
});

test("a record saved by the old code can be read and edited", async () => {
  const pkg = await create(complete("Old"));
  await Package.collection.updateOne(
    { title: "Old" },
    { $set: { images: { types: [] } }, $unset: { publishedAt: 1 } },
  );
  const read = await call("GET", `/package/slug/${pkg.slug}`);
  assert.deepEqual(read.data.images, []);
  const edit = await call(
    "PUT",
    `/package/${pkg._id}`,
    { excerpt: "Edited", images: ["/c.jpg"] },
    token,
  );
  assert.equal(edit.status, 200, edit.message);
  assert.deepEqual(edit.data.images, ["/c.jpg"]);
});

test("a chosen slug is used, and must be free and well formed", async () => {
  const pkg = await create(
    complete("Canton Fair 2027", { slug: "canton-fair" }),
  );
  assert.equal(pkg.slug, "canton-fair");
  const send = (body) => call("POST", "/package", body, token);
  assert.equal((await send(draft("X", { slug: "canton-fair" }))).status, 409);
  assert.equal((await send(draft("X", { slug: "Bad Slug" }))).status, 400);
  const other = await create(draft("Other"));
  const put = await call(
    "PUT",
    `/package/${other._id}`,
    { slug: "canton-fair" },
    token,
  );
  assert.equal(put.status, 409);
  await call("DELETE", `/package/${pkg._id}`, undefined, token);
  await create(draft("Again", { slug: "canton-fair" }));
});

test("category, search and price filters work", async () => {
  await create(complete("Canton Fair", { price: { listPrice: 5000 } }));
  await create(
    complete("Goa Beach", {
      packageCategory: { name: "leisure", grouping: "individual" },
      price: { listPrice: 9000, discountedPrice: 2000 },
    }),
  );
  const titles = async (query) => {
    const res = await call("GET", `/package?${query}`);
    assert.equal(res.status, 200, `${query}: ${res.message}`);
    assert.equal(res.data.pagination.total, res.data.result.length);
    return res.data.result.map((p) => p.title).sort();
  };
  assert.deepEqual(await titles("category=tradefair"), ["Canton Fair"]);
  assert.deepEqual(await titles("search=goa"), ["Goa Beach"]);
  assert.deepEqual(await titles("minPrice=4000"), ["Canton Fair"]);
  assert.deepEqual(await titles("maxPrice=3000"), ["Goa Beach"]);
  assert.deepEqual(await titles("minPrice=1000&maxPrice=6000"), [
    "Canton Fair",
    "Goa Beach",
  ]);
  assert.equal((await titles("minPrice=abc")).length, 2);
});

test("similar packages load", async () => {
  const a = await create(complete("A"));
  await create(complete("B"));
  const res = await call("GET", `/package/similar?packageId=${a._id}`);
  assert.equal(res.status, 200, res.message);
  assert.equal(res.data[0].title, "B");
});

test("trade fair details are saved, checked and listed", async () => {
  const tradeFair = {
    fairName: "Canton Fair",
    startsOn: "2027-04-15",
    endsOn: "2027-04-19",
    city: "Guangzhou",
    country: "China",
    region: "china",
    exhibitorsNote: "25,000+ exhibitors",
  };
  const pkg = await create(complete("Canton Fair", { tradeFair }));
  assert.equal(pkg.tradeFair.startsOn, "2027-04-15T00:00:00.000Z");
  const page = await call("GET", "/package/slug/canton-fair");
  assert.equal(page.data.tradeFair.city, "Guangzhou");
  const list = await call("GET", "/package?category=tradefair");
  assert.equal(list.data.result[0].tradeFair.fairName, "Canton Fair");
  const wrong = await call(
    "POST",
    "/package",
    draft("X", { tradeFair: { ...tradeFair, endsOn: "2027-04-01" } }),
    token,
  );
  assert.equal(wrong.status, 400);
});

test("the slug list has published packages only", async () => {
  await create(complete("Live"));
  await create(draft("Hidden"));
  const { data } = await call("GET", "/package/list");
  assert.deepEqual(
    data.result.map((p) => p.slug),
    ["live"],
  );
  assert.ok(data.result[0].updatedAt);
});

test("publishing a post or destination with PUT sets the publish date", async () => {
  const post = await Post.create({
    title: "Post",
    excerpt: "x",
    content: "x",
    author: admin._id,
  });
  const goa = await Destination.create({
    name: "Goa",
    title: "Goa",
    excerpt: "x",
    content: "x",
    location: { country: "India", region: "West", city: "Panaji" },
    author: admin._id,
  });
  const status = "published";
  await call("PUT", `/blog/${post._id}`, { status }, token);
  await call("PUT", `/destination/${goa._id}`, { status }, token);
  assert.ok((await Post.findById(post._id)).publishedAt);
  assert.ok((await Destination.findById(goa._id)).publishedAt);
});

// ---- Accounts

test("register returns no password hash or code", async () => {
  const res = await call("POST", "/register", {
    fullname: "New User",
    email: "new@example.com",
    phone: "919876543210",
    password: "Passw0rd1",
    consent: true,
  });
  assert.equal(res.status, 201, res.message);
  assert.deepEqual(Object.keys(res.data).sort(), ["email", "fullname", "id"]);
});

test("login refuses blocked and unverified accounts", async () => {
  const password = "Passw0rd1";
  await newUser("ok@example.com");
  await newUser("blocked@example.com", { isBlocked: true });
  await newUser("unverified@example.com", {
    accountConfirmation: { status: false, token: "u", code: "1" },
  });
  const login = async (email, pass = password) =>
    (await call("POST", "/login", { email, password: pass })).status;
  assert.equal(await login("ok@example.com"), 200);
  assert.equal(await login("blocked@example.com"), 403);
  assert.equal(await login("unverified@example.com"), 403);
  assert.equal(await login("blocked@example.com", "Wrong0000"), 400);
});

test("change password needs a login and the old password", async () => {
  const user = await newUser("change@example.com");
  const auth = await generateAccessToken({ id: user.id });
  const body = (oldPassword) => ({
    oldPassword,
    newPassword: "Passw0rd2",
    confirmNewPassword: "Passw0rd2",
  });
  const put = (b, t) => call("PUT", "/change-password", b, t);
  assert.equal((await put(body("Passw0rd1"))).status, 401);
  assert.equal((await put(body("Wrong0000"), auth)).status, 400);
  assert.equal((await put(body("Passw0rd1"), auth)).status, 201);
  const login = await call("POST", "/login", {
    email: "change@example.com",
    password: "Passw0rd2",
  });
  assert.equal(login.status, 200);
});

test("self-identification needs a login and returns name and role", async () => {
  assert.equal((await call("GET", "/self-identification")).status, 401);
  const { data } = await call("GET", "/self-identification", undefined, token);
  assert.equal(data.fullname, "Test User");
  assert.equal(data.role, "admin");
});

// ---- Enquiries

test("a visitor cannot set staff fields on an enquiry", async () => {
  const res = await call("POST", "/enquiry", {
    fullname: "A Visitor",
    email: "visitor@example.com",
    phone: {
      isoCode: "IN",
      countryCode: "+91",
      internationalNumber: "+919876543210",
      nationalNumber: "9876543210",
    },
    message: "Hello",
    assigned: admin.id,
    priority: 5,
    notes: [{ content: "planted" }],
    logs: [{ action: "planted" }],
    status: "won",
  });
  assert.equal(res.status, 201, res.message);
  const lead = await Lead.findOne().lean();
  assert.equal(lead.message, "Hello");
  assert.equal(lead.assigned, undefined);
  assert.notEqual(lead.priority, 5);
  assert.equal(lead.notes?.length ?? 0, 0);
  assert.equal(lead.logs?.length ?? 0, 0);
  assert.equal(lead.status, "new");
  assert.equal(emails.length, 1);
});

const visitor = (extra = {}) => ({
  fullname: "A Visitor",
  email: "visitor@example.com",
  phone: {
    isoCode: "IN",
    countryCode: "+91",
    internationalNumber: "+919876543210",
    nationalNumber: "9876543210",
  },
  ...extra,
});

test("an enquiry without a package is saved and emailed with its message", async () => {
  const res = await call("POST", "/enquiry", visitor({ message: "Call me" }));
  assert.equal(res.status, 201, res.message);
  assert.equal(await Lead.countDocuments(), 1);
  assert.match(emails[0].data.message, /General enquiry/);
  assert.match(emails[0].data.message, /Call me/);
});

test("an enquiry for a package emails its destination and nights", async () => {
  const pkg = await create(complete("Fair"));
  const res = await call("POST", "/enquiry", visitor({ package: pkg._id }));
  assert.equal(res.status, 201, res.message);
  assert.match(emails[0].data.message, /Destination: China/);
  assert.match(emails[0].data.message, /4 Nights/);
});

test("an enquiry accepts IPv6, whole-number locations and no coordinates", async () => {
  for (const geoLocation of [
    { ip: "2401:4900:1c5a::1", city: "Delhi" },
    { ip: "49.36.1.1", loc: "28,77.1" },
    { browserCoordinates: [28.6, 77.1], allowBrowserGeolocation: true },
  ]) {
    const res = await call("POST", "/enquiry", visitor({ geoLocation }));
    assert.equal(res.status, 201, res.message);
  }
});

test("the enquiry email shows what a visitor typed as text, not HTML", () => {
  const { html } = enquiryEmailTemplate({
    ...visitor(),
    mailto: "team@example.com",
    subject: "Enquiry",
    phone: "9876543210",
    message: "<b>Hi</b>\nthere",
    createdAt: new Date("2026-12-23T20:00:00Z"),
  });
  assert.ok(html.includes("&lt;b&gt;Hi&lt;/b&gt;<br>there"));
  assert.match(html, /24 Dec 2026/); // Indian time
});

test("a failed email is reported to the queue, so it is tried again", async (t) => {
  t.mock.method(nodemailer, "createTransport", () => ({
    sendMail: async () => {
      throw new Error("Gmail is down");
    },
  }));
  await assert.rejects(sendMail("a@example.com", "x", "x"), /Gmail is down/);
});

// ---- API docs

const spec = require("../src/openapi/spec").default;
const { requestBodies } = require("../src/openapi/spec");

// "/blog/:id" and "/blog/{id}" both become "/blog/{}"
const shape = (path) => path.replace(/:\w+|\{\w+\}/g, "{}");

// Every route of the app, with whether it needs a login
const listRoutes = (router, prefix = "", mounts = []) => {
  let locked = false;
  return router.stack.flatMap((layer) => {
    if (layer.route) {
      const needsLogin =
        locked ||
        layer.route.stack.some(({ name }) => name === "authenticateUser");
      return Object.keys(layer.route.methods).map((method) => ({
        key: `${method} ${shape(prefix + layer.route.path).replace(/(.)\/$/, "$1")}`,
        needsLogin,
      }));
    }
    if (layer.name === "authenticateUser") locked = true;
    if (!layer.handle.stack) return [];
    const mount = mounts.find((path) => layer.match(path));
    assert.ok(mount, "a router is mounted at an address the docs do not have");
    return listRoutes(
      layer.handle,
      prefix + mount,
      mounts.map((path) => path.slice(mount.length)).filter(Boolean),
    );
  });
};

test("the API docs list every route, and who may call it", () => {
  const groups = Object.keys(spec.paths)
    .map((path) => path.match(/^\/api\/v1(\/\w+)/)?.[1])
    .filter(Boolean);
  const router = require("../src/routes/index.routes").default;
  const routes = listRoutes(router, "", [
    "/api/v1",
    ...new Set(groups.map((group) => `/api/v1${group}`)),
  ]);
  // "/tag/:slug" answers first, so this one is never reached
  const real = routes.filter(({ key }) => key !== "get /api/v1/tag/health");
  const documented = Object.entries(spec.paths).flatMap(([path, item]) =>
    Object.entries(item).map(([method, { security }]) => [
      `${method} ${shape(path)}`,
      security.length > 0,
    ]),
  );
  const access = {};
  // The first route that matches is the one that answers
  for (const { key, needsLogin } of real) access[key] ??= needsLogin;
  assert.deepEqual(Object.fromEntries(documented), access);
});

test("every example in the API docs passes the check of its route", () => {
  for (const [name, { joi, examples }] of Object.entries(requestBodies)) {
    for (const example of Object.values(examples)) {
      assert.equal(joi.validate(example).error, undefined, name);
    }
  }
});

test("the API docs page is off in production, and loads when it is on", async (t) => {
  const origin = base.replace("/api/v1", "");
  assert.equal((await fetch(`${origin}/api/docs/`)).status, 404);

  const docs = require("express")();
  docs.use("/api/docs", require("../src/routes/docs.routes").default);
  const docsServer = docs.listen(0);
  t.after(() => docsServer.close());
  const url = `http://127.0.0.1:${docsServer.address().port}/api/docs`;
  const page = await fetch(url);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /swagger-ui/);
  assert.doesNotMatch(
    page.headers.get("content-security-policy"),
    /upgrade-insecure-requests/,
  );
  const json = await (await fetch(`${url}/openapi.json`)).json();
  assert.equal(json.openapi, "3.0.3");
});
