import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { loadSources } from "./official-wapi-source.mjs";
import { inventory, differences } from "./compare-wapi-versions.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const sort = value => Array.isArray(value) ? value.map(sort) : value && typeof value === "object"
  ? Object.fromEntries(Object.keys(value).sort().map(key => [key, sort(value[key])])) : value;
export const serialize = value => `${JSON.stringify(sort(value), null, 2)}\n`;
const text = html => html.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/¶/g, "").replace(/\s+/g, " ").trim();

// Deliberately bounded Sphinx extractor. The active generator is not import-safe.
// Preserve metadata text rather than infer types, defaults, enum values or flags.
export function sections(html) {
  const stack = [], result = [];
  for (const match of html.matchAll(/<\/?section\b[^>]*>/gi)) {
    if (!match[0].startsWith("</")) stack.push({ id: /\bid="([^"]+)"/.exec(match[0])?.[1], start: match.index });
    else {
      const entry = stack.pop();
      if (entry) result.push({ ...entry, html: html.slice(entry.start, match.index + match[0].length) });
    }
  }
  return result.sort((a, b) => a.start - b.start);
}

export function extractObject(html) {
  const heading = /<h1\b[^>]*>([\s\S]*?)<\/h1>/i.exec(html);
  const name = heading && /^([a-z0-9_:]+)\s*:/.exec(text(heading[1]))?.[1];
  if (!name) return { status: "unparsed", reason: "No recognized object h1", fields: null, functions: null };
  const all = sections(html), fields = {};
  const groups = ["fields", "search-only-fields", "delete-arguments"];
  const coverage = {};
  for (const group of groups) {
    const container = all.find(s => s.id === group);
    if (!container) { coverage[group] = "not-present"; continue; }
    const children = sections(container.html).filter(s => /<h3\b/.test(s.html) && !/<h2\b/.test(s.html));
    coverage[group] = children.length ? "parsed" : "unparsed-or-empty";
    for (const child of children) {
      const label = text(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i.exec(child.html)?.[1] || "");
      if (!label) continue;
      const metadata = {};
      const markers = [...child.html.matchAll(/<p><strong>(Type|Create|Search|Notes)<\/strong><\/p>/gi)];
      for (let i = 0; i < markers.length; i++) {
        metadata[markers[i][1].toLowerCase()] = text(child.html.slice(markers[i].index + markers[i][0].length,
          markers[i + 1]?.index ?? child.html.length));
      }
      fields[`${group}:${label}`] = { anchor: child.id, ...metadata,
        enumStatus: "not-semantically-parsed; enum tables retained in type text", excerpt: text(child.html) };
    }
  }
  const functionSections = all.filter(s => /function/i.test(s.id || "") && /<h2\b/.test(s.html));
  return { name, status: coverage.fields === "parsed" ? "parsed" : "partial", coverage, fields,
    functions: functionSections.length ? functionSections.map(s => ({ anchor: s.id, text: text(s.html) })) : null,
    functionStatus: functionSections.length ? "section-text-only" : "not-present-or-unparsed",
    optionsStatus: "Create/Search/Notes text only; no inferred constraints" };
}

export async function readSnapshot(directory) {
  const files = [], objects = {}, gaps = [], versions = [], structureEvidence = [];
  async function visit(relative = "") {
    let entries;
    try { entries = await fs.readdir(path.join(directory, relative), { withFileTypes: true }); }
    catch (error) { if (error.code === "ENOENT") { gaps.push({ path: relative || ".", status: "missing" }); return; } throw error; }
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name, "en"))) {
      const rel = path.posix.join(relative, entry.name);
      if (entry.isDirectory()) { await visit(rel); continue; }
      if (!entry.isFile()) { gaps.push({ path: rel, status: "not-regular-file" }); continue; }
      const bytes = await fs.readFile(path.join(directory, rel));
      files.push({ path: rel, bytes: bytes.length, sha256: hash(bytes) });
      if (!rel.endsWith(".html")) continue;
      const html = bytes.toString("utf8");
      if (rel === "additional/structs.html") {
        for (const section of sections(html)) {
          if (/<h1\b[^>]*>[\s\S]*?threatprotection[:.]statinfo/i.test(section.html.slice(0, 1500)))
            structureEvidence.push({ path: `${rel}#${section.id}`, excerpt: text(section.html),
              status: "documentation-only; count types require review" });
        }
      }
      if (rel === "index.html") for (const version of new Set([...html.matchAll(/Infoblox WAPI ([0-9.]+) documentation/g)].map(m => m[1])))
        versions.push({ path: rel, version, excerpt: `Infoblox WAPI ${version} documentation` });
      if (!rel.startsWith("objects/")) continue;
      const object = extractObject(html);
      if (!object.name) gaps.push({ path: rel, ...object });
      else if (objects[object.name]) gaps.push({ path: rel, status: "duplicate-object", name: object.name });
      else objects[object.name] = { path: rel, ...object, sha256: hash(bytes),
        normalizedObjectTextSha256: hash(text(sections(html)[0]?.html || html).replace(/Infoblox WAPI [0-9.]+ documentation/g, "Infoblox WAPI VERSION documentation")) };
    }
  }
  await visit();
  return { versions, files, objects, gaps, structureEvidence,
    gapsScope: "File availability and object heading inventory only; zero gaps does not imply semantic metadata parsing completeness.",
    inventoryStatus: gaps.length ? "partial-see-gaps" : "parsed-object-h1-inventory" };
}

