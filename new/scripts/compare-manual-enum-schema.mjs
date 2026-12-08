import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hash, version } from "./inventory-active-search.mjs";
import { serialize } from "./compare-appliance-snapshot.mjs";
import { readSnmpVersionBaseline } from "./snmp-version-baseline.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const inputs = {
  review: "new/sources/wapi-2.13.7.manual-enum-source-review.json",
  impact: "new/sources/wapi-2.13.7.enum-extraction-impact.json",
  contract: "new/src/openapi.json",
};
export const seals = {
  review: "f2ce7120c6e5fdbe8d1c4f37a4d5b3736a61d0296387a6930e35ba44e2af1039",
  impact: "8d1ebd3dbe78ee2b9a8c479ffb11e1cff1e57a38d253a3007de3e336e17b2449",
};
export const output = "new/sources/wapi-2.13.7.manual-enum-schema-comparison.json";
const own = (o, k) => Object.hasOwn(o, k);
const object = o => o !== null && typeof o === "object" && !Array.isArray(o);
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const counts = values => Object.fromEntries([...new Set(values)].sort().map(k => [k, values.filter(v => v === k).length]));

export function resolvePointer(contract, pointer) {
  if (typeof pointer !== "string" || !pointer.startsWith("#/") || /~(?![01])/.test(pointer))
    throw new Error("Invalid pointer escaping");
  const parts = pointer.slice(2).split("/").map(p => p.replace(/~1/g, "/").replace(/~0/g, "~"));
  if (parts.length !== 5 || parts[0] !== "components" || parts[1] !== "schemas" || parts[3] !== "properties")
    throw new Error("Invalid property pointer");
  let node = contract;
  for (const part of parts) {
    if (!object(node) || !own(node, part)) throw new Error(`Missing or malformed pointer node: ${pointer}`);
    node = node[part];
  }
  if (!object(node) || !own(node, "type") || typeof node.type !== "string" ||
      own(node, "enum") && (!Array.isArray(node.enum) || !node.enum.length ||
        node.enum.some(v => v !== null && !["string", "number", "boolean"].includes(typeof v))) ||
      own(node, "format") && typeof node.format !== "string")
    throw new Error(`Malformed schema node: ${pointer}`);
  return node;
}

