import fs from "node:fs/promises";
import { readActiveEnumBaseline } from "./active-enum-baseline.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseObject, plainText, groups } from "./render-appliance-field-reference.mjs";
import { sections, serialize } from "./compare-appliance-snapshot.mjs";
import { discoverSource, readSafe, safeObjectPath, validateVersion, hash } from "./inventory-active-search.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const artifact = "new/sources/wapi-2.13.7.enum-extraction-impact.json";
const expected = { generator: "3dcfb61201c67c889edaa60151067c059f88dc6899fb9c3ea1ab909808d0d639", contract: "cbc4aab7579480115a5d42dddea410d9e8043053651450c4d60816cfcc45f20a" };
export const pointerEscape = s => s.replace(/~/g, "~0").replace(/\//g, "~1");
const schemaName = s => s.split(/[^a-zA-Z0-9]+/).filter(Boolean).map(p => p[0].toUpperCase() + p.slice(1)).join("");
const count = (rows, key) => Object.fromEntries([...new Set(rows.map(r => r[key]))].sort().map(k => [k, rows.filter(r => r[key] === k).length]));

// Deliberately narrow evidence reader, not a proposed replacement generator.
export function quotedClauses(texts) {
  const clauses = [], reasons = [];
  for (const text of [...new Set(texts.filter(Boolean))]) {
    const starts = [...text.matchAll(/Valid values are:/gi)];
    for (let i = 0; i < starts.length; i++) {
      const tail = text.slice(starts[i].index + starts[i][0].length, starts[i + 1]?.index).split(/\n\s*\n/)[0].trim();
      let pos = 0, values = [], reason = tail ? undefined : "empty-clause-or-paragraph-boundary";
      while (pos < tail.length) {
        const open = tail[pos], close = { "'": "'", '"': '"', "‘": "’", "“": "”" }[open];
        if (!close) { reason = "unquoted-or-ambiguous-list"; break; }
        const end = tail.indexOf(close, pos + 1);
        if (end < 0) { reason = "malformed-quotes"; break; }
        const value = tail.slice(pos + 1, end);
        if (!value || /&(?:#\w+|\w+);/.test(value)) { reason = "empty-or-unresolved-entity"; break; }
        values.push(value); pos = end + 1;
        const rest = tail.slice(pos);
        if (!rest.trim() || /^\s*\)/.test(rest) || /^\s*\.(?:\s|$)/.test(rest)) break;
        const sep = /^\s*(?:,\s*(?:(?:and|or)\s+)?|(?:and|or)\s+)/.exec(rest);
        if (!sep) { reason = "narrative-tail-or-ambiguous-boundary"; break; }
        pos += sep[0].length;
        if (pos === tail.length) reason = "trailing-separator";
      }
      clauses.push({ text: tail, values, ...(reason ? { reason } : {}) });
      if (reason) reasons.push(reason);
    }
  }
  if (!clauses.length) return { classification: "no-valid-values-clause" };
  if (new Set(clauses.map(c => JSON.stringify(c.values))).size > 1) reasons.push("conflicting-clauses");
  return { classification: reasons.length ? "manual-review" : "clear-quoted-values", clauses,
    ...(reasons.length ? { reasons: [...new Set(reasons)] } : { values: clauses[0].values }) };
}
export function compareNode(evidence, node) {
  if (evidence.classification !== "clear-quoted-values") return evidence.classification;
  if (node.type !== "string") return "non-string-node";
  if (!Array.isArray(node.enum)) return "missing-enum";
  return JSON.stringify(node.enum) === JSON.stringify(evidence.values) ? "exact-match" : "enum-mismatch";
}
export function buildAudit({ label, indexBytes, metadataBytes, pages, generatorBytes, contractBytes }, expectedHashes = expected) {
  validateVersion(indexBytes.toString());
  for (const [key, bytes] of [["generator", generatorBytes], ["contract", contractBytes]])
    if (hash(bytes) !== expectedHashes[key]) throw new Error(`${key} hash mismatch`);
  const metadata = JSON.parse(metadataBytes), contract = JSON.parse(contractBytes);
  if (contract.info?.version !== "2.13.7") throw new Error("contract-version-mismatch: require 2.13.7");
  const schemas = contract.components.schemas, occurrences = [], gaps = [], sourcePages = [], scoped = new Set(), joined = new Set();
  const links = Object.values(contract.paths).flatMap(p => Object.values(p).flatMap(op => op?.["x-wapi-functions"] || []));
  for (const link of links) for (const key of ["inputSchema", "outputSchema"])
    if (link[key]) scoped.add(link[key].replace("#/components/schemas/", ""));
  for (const object of [...metadata].sort((a,b) => a.sourcePath.localeCompare(b.sourcePath))) {
    safeObjectPath(object.sourcePath);
    const bytes = pages[object.sourcePath];
    if (!bytes) throw new Error(`Missing source: ${object.sourcePath}`);
    const html = bytes.toString(); validateVersion(html);
    const sourcePath = `${label}/${object.sourcePath}`;
    sourcePages.push({ sourcePath, sha256: hash(bytes) });
    const parsed = parseObject(html, object.objectName), all = sections(html), base = schemaName(object.slug);
    const normalSchemas = ["Response", "Create", "Update"].map(s => base + s);
    normalSchemas.filter(s => schemas[s]).forEach(s => scoped.add(s));
    gaps.push(...parsed.gaps.map(g => ({ object: object.objectName, ...g })));
    const seen = new Set();
    const add = (field, group, anchor, texts, candidates, extra = {}) => {
      const evidence = quotedClauses(texts), nodes = [];
      for (const component of [...new Set(candidates)]) {
        scoped.add(component);
        const node = schemas[component]?.properties?.[field];
        if (!node) continue;
        const pointer = `#/components/schemas/${pointerEscape(component)}/properties/${pointerEscape(field)}`;
        joined.add(pointer);
        nodes.push({ pointer, observedType: node.type ?? null, observedEnum: node.enum ?? null, classification: compareNode(evidence, node) });
      }
      const identity = ["2.13.7", object.objectName, object.sourcePath, anchor, group, extra.function || "", extra.direction || "", field].join(":");
      const occurrence = { id: identity, object: object.objectName, field, group, sourceReference: `${sourcePath}#${anchor}`, ...extra,
        typeHash: hash(texts[0] || ""), descriptionHash: hash(texts[1] || ""), ...evidence,
        ...(evidence.classification !== "no-valid-values-clause" ? { sourceTexts: texts } : {}),
        nodes, joinStatus: nodes.length ? "joined" : "filtered-or-unjoined" };
      if (occurrences.some(o => o.id === identity)) {
        gaps.push({ reason: "duplicate-source-occurrence", id: identity });
        occurrence.id += `:duplicate-${occurrences.filter(o => o.id.startsWith(identity)).length}`;
      }
      occurrences.push(occurrence);
    };
    for (const group of groups) {
      for (const container of all.filter(s => s.id === group)) {
        const headings = [...container.html.matchAll(/<h3\b/gi)].length;
        const signatures = [...container.html.matchAll(/<dt\b[^>]*class="[^"]*\bsig-object\b/gi)].length;
        if (headings !== parsed.groups[group].fields.length || signatures !== headings)
          gaps.push({ object: object.objectName, group, reason: "raw-field-count-discrepancy", headings, signatures, parsed: parsed.groups[group].fields.length });
      }
      for (const f of parsed.groups[group].fields) {
        const selected = !seen.has(f.name); seen.add(f.name);
        add(f.name, group, f.anchor, [f.metadata.type || "", f.description], selected ? normalSchemas : [],
          { generatorSelection: selected ? "first-parsed-name-parity-unverified" : "generator-name-dedup-selection" });
      }
    }
    for (const container of all.filter(s => s.id === "function-calls")) {
      const functions = sections(container.html).filter(s => s.start > 0 && /<h3\b/i.test(s.html));
      const rawHeadings = [...container.html.matchAll(/<h3\b/gi)].length;
      if (rawHeadings !== functions.length) gaps.push({ object: object.objectName, reason: "function-heading-discrepancy", rawHeadings, parsed: functions.length });
      for (const fn of functions) {
        const name = plainText(/<h3[^>]*>([\s\S]*?)<\/h3>/i.exec(fn.html)?.[1] || "").replace(/^\([^)]*\)\s*/, "");
        const matches = links.filter(l => l.name === name && l.inputSchema === `#/components/schemas/${base}${schemaName(name)}Input`);
        for (const direction of ["input", "output"]) {
          const markers = [...fn.html.matchAll(/<p>\s*<strong>(Input fields|Output fields)<\/strong>\s*<\/p>/gi)];
          const marker = markers.find(m => m[1].toLowerCase().startsWith(direction));
          if (!marker) { gaps.push({ object: object.objectName, function: name, direction, reason: "missing-function-field-group" }); continue; }
          const next = markers.find(m => m.index > marker.index);
          const block = fn.html.slice(marker.index + marker[0].length, next?.index);
          const fields = [...block.matchAll(/<p>\s*<strong>([^<]+)<\/strong>\s*([\s\S]*?)<\/p>/gi)];
          const candidates = matches.map(l => l[`${direction}Schema`]?.replace("#/components/schemas/", "")).filter(Boolean);
          if (matches.length !== 1) gaps.push({ object: object.objectName, function: name, reason: "function-link-not-unique", matches: matches.length });
          const labels = [...block.matchAll(/<strong\b/gi)].length;
          if (labels !== fields.length) gaps.push({ object: object.objectName, function: name, direction, reason: "function-field-label-discrepancy", labels, parsed: fields.length });
          for (const f of fields) if (!/^none$/i.test(plainText(f[1])))
            add(plainText(f[1]), `function-${direction}`, fn.id, [plainText(f[2])], candidates, { function: name, direction });
        }
      }
    }
  }
  const enumInventory = [];
  const walk = (node, pointer, component) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node.enum)) enumInventory.push({ pointer, component, observedType: node.type ?? null, observedEnum: node.enum,
      classification: joined.has(pointer) ? "joined" : scoped.has(component) ? "unjoined" : "out-of-scope" });
    for (const [key, value] of Object.entries(node)) if (key !== "enum") walk(value, `${pointer}/${pointerEscape(key)}`, component);
  };
  for (const [name, schema] of Object.entries(schemas)) walk(schema, `#/components/schemas/${pointerEscape(name)}`, name);
  const contexts = new Map();
  for (const occurrence of occurrences) for (const node of occurrence.nodes) {
    if (!contexts.has(node.pointer)) contexts.set(node.pointer, []);
    contexts.get(node.pointer).push({ sourceOccurrenceID: occurrence.id, classification: node.classification });
  }
  const joinDiagnostics = [], uniqueContexts = [];
  for (const [pointer, sources] of [...contexts].sort(([a], [b]) => a.localeCompare(b))) {
    const classifications = [...new Set(sources.map(s => s.classification))].sort();
    const conflict = classifications.length > 1;
    uniqueContexts.push({ pointer, classification: conflict ? "ambiguous-source-join" : classifications[0] });
    if (sources.length > 1) joinDiagnostics.push({ pointer, sourceOccurrenceIDs: sources.map(s => s.sourceOccurrenceID).sort(),
      classifications, classification: conflict ? "ambiguous-source-join" : classifications[0] });
    if (conflict) gaps.push({ reason: "ambiguous-source-join", pointer, sourceOccurrenceIDs: sources.map(s => s.sourceOccurrenceID).sort(), classifications });
  }
  return { formatVersion: 1, version: "2.13.7", scope: "Read-only additive impact assessment of independently parsed object and function field occurrences.",
    limitations: ["Not wire proof, not a global parser proposal, not authorization for corrections.", "No structs or live behavior. Common/control schemas outside object/function projection are explicitly out of scope.",
      "Generator call-population parity unverified; first parsed normal name is only a provisional selection. Unparsed, duplicate and nested evidence remains in gaps.",
      "No-clause is not proof of unrestricted values. Non-string nodes are not correction candidates. Function parser is bounded to documented paragraph labels.",
      "Source occurrences and unique component property contexts have separate denominators. Conflicting multiply joined classifications require manual review; enum inventory joined status establishes presence only, not semantic validation."],
    source: { generator: { sourcePath: "new/scripts/generate-openapi.mjs", sha256: hash(generatorBytes) },
      contract: { sourcePath: "new/src/openapi.json", sha256: hash(contractBytes) },
      metadata: { sourcePath: "new/src/data/objects.json", sha256: hash(metadataBytes) },
      index: { sourcePath: `${label}/index.html`, sha256: hash(indexBytes) }, pages: sourcePages },
    totals: { sourcePages: sourcePages.length, sourceOccurrences: occurrences.length, byGroup: count(occurrences, "group"),
      bySourceClassification: count(occurrences, "classification"), nodeContexts: uniqueContexts.length,
      byNodeClassification: count(uniqueContexts, "classification"),
      enumInventory: { joined: 0, unjoined: 0, "out-of-scope": 0, ...count(enumInventory, "classification") },
      joinStatus: count(occurrences, "joinStatus"), generatorSelection: count(occurrences.filter(o => o.generatorSelection), "generatorSelection"),
      gaps: gaps.length, gapsByReason: count(gaps, "reason") },
    occurrences, joinDiagnostics, gaps, enumInventory };
}
export async function generate({ baselineSnapshot = false } = {}) {
  const source = await discoverSource(root);
  const metadataBytes = await fs.readFile(path.join(root, "new/src/data/objects.json"));
  const pages = {};
  for (const o of JSON.parse(metadataBytes)) pages[safeObjectPath(o.sourcePath)] = await readSafe(source.directory, o.sourcePath);
  return buildAudit({ ...source, metadataBytes, pages,
    generatorBytes: baselineSnapshot ? readActiveEnumBaseline("generator") : await fs.readFile(path.join(root, "new/scripts/generate-openapi.mjs")),
    contractBytes: baselineSnapshot ? readActiveEnumBaseline("contract") : await fs.readFile(path.join(root, "new/src/openapi.json")) });
}
export function checkBytes(actual, expectedBytes) {
  if (actual !== expectedBytes) throw new Error("Enum impact audit drift");
}
export function parseAuditArgs(args) {
  if (new Set(args).size !== args.length || args.some(a => !["--write", "--check", "--baseline-snapshot"].includes(a))
    || args.includes("--write") && args.includes("--check")) throw new Error("Use --check or --write, optionally --baseline-snapshot");
  if (args.includes("--baseline-snapshot") && args.includes("--write")) throw new Error("Historical --baseline-snapshot refuses --write");
  return { baselineSnapshot: args.includes("--baseline-snapshot"), write: args.includes("--write"), check: args.includes("--check") };
}
async function main() {
  const options = parseAuditArgs(process.argv.slice(2));
  let report;
  try { report = await generate(options); }
  catch (error) {
    if (!options.baselineSnapshot) throw new Error(`${error.message}; current audit fails closed. Use --baseline-snapshot --check for sealed historical evidence only.`);
    throw error;
  }
  const bytes = serialize(report), target = path.join(root, artifact);
  if (options.write) {
    for (const relative of ["new", "new/sources", artifact]) {
      try { if ((await fs.lstat(path.join(root, relative))).isSymbolicLink()) throw new Error("Symlink output"); }
      catch (error) { if (error.code !== "ENOENT" || relative !== artifact) throw error; }
    }
    await fs.writeFile(target, bytes);
  }
  if (options.check) checkBytes(await fs.readFile(target, "utf8"), bytes);
  console.log(JSON.stringify({ mode: options.baselineSnapshot ? "historical-baseline-snapshot" : "current", totals: report.totals, bytes: Buffer.byteLength(bytes), sha256: hash(bytes) }, null, 2));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(e => { console.error(e.message); process.exitCode = 1; });
