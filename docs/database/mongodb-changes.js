// FCTRIPS MongoDB changes. PROPOSED: not run on any FCTRIPS server.
// Take a backup first. Preview:  mongosh "$DATABASE_URL" mongodb-changes.js
// Apply:  APPLY=1 mongosh "$DATABASE_URL" mongodb-changes.js
// Safe to run again. Deploy the corrected models first, or Mongoose recreates the old indexes.
const APPLY = process.env.APPLY === "1";
const step = (label, fn) => { print((APPLY ? "RUN   " : "WOULD ") + label); if (APPLY) fn(); };

// 1. Remove the unique rules that block drafts and slug reuse.
const drop = (coll, key) => {
  const hit = db.getCollection(coll).getIndexes().find((i) => i.unique && i.name !== "slug_live" && EJSON.stringify(i.key) === EJSON.stringify(key));
  if (hit) step(`drop unique index ${coll}.${hit.name}`, () => db.getCollection(coll).dropIndex(hit.name));
};
drop("packages", { status: 1, isDeleted: 1, publishedAt: -1 });
for (const c of ["packages", "destinations", "posts"]) {
  drop(c, { slug: 1 });
  drop(c, { slug: 1, isDeleted: 1 });
}

// 2. Repair data left by the old code.
const badImages = { images: { $type: "object", $not: { $type: "array" } } };
const n1 = db.packages.countDocuments(badImages);
if (n1) step(`set images to [] on ${n1} packages`, () => db.packages.updateMany(badImages, { $set: { images: [] } }));
for (const c of ["packages", "destinations", "posts"]) {
  const undated = { status: "published", publishedAt: null };
  const n = db.getCollection(c).countDocuments(undated);
  if (n) step(`set publishedAt from createdAt on ${n} ${c}`, () =>
    db.getCollection(c).updateMany(undated, [{ $set: { publishedAt: "$createdAt" } }]));
}

// 3. New indexes. A slug is unique only among items that are not deleted.
// An index with the same key is left alone: MongoDB refuses a second one under another name.
const add = (coll, key, opts) => {
  const same = db.getCollection(coll).getIndexes().some((i) => i.name === opts.name || EJSON.stringify(i.key) === EJSON.stringify(key));
  if (!same) step(`index ${coll}.${opts.name}`, () => db.getCollection(coll).createIndex(key, opts));
};
for (const c of ["packages", "destinations", "posts"]) {
  add(c, { slug: 1 }, { name: "slug_live", unique: true, partialFilterExpression: { isDeleted: false } });
  add(c, { status: 1, isDeleted: 1, publishedAt: -1 }, { name: "public_list" });
}
add("packages", { title: "text", excerpt: "text", content: "text" }, { name: "package_search" });
add("packages", { "tradeFair.endsOn": 1 }, { name: "trade_fair_dates", partialFilterExpression: { "tradeFair.endsOn": { $exists: true } } });
add("packages", { previousSlugs: 1 }, { name: "previous_slugs" });
add("leads", { isDeleted: 1, status: 1, createdAt: -1 }, { name: "lead_board" });
add("leads", { assigned: 1, status: 1 }, { name: "lead_assignee" });
add("leads", { nextFollowUpAt: 1 }, { name: "lead_follow_up", partialFilterExpression: { nextFollowUpAt: { $exists: true } } });
add("leads", { "phone.internationalNumber": 1 }, { name: "lead_phone" });
add("leads", { email: 1 }, { name: "lead_email" });