export function compareFields(before, after) {
  if (!before || !after || before.status !== "parsed" || after.status !== "parsed")
    return { status: "not-compared", beforeStatus: before?.status ?? "absent", afterStatus: after?.status ?? "absent" };
  return { status: "parsed-text-comparison", fields: differences(before.fields, after.fields),
    functions: before.functions && after.functions ? differences({ sections: before.functions }, { sections: after.functions })
      : { status: "not-compared", reason: "function section absent or unparsed" } };
}
const setDiff = (before, after) => ({ added: after.filter(n => !before.includes(n)).sort(), removed: before.filter(n => !after.includes(n)).sort() });

export async function assess({ beforeDir, afterDir, official }) {
  const before = await readSnapshot(beforeDir), after = await readSnapshot(afterDir);
  const officialObjects = {}, evidence = [];
  const targets = (object, field) => (object === "sharednetwork" && field === "networks") ||
    (object === "record:host" && ["ipv4addrs", "ipv6addrs"].includes(field)) ||
    (object === "authpolicy" && field === "auth_services") ||
    (object === "network" && /vlan/i.test(field)) || (/threatprotection.*statistic/.test(object) && /count/i.test(field));
  for (const source of official.sources) {
    const parsed = inventory(source.document, source.lock.category);
    if (JSON.stringify([...new Set(Object.values(parsed.objects).map(e => e.object))].sort()) !== JSON.stringify(source.index.objects))
      throw new Error(`${source.lock.category}: comparison inventory differs from pinned source index`);
    for (const entry of Object.values(parsed.objects)) {
      (officialObjects[entry.object] ||= []).push(entry);
    }
    function walk(node, pointer, object = "") {
      if (!node || typeof node !== "object") return;
      for (const [key, value] of Object.entries(node)) {
        const next = `${pointer}/${key.replace(/~/g, "~0").replace(/\//g, "~1")}`;
        const schemaName = pointer === "#/components/schemas" ? key : object;
        const candidates = Object.keys(officialObjects).filter(n => schemaName.toLowerCase().replace(/[^a-z0-9]/g, "").includes(n.replace(/[^a-z0-9]/g, "")));
        if (pointer === "#/components/schemas" && /threatprotection.*stat/i.test(key) ||
            pointer.endsWith("/properties") && candidates.some(n => targets(n, key)) ||
            key === "enum" && (pointer.includes("/items") || node.type === "array")) {
          evidence.push({ category: source.lock.category, pointer: next, schema: schemaName,
            status: key === "enum" ? "enum-location-evidence; no-validity-conclusion" : "unresolved-review-required",
            schemaExcerpt: value, sourceSha256: source.lock.sha256,
            ...(key === "enum" ? { enumClassification: Array.isArray(value) && value.some(v => v !== "" && v !== null)
              ? pointer.endsWith("/items") ? "item-enum-not-a-parent-mismatch"
                : "nonempty-enum-at-array-schema; review-exact-location-and-values"
              : "empty-or-placeholder; not-assumed-constraint" } : {}) });
        }
        walk(value, next, schemaName);
      }
    }
    walk(source.document, "#");
  }
  const names = snapshot => Object.keys(snapshot.objects).sort();
  const oldNames = names(before), newNames = names(after), officialNames = Object.keys(officialObjects).sort();
  const common = oldNames.filter(n => after.objects[n]);
  const changedNormalizedObjectText = common.filter(n => before.objects[n].normalizedObjectTextSha256 !== after.objects[n].normalizedObjectTextSha256);
  const meaningfulMetadataChanges = {};
  for (const name of common) {
    const a = before.objects[name], b = after.objects[name];
    if (a.status !== "parsed" || b.status !== "parsed") continue;
    const metadata = entry => Object.fromEntries(Object.entries(entry.fields).map(([key, field]) => [key,
      Object.fromEntries(["type", "create", "search", "notes"].filter(k => Object.hasOwn(field, k)).map(k => [k, field[k]]))]));
    const delta = differences(metadata(a), metadata(b));
    if (delta.added.length || delta.removed.length || delta.changed.length) meaningfulMetadataChanges[name] = delta;
  }
  const perObject = {};
  for (const name of [...new Set([...oldNames, ...newNames])].sort()) {
    const actual = after.objects[name], expected = officialObjects[name];
    perObject[name] = { versusOld: compareFields(before.objects[name], actual),
      versusOfficial: !actual || actual.status !== "parsed" || !expected ? { status: "not-compared", reason: "absent object or parse gap" }
        : { status: "field-membership-only; HTML text and OpenAPI constraints are not equivalent",
          contexts: expected.flatMap(entry => Object.entries(entry.schemas).map(([context, schema]) => ({
            category: entry.category, context,
            ...setDiff(Object.keys(schema.fields).filter(f => !/[.[\]]/.test(f)), Object.keys(actual.fields).filter(f => f.startsWith("fields:")).map(f => f.slice(7)))
          }))), attributesStatus: "not-compared; inspect evidence and source schemas",
          functionsStatus: "not-compared", searchStatus: "not-compared; HTML search metadata retained in after.objects" } };
  }
  const applianceEvidence = [];
  for (const [object, entry] of Object.entries(after.objects)) for (const [key, value] of Object.entries(entry.fields || {})) {
    if (targets(object, key.split(":").slice(1).join(":")) || /array|list/i.test(value.type || "") && /enum/i.test(value.type || ""))
      applianceEvidence.push({ object, field: key, path: `${entry.path}#${value.anchor}`, excerpt: value.excerpt, status: "documentation-only; unresolved-review-required" });
  }
  return { formatVersion: 1, scope: "Offline documentation assessment only; no runtime lifecycle or automatic constraint changes.",
    limits: ["Standalone Sphinx section extractor; semantic enums, required tables and constraint equivalence not checked.",
      "Official field membership is context-qualified and top-level only; added/removed are after-appliance versus before-official.",
      "Function sections compared as text only; absent/unrecognized sections are not zero functions."],
    before, after, official: { commit: official.manifest.commit, sources: official.sources.map(s => s.lock), objects: officialNames },
    snapshotComparison: { commonObjects: common.length,
      identicalObjectFiles: common.filter(n => before.objects[n].sha256 === after.objects[n].sha256).length,
      identicalNormalizedObjectText: common.length - changedNormalizedObjectText.length, changedNormalizedObjectText,
      normalization: "Entire outer object section, tags removed and whitespace collapsed; documentation version label normalized only.",
      meaningfulMetadataChanges,
      bfdReview: Object.fromEntries(common.filter(n => /bfd/i.test(n)).map(n => [n, {
        removedFields: Object.keys(before.objects[n].fields || {}).filter(f => !Object.hasOwn(after.objects[n].fields || {}, f)),
        addedFields: Object.keys(after.objects[n].fields || {}).filter(f => !Object.hasOwn(before.objects[n].fields || {}, f)),
        metadataDifferences: meaningfulMetadataChanges[n] ?? null
      }])) },
    objectDifferences: { versusOld: setDiff(oldNames, newNames), versusOfficial: setDiff(officialNames, newNames) },
    candidates: Object.fromEntries(["hsm:safenetgroup", "hsm:thalesgroup", "record:dtclbdn", "request"].map(n => [n,
      { old: oldNames.includes(n), appliance: newNames.includes(n), official: officialNames.includes(n) }])),
    perObject, unresolvedEvidence: { official: evidence, appliance: applianceEvidence } };
}

async function main() {
  const args = process.argv.slice(2), options = {};
  for (let i = 0; i < args.length; i += 2) {
    if (!["--before-dir", "--after-dir", "--output"].includes(args[i]) || !args[i + 1]) throw new Error("usage: compare-appliance-snapshot.mjs [--before-dir DIR] [--after-dir DIR] [--output FILE]");
    options[args[i]] = path.resolve(args[i + 1]);
  }
  const output = options["--output"] || path.join(root, "new/test-results/appliance214-assessment/report.json");
  const allowed = path.join(root, "new/test-results/appliance214-assessment") + path.sep;
  if (!output.startsWith(allowed)) throw new Error("Output must remain under ignored new/test-results/appliance214-assessment/");
  const report = await assess({ beforeDir: options["--before-dir"] || path.join(root, "current/10.113.21.71/wapidoc"),
    afterDir: options["--after-dir"] || path.join(root, "current/10.113.21.86/wapidoc"), official: await loadSources() });
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, serialize(report));
  console.log(`Wrote ${output}; ${Object.keys(report.after.objects).length} appliance objects`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
