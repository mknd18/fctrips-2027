// Checks the project documents. Run from anywhere: node scripts/check-docs.mjs
// Finds broken links and paths, missing files, thick adapters and long context files.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const report = (file, text) => problems.push(`${relative(root, file)}: ${text}`);

const walk = (path) => {
  if (!existsSync(path)) return [];
  if (statSync(path).isFile()) return path.endsWith(".md") ? [path] : [];
  return readdirSync(path).flatMap((name) => walk(join(path, name)));
};
const at = (path) => join(root, path);
const read = (path) => readFileSync(path, "utf8");
const lines = (path) => read(path).trimEnd().split("\n").length;

const required = [
  "AGENT.md", "AGENTS.md", "CLAUDE.md", "README.md",
  "context/README.md", "docs/README.md", "_sop/README.md", "_agents/README.md",
  "docs/decisions/README.md", "docs/traceability.md",
  "docs/requirements/open-questions.md", "docs/requirements/source-review.md",
];
for (const path of required) if (!existsSync(at(path))) problems.push(`${path}: missing`);

const roots = ["AGENT.md", "AGENTS.md", "CLAUDE.md", "README.md", "context", "docs", "_sop", "_agents", "_templates",
  ".claude/skills", "apps/api/CLAUDE.md", "apps/api/README.md", "apps/website/CLAUDE.md", "apps/website/README.md"];
const files = roots.flatMap((path) => walk(at(path)));

for (const file of files) {
  const text = read(file);
  if (!text.trim()) report(file, "empty");

  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    if (!existsSync(resolve(dirname(file), target.split("#")[0]))) report(file, `broken link ${target}`);
  }
  for (const [, target] of text.matchAll(/^@(\S+)$/gm)) {
    if (!existsSync(resolve(dirname(file), target))) report(file, `broken import ${target}`);
  }
  // Document paths written as code, such as `docs/api/endpoints.md`.
  for (const [, target] of text.matchAll(/`((?:context|docs|_sop|_agents|_templates|scripts)\/[\w./-]+\.\w+)`/g)) {
    if (!existsSync(at(target))) report(file, `missing file ${target}`);
  }
  // A connection string with a password in it.
  if (/\w+:\/\/[^\s:/@<]+:[^\s@<]+@/.test(text)) report(file, "looks like a connection string with a password");
}

// Entry files load in every session, so they stay short.
const limits = [["AGENT.md", 130], ["CLAUDE.md", 30], ["AGENTS.md", 20]];
for (const [path, max] of limits) {
  if (existsSync(at(path)) && lines(at(path)) > max) problems.push(`${path}: over ${max} lines`);
}
for (const file of walk(at("context"))) if (lines(file) > 95) report(file, "over 95 lines, move detail to docs/");
for (const file of walk(at(".claude/skills"))) {
  if (lines(file) > 15) report(file, "wrapper is too long, move the content to _agents/ or _sop/");
}

// Every item appears in its map.
const listed = (folder, index) => {
  if (!existsSync(at(index))) return;
  const map = read(at(index));
  for (const file of walk(at(folder))) {
    const name = file.split(/[\\/]/).pop();
    if (name !== "README.md" && !map.includes(name)) report(file, `not listed in ${index}`);
  }
};
listed("docs/decisions", "docs/decisions/README.md");
listed("_sop", "_sop/README.md");
listed("_agents", "_agents/README.md");

if (problems.length) {
  console.error(`${problems.length} problem(s):\n${problems.map((p) => `- ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`OK: ${files.length} files checked.`);
