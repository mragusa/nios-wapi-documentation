import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { loadSources, resolvePointer } from "./official-wapi-source.mjs";
import { bundleSources, serializeBundle } from "./bundle-official-openapi.mjs";

export const MANIFEST = fileURLToPath(new URL("../sources/wapi-2.14.compatibility-overlay.json", import.meta.url));
export const OUTPUT = fileURLToPath(new URL("../test-results/wapi214-preview/openapi.compatibility-preview.json", import.meta.url));
export const hash = value => createHash("sha256").update(typeof value === "string" || Buffer.isBuffer(value) ? value : serializeBundle(value)).digest("hex");
const esc = key => key.replace(/~/g, "~0").replace(/\//g, "~1");
export function walk(node, visit, pointer = "#") {
  if (!node || typeof node !== "object") return;
  visit(node, pointer);
  for (const [key, value] of Object.entries(node)) if (!key.startsWith("x-")) walk(value, visit, `${pointer}/${esc(key)}`);
}
export function classify(node, document) {
  if (node.type !== "array" || !Array.isArray(node.enum) || node.enum.length !== 1 || typeof node.enum[0] !== "string") return null;
  if (node.items?.$ref) {
    const target = resolvePointer(document, node.items.$ref);
    if (target.type === "object" && target.properties) return "object-label";
  }
  if (node.enum[0] === "string" && node.items?.type === "string" &&
      (!Object.hasOwn(node.items, "enum") || isDeepStrictEqual(node.items.enum, ["string"]))) return "string-label";
  return null;
}
// A proof of an enum contradiction only; not a general example validator.
export function enumContradiction(value, schema, document, seen = new Set()) {
  if (!schema || typeof schema !== "object" || seen.has(schema)) return false;
  const next = new Set([...seen, schema]);
  if (schema.$ref) return enumContradiction(value, resolvePointer(document, schema.$ref), document, next);
  if (Array.isArray(schema.enum) && !schema.enum.some(item => isDeepStrictEqual(item, value))) return true;
  if (Array.isArray(value) && schema.type === "array") return value.some(item => enumContradiction(item, schema.items, document, next));
  if (value && typeof value === "object" && !Array.isArray(value)) return Object.entries(value).some(([key, item]) => enumContradiction(item, schema.properties?.[key], document, next));
  return false;
}
const reasons = {
  "object-label": "Scalar reference-name label cannot be a value of an array; referenced object properties retained without changes.",
  "string-label": "Scalar string type label cannot be a value of an array; string item constraints retained without changes.",
  example: "Original example contradicts an enum at its schema or resolved property/item context; no replacement inferred.",
};
function transformed(node, entry) {
  const result = structuredClone(node);
  const key = entry.action === "quarantine-enum" ? "enum" : "example";
  const extension = `x-upstream-invalid-${key}`;
  if (Object.hasOwn(node, extension)) throw new Error(`metadata collision: ${entry.pointer}`);
  result[extension] = { value: result[key], originalPointer: `${entry.pointer}/${key}`, manifestEntry: `${entry.category}:${entry.pointer}:${entry.action}` };
  delete result[key];
  return result;
}
// Explicit one-time manifest authoring utility; never invoked by the preview CLI.
export function proposeManifest(sources) {
  const entries = [], counts = { "object-label": 0, "string-label": 0 };
  for (const source of sources) {
    const { lock, document } = source;
    walk(document, (node, pointer) => {
      const kind = classify(node, document);
      if (kind) {
        counts[kind]++;
        entries.push(makeEntry(lock, pointer, node, "quarantine-enum", kind));
      }
      if (Object.hasOwn(node, "example") && enumContradiction(node.example, node.schema ?? node, document)) {
        entries.push(makeEntry(lock, pointer, node, "quarantine-example", "example"));
      }
    });
  }
  if (counts["object-label"] !== 287 || counts["string-label"] !== 187) throw new Error(`unexpected classification counts: ${JSON.stringify(counts)}`);
  return { version: 1, policy: "Bounded reviewed preview only; ambiguous semantics blocked; no automatic future matching.", hashFormat: "SHA-256 of recursively key-sorted JSON, two-space indent, trailing newline", counts, sources: sources.map(({ lock }) => ({ category: lock.category, url: lock.url, sha256: lock.sha256 })), entries };
}
function makeEntry(lock, pointer, node, action, kind) {
  const entry = { category: lock.category, url: lock.url, sourceSha256: lock.sha256, pointer, beforeSha256: hash(node), action, kind, reason: reasons[kind], reviewStatus: "approved-bounded-policy" };
  entry.afterSha256 = hash(transformed(node, entry));
  return entry;
}
export function applyOverlay(sources, manifest) {
  const locks = sources.map(({ lock }) => ({ category: lock.category, url: lock.url, sha256: lock.sha256 }));
  if (!isDeepStrictEqual(locks, manifest.sources)) throw new Error("source lock mismatch");
  for (const source of sources) {
    if (source.bytes && hash(source.bytes) !== source.lock.sha256) throw new Error("raw source digest mismatch");
    if (source.bytes && !isDeepStrictEqual(JSON.parse(source.bytes), source.document)) throw new Error("source document differs from locked bytes / already transformed");
  }
  const clones = sources.map(source => ({ ...source, document: structuredClone(source.document) }));
  const seen = new Set();
  // Validate every before state before any change (including overlapping schema/example entries).
  if (!isDeepStrictEqual(manifest, proposeManifest(sources))) throw new Error("locked manifest differs from approved bounded inventory");
  for (const entry of manifest.entries) {
    const source = clones.find(s => s.lock.category === entry.category);
    if (!source || entry.url !== source.lock.url || entry.sourceSha256 !== source.lock.sha256) throw new Error("entry source mismatch");
    const id = `${entry.category}:${entry.pointer}:${entry.action}`;
    if (seen.has(id)) throw new Error("duplicate manifest entry");
    seen.add(id);
    const node = resolvePointer(source.document, entry.pointer);
    if (hash(node) !== entry.beforeSha256) throw new Error(`before hash mismatch / already transformed: ${entry.pointer}`);
    if (entry.reviewStatus !== "approved-bounded-policy" || entry.reason !== reasons[entry.kind] ||
        (entry.action === "quarantine-enum" ? classify(node, source.document) !== entry.kind :
          entry.action !== "quarantine-example" || entry.kind !== "example" || !Object.hasOwn(node, "example") || !enumContradiction(node.example, node.schema ?? node, source.document))) throw new Error("unapproved action");
    if (hash(transformed(node, entry)) !== entry.afterSha256) throw new Error("after hash mismatch");
  }
  for (const entry of manifest.entries) {
    const node = resolvePointer(clones.find(s => s.lock.category === entry.category).document, entry.pointer);
    const result = transformed(node, entry);
    for (const key of Object.keys(node)) delete node[key];
    Object.assign(node, result);
  }
  return clones;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length !== 2) throw new Error("usage: overlay-official-openapi.mjs (offline, ignored preview only)");
    const { sources } = await loadSources();
    const bytes = await fs.readFile(MANIFEST);
    const manifest = JSON.parse(bytes);
    if (!isDeepStrictEqual(manifest, proposeManifest(sources))) throw new Error("locked manifest differs from approved bounded inventory");
    const document = bundleSources(applyOverlay(sources, manifest));
    document["x-documentation-note"] = "DERIVED compatibility preview with bounded structural corrections and quarantined enum-invalid examples. Not a lossless contract, equivalence claim, or validation claim; ambiguous field semantics remain unresolved. Examples are not execution instructions.";
    document["x-compatibility-overlay"] = { manifest: "wapi-2.14.compatibility-overlay.json", sha256: hash(bytes) };
    const summary = { structuralFixes: manifest.entries.filter(e => e.action === "quarantine-enum").length, uniqueExamplesQuarantined: manifest.entries.filter(e => e.action === "quarantine-example").length, unresolvedErrors: null, validation: "not run; lint required separately" };
    if (summary.structuralFixes !== 474) throw new Error("unexpected locked structural count");
    await fs.mkdir(path.dirname(OUTPUT), { recursive: true });
    await fs.writeFile(OUTPUT, serializeBundle(document));
    await fs.writeFile(path.join(path.dirname(OUTPUT), "compatibility-summary.json"), `${JSON.stringify(summary, null, 2)}\n`);
    console.log(JSON.stringify(summary));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