export function buildComparison({ reviewBytes, impactBytes, contractBytes }, expected = seals) {
  for (const [key, bytes] of [["review", reviewBytes], ["impact", impactBytes]])
    if (hash(bytes) !== expected[key]) throw new Error(`Sealed ${key} SHA mismatch`);
  const review = JSON.parse(reviewBytes), impact = JSON.parse(impactBytes), contract = JSON.parse(contractBytes);
  if (review.version !== version || impact.version !== version || contract.info?.version !== version)
    throw new Error("Version mismatch");
  if (review.provenance?.sealedReport?.sha256 !== hash(impactBytes)) throw new Error("Historical provenance mismatch");
  const historical = new Map(), ids = new Set(), owners = new Map();
  for (const row of impact.occurrences) {
    if (historical.has(row.id)) throw new Error("Duplicate historical source ID");
    historical.set(row.id, row);
    for (const node of row.nodes) {
      if (!owners.has(node.pointer)) owners.set(node.pointer, []);
      owners.get(node.pointer).push(row.id);
    }
  }
  const rows = [];
  for (const source of review.rows) {
    if (ids.has(source.id)) throw new Error("Duplicate review source ID");
    ids.add(source.id);
    const old = historical.get(source.id);
    if (!old || old.classification !== "manual-review" ||
        ["sourceReference", "object", "field", "group"].some(k => source[k] !== old[k]))
      throw new Error("Missing or inconsistent historical source join");
    if (!own(source, "sourceLiteralTexts")) continue;
    const vocabulary = source.sourceLiteralTexts;
    if (!Array.isArray(vocabulary) || !vocabulary.length || vocabulary.some(v => typeof v !== "string" || !v) ||
        new Set(vocabulary).size !== vocabulary.length) throw new Error("Malformed source vocabulary");
    const nodes = old.nodes.map(previous => {
      if (owners.get(previous.pointer).length !== 1) throw new Error(`Ambiguous pointer ownership: ${previous.pointer}`);
      const node = resolvePointer(contract, previous.pointer);
      if (!equal(node.type, previous.observedType) || !equal(node.enum ?? null, previous.observedEnum))
        throw new Error(`Historical cohort type/enum drift: ${previous.pointer}`);
      const sourceOnlyValues = vocabulary.filter(v => !(node.enum || []).includes(v));
      const schemaOnlyValues = (node.enum || []).filter(v => !vocabulary.includes(v));
      const classification = node.type !== "string" ? "non-string-type" :
        !own(node, "enum") ? "missing-enum-restriction" :
        equal(node.enum, vocabulary) ? "exact-ordered" :
        !sourceOnlyValues.length && !schemaOnlyValues.length ? "ordered-only" : "vocabulary-change";
      return { pointer: previous.pointer, observedType: node.type, observedEnum: node.enum ?? null,
        observedFormat: node.format ?? null, classification, sourceOnlyValues, schemaOnlyValues };
    }).sort((a, b) => a.pointer.localeCompare(b.pointer));
    rows.push({ id: source.id, sourceReference: source.sourceReference, object: source.object,
      field: source.field, group: source.group, fieldSectionAnchor: source.fieldSectionAnchor,
      signatureAnchor: source.signatureAnchor, typeBlockSha256: source.typeBlockSha256,
      sourceLiteralTexts: [...vocabulary], projection: nodes.length ? "historical-projected" : "historical-unprojected",
      nodes });
  }
  if (review.rows.length !== [...historical.values()].filter(r => r.classification === "manual-review").length)
    throw new Error("Incomplete historical review join");
  rows.sort((a, b) => a.sourceReference.localeCompare(b.sourceReference) || a.id.localeCompare(b.id));
  const nodes = rows.flatMap(r => r.nodes);
  return {
    formatVersion: 1, version, status: "analysis-only-no-correction-no-runtime-no-write-permission",
    limitations: [
      "Immutable historical occurrence joins are reused, not regenerated or evidence of current generator projection parity.",
      "Current contract nodes are own-property resolved and historical cohort type/enum equality is required; unrelated contract changes are permitted at generation time. The full actual contract SHA makes --check detect artifact drift.",
      "Source strings are not typed enum repairs or wire/runtime proof. Missing enums imply a potential restriction; non-string nodes are never enum-only repairs.",
      "No approval, correction, production import, live access, or permission to write any schema is provided. Unprojected occurrences have no schema comparison; no-clause and unresolved sources are outside this cohort.",
      "Format is recorded, not historically verified. Comparisons do not assess defaults, references, composition, or other schema constraints.",
    ],
    provenance: Object.fromEntries(Object.entries(inputs).map(([key, sourcePath]) => [key, {
      sourcePath, sha256: hash({ review: reviewBytes, impact: impactBytes, contract: contractBytes }[key]),
      role: key === "contract" ? "current-contract-observation" : "sealed-historical-input",
    }])),
    totals: { recognizedSourceOccurrences: rows.length, projectedSourceOccurrences: rows.filter(r => r.nodes.length).length,
      unprojectedSourceOccurrences: rows.filter(r => !r.nodes.length).length,
      unprojectedByGroup: counts(rows.filter(r => !r.nodes.length).map(r => r.group)),
      uniqueNodeContexts: nodes.length, classifications: counts(nodes.map(n => n.classification)),
      contextsWithFormat: nodes.filter(n => n.observedFormat !== null).length },
    rows,
  };
}

async function guard(relative, allowMissing = false) {
  let cursor = root;
  for (const part of ["", ...relative.split("/")]) {
    cursor = path.join(cursor, part);
    try { if ((await fs.lstat(cursor)).isSymbolicLink()) throw new Error("Symlink path rejected"); }
    catch (e) { if (!(allowMissing && cursor === path.join(root, relative) && e.code === "ENOENT")) throw e; }
  }
}
export async function generate({ baselineSnapshot = false } = {}) {
  const bytes = {};
  for (const [key, relative] of Object.entries(inputs)) {
    if (key === "contract" && baselineSnapshot) {
      bytes.contractBytes = readSnmpVersionBaseline();
      continue;
    }
    await guard(relative);
    bytes[`${key}Bytes`] = await fs.readFile(path.join(root, relative));
  }
  return buildComparison(bytes);
}
async function main() {
  const args = process.argv.slice(2);
  if (new Set(args).size !== args.length || args.some(a => !["--write", "--check", "--baseline-snapshot"].includes(a)) ||
      args.includes("--write") && (args.includes("--check") || args.includes("--baseline-snapshot")))
    throw new Error("Use no arguments, --check, --write, or --baseline-snapshot [--check]; baseline snapshots cannot be written");
  const result = await generate({ baselineSnapshot: args.includes("--baseline-snapshot") }), bytes = serialize(result);
  if (args.includes("--write") || args.includes("--check")) {
    await guard(output, args.includes("--write"));
    if (args.includes("--write")) await fs.writeFile(path.join(root, output), bytes);
    else if (await fs.readFile(path.join(root, output), "utf8") !== bytes) throw new Error("Comparison report drift");
  }
  console.log(JSON.stringify({ totals: result.totals, bytes: Buffer.byteLength(bytes), sha256: hash(bytes) }, null, 2));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
