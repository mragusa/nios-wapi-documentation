import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { loadSources, resolvePointer } from "./official-wapi-source.mjs";
import { applyOverlay, MANIFEST, OUTPUT, hash, walk, FUNCTION_TARGETS, FUNCTION_EVIDENCE_SHA256, COPY_SELECTOR_TARGETS, COPY_SELECTOR_EVIDENCE_SHA256 } from "./overlay-official-openapi.mjs";
import { bundleSources, serializeBundle } from "./bundle-official-openapi.mjs";
import { sections } from "./compare-appliance-snapshot.mjs";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const esc = s => s.replace(/~/g, "~0").replace(/\//g, "~1");
const parts = p => decodeURIComponent(p.slice(2)).split("/").map(s => s.replace(/~1/g, "/").replace(/~0/g, "~"));
const pointer = keys => `#/${keys.map(esc).join("/")}`;
export function invalidEnum(node) {
  if (!Array.isArray(node.enum) || !node.type) return false;
  const matches = (v, t) => t === "array" ? Array.isArray(v) : t === "object" ? v !== null && typeof v === "object" && !Array.isArray(v)
    : t === "integer" ? Number.isInteger(v) : t === "number" ? typeof v === "number" : t === "null" ? v === null : typeof v === t;
  return node.enum.some(v => !(Array.isArray(node.type) ? node.type : [node.type]).some(t => matches(v, t)));
}
export function sourceLocation(candidatePointer, sources) {
  const keys = parts(candidatePointer);
  if (keys[0] !== "components" || keys[1] !== "schemas") throw new Error("unsupported diagnostic location");
  const matches = sources.filter(s => keys[2]?.startsWith(`${s.lock.category}__`));
  if (matches.length !== 1) throw new Error("category namespace not unique");
  const source = matches[0];
  keys[2] = keys[2].slice(source.lock.category.length + 2);
  const rawPointer = pointer(keys);
  resolvePointer(source.document, rawPointer);
  return { source, rawPointer };
}

// Retain each traversal path, including alternatives, media, request/response and refs.
export function operationContexts(source, targets, { limit = 500000, depthLimit = 100 } = {}) {
  const contexts = new Map([...targets].map(p => [p, []])), gaps = [];
  let visits = 0;
  for (const op of source.index.operations) {
    let limited = false;
    const visit = (node, at, chain, active, depth) => {
      if (!node || typeof node !== "object") return;
      if (++visits > limit || depth > depthLimit) {
        if (!limited) gaps.push({ operation: op.pointer, reason: "traversal limit", at });
        limited = true; return;
      }
      if (contexts.has(at)) contexts.get(at).push({ object: op.object, kind: op.kind, route: op.route, method: op.method, operationPointer: op.pointer, schemaPointer: at, traversal: chain });
      if (node.$ref) {
        if (active.has(node.$ref)) gaps.push({ operation: op.pointer, at, ref: node.$ref, reason: "cycle" });
        else {
          try { visit(resolvePointer(source.document, node.$ref), node.$ref, [...chain, { ref: node.$ref }], new Set([...active, node.$ref]), depth + 1); }
          catch (error) { gaps.push({ operation: op.pointer, at, reason: error.message }); }
        }
      }
      for (const [key, value] of Object.entries(node)) {
        if (key === "$ref" || key.startsWith("x-") || ["example", "enum", "description"].includes(key)) continue;
        visit(value, `${at}/${esc(key)}`, [...chain, key], active, depth + 1);
      }
    };
    visit(op.operation, op.pointer, [], new Set(), 0);
    for (const p of op.parameters) visit(p.node, p.pointer, ["parameters"], new Set(), 0);
    if (visits > limit) { gaps.push({ reason: "category traversal exhausted; later operations not traversed", operation: op.pointer }); break; }
  }
  return { contexts, gaps };
}

export function reconcile(sources, derived, candidate, lint) {
  if (!Array.isArray(lint.problems)) throw new Error("lint problems array missing");
  const rows = [], unresolvedShapes = [], byId = new Map(), gaps = [], unmappedDiagnostics = [];
  for (const source of derived) {
    const raw = sources.find(s => s.lock.category === source.lock.category);
    walk(source.document, (node, at) => {
      const marker = node["x-wapi-unresolved-shape"], original = node["x-wapi-original-structural-schema"];
      if (Object.hasOwn(node, "x-wapi-unresolved-shape") || Object.hasOwn(node, "x-wapi-original-structural-schema")) {
        if (marker !== true || !original || typeof original !== "object" || Array.isArray(original)) throw new Error(`inconsistent unresolved shape annotations: ${source.lock.category}:${at}`);
        const before = resolvePointer(raw.document, at);
        if (!isDeepStrictEqual(original, before)) throw new Error(`unresolved shape original differs from source: ${source.lock.category}:${at}`);
        unresolvedShapes.push({
          category: source.lock.category, sourceUrl: source.lock.url, sourceSha256: source.lock.sha256,
          rawPointer: at, beforeNodeSha256: hash(before),
          current: structuredClone(node), marker: true,
          originalProvenance: { node: structuredClone(original), sha256: hash(original), interpretation: "Retained original source, not verified structural semantics." },
          operationContexts: [],
          ...(() => {
            const target = FUNCTION_TARGETS.find(t => t.category === source.lock.category && t.pointer === at);
            return target ? { functionEvidence: structuredClone(target.functionEvidence),
              functionProvenance: { evidence: "wapi-2.14.function-enum-evidence.json", sha256: FUNCTION_EVIDENCE_SHA256,
                operationContexts: structuredClone(target.operationContexts) } } : {};
          })(),
        });
      }
      if (!invalidEnum(node)) return;
      const before = resolvePointer(raw.document, at);
      const row = {
        category: source.lock.category, sourceUrl: source.lock.url, sourceSha256: source.lock.sha256,
        rawPointer: at, beforeNodeSha256: hash(before),
        classification: node.type === "array" ? node.enum.length === 1 ? "singleton-array-unresolved-semantics" : "multi-value-array-unresolved-semantics" : "object-enum-unresolved-semantics",
        current: { type: node.type, enum: node.enum, ...(node.items ? { items: node.items } : {}) },
        diagnostics: [], operationContexts: [],
        html: { status: "unmapped", reason: "No proven canonical HTML object/field/linked-struct join; no schema-name heuristic used." },
        live: { status: "unavailable", reason: "No sanitized live artifact supplied; no runtime validation claim." },
      };
      rows.push(row); byId.set(`${row.category}:${at}`, row);
    });
    const selected = [...rows, ...unresolvedShapes].filter(r => r.category === source.lock.category);
    const result = operationContexts(raw, new Set(selected.map(r => r.rawPointer)));
    for (const row of selected) row.operationContexts = result.contexts.get(row.rawPointer);
    gaps.push(...result.gaps.map(g => ({ category: source.lock.category, ...g })));
  }
  for (const [diagnosticIndex, problem] of lint.problems.entries()) {
    if (!problem.location?.length) unmappedDiagnostics.push({ diagnosticIndex, reason: "no locations" });
    for (const location of problem.location ?? []) {
      try {
        const { source, rawPointer } = sourceLocation(location.pointer, sources);
        const keys = parts(rawPointer);
        if (keys.at(-2) !== "enum" || !/^\d+$/.test(keys.at(-1))) throw new Error("not an enum value location");
        const at = pointer(keys.slice(0, -2)), row = byId.get(`${source.lock.category}:${at}`);
        if (!row) throw new Error("no remaining invalid enum node");
        const candidateValue = resolvePointer(candidate, location.pointer);
        if (!isDeepStrictEqual(candidateValue, resolvePointer(source.document, rawPointer))) throw new Error("candidate/source enum value differs");
        row.diagnostics.push({ diagnosticIndex, pointer: location.pointer, rawPointer, rule: problem.ruleId, severity: problem.severity });
      } catch (error) { unmappedDiagnostics.push({ diagnosticIndex, location, reason: error.message }); }
    }
  }
  rows.sort((a, b) => `${a.category}:${a.rawPointer}`.localeCompare(`${b.category}:${b.rawPointer}`, "en"));
  unresolvedShapes.sort((a, b) => `${a.category}:${a.rawPointer}`.localeCompare(`${b.category}:${b.rawPointer}`, "en"));
  const blocked = Boolean(rows.length || unresolvedShapes.length || lint.problems.length || gaps.length || unmappedDiagnostics.length);
  return {
    policy: "Offline inventory only. No enum/type/permission/inheritance corrections inferred or applied.",
    status: blocked ? "blocked" : "not-established",
    contractBlockers: { invalidEnumNodes: rows.length, unresolvedShapeNodes: unresolvedShapes.length, lintDiagnostics: lint.problems.length, traversalGaps: gaps.length, unmappedDiagnosticLocations: unmappedDiagnostics.length, blocked, publicationReadiness: "not-established; other release gates not evaluated" },
    shapeCounts: { nodes: unresolvedShapes.length, arrays: unresolvedShapes.filter(r => r.current.type === "array").length, objects: unresolvedShapes.filter(r => r.current.type === "object").length, operationContexts: unresolvedShapes.reduce((n, r) => n + r.operationContexts.length, 0) },
    counts: { nodes: rows.length, diagnostics: lint.problems.length, mappedDiagnosticLocations: rows.reduce((n, r) => n + r.diagnostics.length, 0), unmappedDiagnosticLocations: unmappedDiagnostics.length, nodesWithoutDiagnostics: rows.filter(r => !r.diagnostics.length).length, nodesWithoutOperationContexts: rows.filter(r => !r.operationContexts.length).length },
    rows, unresolvedShapes, unmappedDiagnostics, traversalGaps: gaps,
    resolvedFunctionEnums: [...FUNCTION_TARGETS.filter(t => t.action === "relocate-root-enum-to-items").map(t => ({
      category: t.category, rawPointer: t.pointer, functionEvidence: structuredClone(t.functionEvidence),
      operationContexts: structuredClone(t.operationContexts), evidence: "wapi-2.14.function-enum-evidence.json", evidenceSha256: FUNCTION_EVIDENCE_SHA256,
    })), ...COPY_SELECTOR_TARGETS.map(t => ({
      category: t.category, rawPointer: t.pointer,
      functionEvidence: structuredClone(t),
      operationContexts: [structuredClone(t.operationContext)],
      evidence: "wapi-2.14.copy-selector-approval-evidence.json", evidenceSha256: COPY_SELECTOR_EVIDENCE_SHA256,
    }))],
  };
}

export async function coverageOverview(sources) {
  const snapshot = path.resolve(ROOT, "../current/10.113.21.86/wapidoc");
  const indexPath = path.join(snapshot, "index.html"), indexBytes = await fs.readFile(indexPath);
  const index = indexBytes.toString();
  const entries = [];
  for (const object of ["hsm:safenetgroup", "hsm:thalesgroup", "record:dtclbdn", "request", "bfdtemplate"]) {
    const relative = `objects/${object.replaceAll(":", ".")}.html`;
    const filename = path.join(snapshot, relative);
    try {
      const bytes = await fs.readFile(filename), text = bytes.toString();
      const heading = text.indexOf("<h1>");
      const end = text.indexOf('<section id=', heading);
      const intro = text.slice(heading, end < 0 ? heading + 6000 : end);
      const anchor = text.slice(0, heading).match(/<section id="([^"]+)">[^]*$/)?.[1];
      const paragraphs = [...intro.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m => m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
      const indexLine = index.split("\n").find(line => line.includes(`href="${relative}"`));
      entries.push({
        object, file: path.relative(path.resolve(ROOT, ".."), filename), sha256: hash(bytes),
        anchor: anchor ?? null, intro: paragraphs,
        index: { file: path.relative(path.resolve(ROOT, ".."), indexPath), sha256: hash(indexBytes), exactEntry: indexLine?.trim() ?? null },
        operationCategories: sources.filter(s => s.index.objects.includes(object)).map(s => s.lock.category),
        interpretation: object.startsWith("hsm:") ? "Snapshot intro deprecation notice only; no global runtime removal, alias migration, or automatic rename inferred."
          : object === "bfdtemplate" ? "Snapshot index/intro and exact operation inventory retained separately; BFD availability/version conflict not resolved by a name join."
            : "Snapshot index/intro coverage only; root-advertised/live availability not independently established by this offline report.",
      });
    } catch (error) { entries.push({ object, status: "unavailable", reason: error.message }); }
  }
  return entries;
}

export function fieldPath(context) {
  const result = [];
  for (let i = 0; i < context.traversal.length; i++) {
    if (context.traversal[i] === "properties" && typeof context.traversal[i + 1] === "string") result.push(context.traversal[++i]);
  }
  return result;
}

export async function attachLive(report, filename) {
  let bytes;
  try { bytes = await fs.readFile(filename); }
  catch (error) {
    if (error.code !== "ENOENT") throw error;
    report.liveArtifact = { status: "unavailable", reason: "cached sanitized artifact absent" };
    for (const row of report.rows) row.live = { status: "unavailable", reason: "cached sanitized artifact absent" };
    return;
  }
  const artifact = JSON.parse(bytes);
  const root = artifact.probes?.find(p => p.object === "(root)");
  const provenance = {
    sha256: hash(bytes), version: artifact.version, tlsVerification: artifact.tlsVerification,
    limitation: "Cached target-scoped schema corroboration only; not operation-context or runtime validation. TLS identity was not verified when tlsVerification is false.",
  };
  const available = artifact.version === "v2.14" && root?.versionConfirmed === true;
  report.liveArtifact = {
    ...provenance, status: available ? "available" : "unavailable",
    ...(available ? {} : { reason: "artifact/root version not confirmed as v2.14" }),
    root: { keys: root?.keys ?? [], versionConfirmed: root?.versionConfirmed === true },
    advertisedCount: available && Array.isArray(artifact.inventory?.advertised) ? artifact.inventory.advertised.length : null,
  };
  let matchedNodes = 0, matches = 0;
  for (const row of report.rows) {
    if (!available) { row.live = { status: "unavailable", reason: "artifact/root version not confirmed", ...provenance }; continue; }
    const groups = new Map(), unmatchedContexts = [];
    for (const [contextIndex, context] of row.operationContexts.entries()) {
      const routeParts = context.route?.split("/").filter(Boolean) ?? [];
      if (context.kind === "function" || routeParts.length > 2 || (routeParts.length === 2 && !/^\{[^}]+\}$/.test(routeParts[1]))) {
        unmatchedContexts.push({ contextIndex, reason: "function context cannot reuse ordinary object schema" });
        continue;
      }
      const names = fieldPath(context), id = JSON.stringify([context.object, names]);
      if (groups.has(id)) { groups.get(id).contextIndices.push(contextIndex); continue; }
      if (!names.length) { unmatchedContexts.push({ contextIndex, reason: "no actual properties field path" }); continue; }
      const probes = artifact.probes.filter(p => p.object === context.object && p.schema?.status === "parsed" && Array.isArray(p.schema.fields));
      if (probes.length !== 1) { unmatchedContexts.push({ contextIndex, object: context.object, fieldPath: names, reason: "exact object schema absent or ambiguous" }); continue; }
      let fields = probes[0].schema.fields, field;
      for (const name of names) {
        const found = fields?.filter(f => f.name === name) ?? [];
        if (found.length !== 1) { field = null; break; }
        field = found[0]; fields = field.schema?.fields;
      }
      if (!field) { unmatchedContexts.push({ contextIndex, object: context.object, fieldPath: names, reason: "whole exact field chain absent or ambiguous; no wrapper stripping" }); continue; }
      const projection = Object.fromEntries(["name", "type", "is_array", "enum_values", "supports", "standard_field", "required", "default"].filter(k => Object.hasOwn(field, k)).map(k => [k, field[k]]));
      groups.set(id, { object: context.object, fieldPath: names, field: projection, contextIndices: [contextIndex], interpretation: "Exact cached schema field corroboration; does not validate these operation contexts or infer a correction." });
    }
    const evidence = [...groups.values()];
    if (evidence.length) { matchedNodes++; matches += evidence.length; }
    row.live = { status: evidence.length ? "available" : "unmapped", ...provenance, matches: evidence, unmatchedContexts };
  }
  report.liveArtifact.matchedNodes = matchedNodes;
  report.liveArtifact.objectFieldMatches = matches;
  for (const entry of report.coverage?.htmlOnlyObjectsAndBfdConflict ?? []) {
    entry.cachedRootAdvertisement = {
      status: available && Array.isArray(artifact.inventory?.advertised) ? "available" : "unavailable",
      ...(available && Array.isArray(artifact.inventory?.advertised) ? { advertised: artifact.inventory.advertised.includes(entry.object) } : {}),
      artifactSha256: hash(bytes), scope: "Cached target only; no global removal or rename inferred.",
    };
  }
}

export function pairedAssociation(metadata, expected) {
  for (const key of ["candidateSha256", "lintSha256", "configSha256", "version", "exitCode"]) {
    if (metadata[key] !== expected[key]) throw new Error(`paired lint metadata mismatch: ${key}`);
  }
  return "locked by supplied paired metadata (record assertion, not independently re-executed)";
}

const plain = html => html.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/¶/g, "").replace(/\s+/g, " ").trim();
const headingName = html => /^([a-z0-9_:]+)\s*:/.exec(plain(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i.exec(html)?.[1] ?? ""))?.[1];
const hasId = (html, id, tag = "[a-z]+") => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*\\bid="([^"]+)"`, "gi"))].filter(m => m[1] === id).length;
function exactField(container, signature) {
  if (hasId(container, signature, "dt") !== 1) throw new Error(`exact field signature absent or ambiguous: ${signature}`);
  const candidates = sections(container).filter(s => hasId(s.html, signature, "dt") === 1).sort((a, b) => a.html.length - b.html.length);
  const field = candidates[0];
  if (!field || /<h1\b/.test(field.html)) throw new Error("field section not independently bounded");
  const markers = [...field.html.matchAll(/<p>\s*<strong>(Type|Create|Search|Notes)<\/strong>\s*<\/p>/gi)];
  const metadata = {}, blocks = {};
  for (let i = 0; i < markers.length; i++) {
    const key = markers[i][1].toLowerCase();
    if (key in blocks) throw new Error(`ambiguous metadata block: ${key}`);
    blocks[key] = field.html.slice(markers[i].index + markers[i][0].length, markers[i + 1]?.index ?? field.html.length);
    metadata[key] = plain(blocks[key]);
  }
  if (!blocks.type) throw new Error("Type metadata absent");
  const dtEnd = field.html.indexOf("</dl>");
  const prose = plain(field.html.slice(dtEnd + 5, markers[0]?.index));
  const enumLists = [...blocks.type.matchAll(/Valid values(?: are)?\s*:\s*<\/(?:dt|p)>\s*(?:<dd>)?\s*<ul\b[^>]*>([\s\S]*?)<\/ul>/gi)]
    .map(m => [...m[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(li => plain(li[1])));
  return { signature, anchor: field.id, prose, metadata, blocks, enumLists };
}

export async function attachHtml(report, snapshot = path.resolve(ROOT, "../current/10.113.21.86/wapidoc")) {
  const cache = new Map();
  async function read(relative) {
    if (!cache.has(relative)) cache.set(relative, (async () => {
      const bytes = await fs.readFile(path.join(snapshot, relative));
      const html = bytes.toString();
      return { html, sections: sections(html), file: relative, sha256: hash(bytes), structs: new Map() };
    })());
    return cache.get(relative);
  }
  const index = await read("index.html");
  if (!/Infoblox WAPI 2\.14 documentation/.test(plain(index.html))) throw new Error("HTML snapshot index version not confirmed as 2.14");
  report.htmlArtifact = { status: "available", snapshot: "current/10.113.21.86/wapidoc", indexSha256: index.sha256, version: "2.14", matchedNodes: 0, objectFieldMatches: 0 };
  for (const row of report.rows) {
    const groups = new Map(), unmatchedContexts = [];
    for (const [contextIndex, context] of row.operationContexts.entries()) {
      const names = fieldPath(context);
      try {
        const routeParts = context.route?.split("/").filter(Boolean) ?? [];
        if (context.kind === "function" || routeParts.length > 2 || (routeParts.length === 2 && !/^\{[^}]+\}$/.test(routeParts[1]))) throw new Error("function context uses different HTML grammar");
        if (!context.object || !/^[a-z0-9_:]+$/.test(context.object) || routeParts[0] !== context.object) throw new Error("exact route object identity not established");
        if (!names.length) throw new Error("no actual properties field path");
        let document = await read(`objects/${context.object.replaceAll(":", ".")}.html`);
        if (headingName(document.html) !== context.object) throw new Error("object h1 identity mismatch");
        const normal = document.sections.filter(s => s.id === "fields");
        if (normal.length !== 1) throw new Error("normal fields group absent or ambiguous");
        let container = normal[0].html, owner = context.object, final;
        const chain = [];
        for (let i = 0; i < names.length; i++) {
          const signature = `${i === 0 ? owner : owner.replaceAll(":", ".")}.${names[i]}`;
          final = exactField(container, signature);
          chain.push({ file: document.file, sha256: document.sha256, owner, signature, anchor: signature, sectionAnchor: final.anchor });
          if (i === names.length - 1) break;
          const hrefs = [...final.blocks.type.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gi)].map(m => m[1]);
          if (hrefs.length !== 1) throw new Error("Type must have exactly one canonical struct link");
          const href = hrefs[0];
          if (/^[a-z]+:|^\/|\\|%/i.test(href)) throw new Error("external or noncanonical struct href");
          const [relative, anchor, extra] = href.split("#");
          if (extra !== undefined || !/^struct-[a-z0-9-]+$/.test(anchor ?? "")) throw new Error("canonical struct anchor absent");
          const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(document.file), relative));
          if (resolved !== "additional/structs.html" || relative.split("/").filter(p => p === "..").length > (document.file.startsWith("objects/") ? 1 : 0)) throw new Error("struct href outside canonical snapshot structs file");
          document = await read(resolved);
          if (!document.structs.has(anchor)) {
            if (hasId(document.html, anchor) !== 1) throw new Error("canonical struct anchor absent or ambiguous");
            const anchorPosition = document.html.indexOf(`id="${anchor}"`);
            const candidates = document.sections.filter(s => s.start <= anchorPosition && s.start + s.html.length > anchorPosition && /<h1\b/.test(s.html)).sort((a, b) => a.html.length - b.html.length);
            if (!candidates.length) throw new Error("struct section not independently bounded");
            document.structs.set(anchor, candidates[0]);
          }
          container = document.structs.get(anchor).html; owner = headingName(container);
          if (!owner) throw new Error("canonical struct h1 type unrecognized");
          chain[chain.length - 1].nextStructAnchor = anchor;
        }
        const key = JSON.stringify([context.object, names, chain]);
        if (groups.has(key)) groups.get(key).contextIndices.push(contextIndex);
        else groups.set(key, {
          object: context.object, fieldPath: names, chain, contextIndices: [contextIndex],
          prose: final.prose, metadata: final.metadata, defaults: "unparsed source-authored Create text retained",
          explicitTypeEnumLists: final.enumLists,
          sourceEnumSetEquality: final.enumLists.length === 1 && Array.isArray(row.current?.enum)
            ? isDeepStrictEqual([...new Set(final.enumLists[0])].sort(), [...new Set(row.current.enum)].sort()) : null,
          interpretation: "Exact documentation chain corroboration only; not operation semantics, validation approval, or correction authorization.",
        });
      } catch (error) { unmatchedContexts.push({ contextIndex, object: context.object, fieldPath: names, reason: error.message }); }
    }
    const matches = [...groups.values()];
    const authored = new Set(matches.map(m => JSON.stringify([m.prose, m.metadata, m.explicitTypeEnumLists])));
    row.html = { status: matches.length ? authored.size > 1 ? "conflicting" : "available" : "unmapped", matches, unmatchedContexts, ...(authored.size > 1 ? { conflict: "Multiple exact context chains have different source-authored documentation; no winner selected." } : {}) };
    if (matches.length) { report.htmlArtifact.matchedNodes++; report.htmlArtifact.objectFieldMatches += matches.length; }
  }
}

export async function attachFunctionHtml(report, snapshot = path.resolve(ROOT, "../current/10.113.21.86/wapidoc")) {
  const cache = new Map();
  async function read(file) {
    if (!cache.has(file)) cache.set(file, (async () => {
      const bytes = await fs.readFile(path.join(snapshot, file));
      return { file, sha256: hash(bytes), html: bytes.toString() };
    })());
    return cache.get(file);
  }
  const index = await read("index.html");
  if (!/Infoblox WAPI 2\.14 documentation/.test(plain(index.html))) throw new Error("function HTML snapshot index version not confirmed as 2.14");
  report.functionHtmlArtifact = { status: "available", version: "2.14", indexSha256: index.sha256, runtime: false, matchedNodes: 0, typeConflicts: 0 };
  for (const row of report.rows) {
    const groups = new Map(), unmatchedContexts = [];
    for (const [contextIndex, context] of row.operationContexts.entries()) {
      try {
        const route = context.route?.split("/").filter(Boolean) ?? [];
        if (context.kind !== "function" || !/^[a-z0-9_:]+$/.test(context.object ?? "") || route[0] !== context.object ||
            ![2, 3].includes(route.length) || (route.length === 3 && !/^\{[^}]+\}$/.test(route[1])) ||
            !/^[a-z0-9_]+$/.test(route.at(-1))) throw new Error("exact function route identity not established");
        const functionName = route.at(-1), names = fieldPath(context);
        const input = context.traversal.includes("requestBody"), output = context.traversal.includes("responses");
        if (input === output || !names.length) throw new Error("exact function direction/field chain not established");
        const direction = input ? "Input fields" : "Output fields";
        let document = await read(`objects/${context.object.replaceAll(":", ".")}.html`);
        if (headingName(document.html) !== context.object) throw new Error("function object h1 identity mismatch");
        const headers = [...document.html.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)].filter(m => plain(m[1]) === functionName);
        if (headers.length !== 1) throw new Error("exact function header absent or ambiguous");
        const candidates = sections(document.html).filter(s => s.start <= headers[0].index && s.start + s.html.length > headers[0].index).sort((a, b) => a.html.length - b.html.length);
        const section = candidates[0];
        if (!section || hasId(document.html, section.id, "section") !== 1 || [...section.html.matchAll(/<h3\b/gi)].length !== 1) throw new Error("function section not independently bounded");
        const markers = [...section.html.matchAll(/<p>\s*<strong>(Input fields|Output fields)<\/strong>\s*<\/p>/gi)];
        if (markers.filter(m => m[1] === direction).length !== 1 || new Set(markers.map(m => m[1])).size !== markers.length) throw new Error("function direction markers absent or ambiguous");
        const markerIndex = markers.findIndex(m => m[1] === direction), marker = markers[markerIndex];
        const block = section.html.slice(marker.index + marker[0].length, markers[markerIndex + 1]?.index ?? section.html.length);
        const parameters = [...block.matchAll(/<p>\s*<strong>([^<]+)<\/strong>([\s\S]*?)<\/p>/gi)].filter(m => plain(m[1]) === names[0]);
        if (parameters.length !== 1) throw new Error("exact function parameter absent or ambiguous; no wrapper stripping");
        const parameter = parameters[0], typed = /^\s*\(\s*([^]*?)\s*\)([^]*)$/.exec(parameter[2]);
        if (!typed || /[()]/.test(plain(typed[1]))) throw new Error("bounded function parameter type absent or ambiguous");
        const type = plain(typed[1]), typeLinks = [...typed[1].matchAll(/<a\b[^>]*href="([^"]+)"/gi)].map(m => m[1]);
        if (typeLinks.some(href => !/^(?:\.\.\/additional\/structs\.html#struct-[a-z0-9-]+|[a-z0-9_]+(?:\.[a-z0-9_]+)*\.html)$/.test(href))) throw new Error("external or noncanonical function Type link");
        const chain = [{ file: document.file, sha256: document.sha256, functionName, functionAnchor: section.id, direction, field: names[0], type, prose: plain(typed[2]), typeLinks }];
        let enumLists = [], enumStatus = "not-explicit";
        if (names.length > 1) {
          if (typeLinks.length !== 1 || !/^\.\.\/additional\/structs\.html#struct-[a-z0-9-]+$/.test(typeLinks[0])) throw new Error("nested function Type must have exactly one canonical struct link");
          document = await read("additional/structs.html");
          let anchor = typeLinks[0].split("#")[1];
          for (let i = 1; i < names.length; i++) {
            if (hasId(document.html, anchor) !== 1) throw new Error("canonical function struct anchor absent or ambiguous");
            const position = document.html.indexOf(`id="${anchor}"`);
            const containers = sections(document.html).filter(s => s.start <= position && s.start + s.html.length > position && /<h1\b/.test(s.html)).sort((a, b) => a.html.length - b.html.length);
            const container = containers[0], owner = container && headingName(container.html);
            if (!owner || `struct-${owner.replaceAll(":", "-")}` !== anchor) throw new Error("canonical function struct identity mismatch");
            const field = exactField(container.html, `${owner.replaceAll(":", ".")}.${names[i]}`);
            const links = [...field.blocks.type.matchAll(/<a\b[^>]*href="([^"]+)"/gi)].map(m => m[1]);
            chain.push({ file: document.file, sha256: document.sha256, structAnchor: anchor, signature: field.signature, field: names[i], type: field.metadata.type, prose: field.prose, typeLinks: links });
            enumLists = field.enumLists;
            if (i < names.length - 1) {
              if (links.length !== 1 || !/^structs\.html#struct-[a-z0-9-]+$/.test(links[0])) throw new Error("nested struct Type link not canonical");
              anchor = links[0].split("#")[1];
            }
          }
          enumStatus = enumLists.length === 1 ? "explicit" : "unknown";
        } else if (type.includes("Valid values are:")) {
          const values = /^String\.\s+Valid values are:\s*((?:“[^”]+”)(?:,\s*“[^”]+”)*)\s*$/.exec(type);
          if (values) { enumLists = [[...values[1].matchAll(/“([^”]+)”/g)].map(m => m[1])]; enumStatus = "explicit"; }
          else enumStatus = "unknown";
        }
        const finalType = chain.at(-1).type;
        const typingHint = /^String\./.test(finalType) ? "string" : /array/i.test(finalType) ? (/enum/i.test(finalType) ? "enum-array" : /object/i.test(finalType) ? "object-array" : "array") : "unknown";
        const evidence = { object: context.object, functionName, direction, fieldPath: names, chain, documentationTypingHint: typingHint, explicitTypeEnumLists: enumLists, enumStatus,
          sourceEnumSetEquality: enumLists.length === 1 && Array.isArray(row.current?.enum) ? isDeepStrictEqual([...new Set(enumLists[0])].sort(), [...new Set(row.current.enum)].sort()) : null,
          typeConflict: typingHint === "string" && row.current?.type === "array", runtime: false,
          interpretation: "Manual source documentation only; no API correction approval or function execution." };
        const key = JSON.stringify(evidence);
        if (groups.has(key)) groups.get(key).contextIndices.push(contextIndex);
        else groups.set(key, { ...evidence, contextIndices: [contextIndex] });
      } catch (error) { unmatchedContexts.push({ contextIndex, reason: error.message }); }
    }
    const matches = [...groups.values()], typeConflict = matches.some(m => m.typeConflict);
    row.functionHtml = { status: matches.length > 1 ? "conflicting" : matches.length ? "available" : "unmapped", runtime: false, matches, unmatchedContexts, typeConflict,
      ...(matches.length > 1 ? { conflict: "Multiple independent function evidence groups retained; no winner inferred." } : {}) };
    if (matches.length) report.functionHtmlArtifact.matchedNodes++;
    if (typeConflict) report.functionHtmlArtifact.typeConflicts++;
  }
}

export async function main(args = process.argv.slice(2)) {
  const options = { "--candidate": OUTPUT, "--lint-json": path.join(ROOT, "test-results/wapi214-preview/reconciliation/lint.json"), "--lint-meta": null, "--live-json": path.join(ROOT, "test-results/live-wapi214/result.json") };
  for (let i = 0; i < args.length; i += 2) {
    if (!(args[i] in options) || !args[i + 1]) throw new Error("usage: reconcile-wapi214-contract.mjs [--candidate FILE] [--lint-json FILE] [--lint-meta FILE] [--live-json FILE]");
    options[args[i]] = path.resolve(args[i + 1]);
  }
  const { sources } = await loadSources();
  const manifestBytes = await fs.readFile(MANIFEST), manifest = JSON.parse(manifestBytes);
  const derived = applyOverlay(sources, manifest);
  const candidateBytes = await fs.readFile(options["--candidate"]), candidate = JSON.parse(candidateBytes);
  const expected = bundleSources(derived);
  // Only preview-level annotations differ from bundleSources; contract sections must match.
  for (const key of ["paths", "components"]) if (!isDeepStrictEqual(candidate[key], expected[key])) throw new Error(`stale/different candidate ${key}`);
  const lintBytes = await fs.readFile(options["--lint-json"]), lint = JSON.parse(lintBytes);
  const configPath = path.join(ROOT, "redocly.yaml"), config = await fs.readFile(configPath);
  const report = reconcile(sources, derived, candidate, lint);
  report.artifacts = {
    candidate: { path: path.relative(ROOT, options["--candidate"]), sha256: hash(candidateBytes), contractMatchesApprovedOverlay: true },
    lint: { path: path.relative(ROOT, options["--lint-json"]), sha256: hash(lintBytes), version: lint.version, association: "association not independently locked" },
    redoclyConfig: { path: "redocly.yaml", sha256: hash(config), expectedExistingOffRules: ["info-license", "no-unused-components"], expectedRulesObserved: /info-license:\s*off/.test(config.toString()) && /no-unused-components:\s*off/.test(config.toString()) },
    overlay: { sha256: hash(manifestBytes), entries: manifest.entries.length },
  };
  report.coverage = { htmlOnlyObjectsAndBfdConflict: await coverageOverview(sources) };
  await attachHtml(report);
  await attachFunctionHtml(report);
  await attachLive(report, options["--live-json"]);
  if (options["--lint-meta"]) {
    const bytes = await fs.readFile(options["--lint-meta"]);
    report.artifacts.lint.association = pairedAssociation(JSON.parse(bytes), {
      candidateSha256: hash(candidateBytes), lintSha256: hash(lintBytes), configSha256: hash(config),
      version: lint.version, exitCode: lint.problems.some(p => p.severity === "error") ? 1 : 0,
    });
    report.artifacts.lint.pairedMetadataSha256 = hash(bytes);
  }
  const out = path.join(ROOT, "test-results/wapi214-preview/reconciliation");
  await fs.mkdir(out, { recursive: true });
  await fs.writeFile(path.join(out, "reconciliation.json"), serializeBundle(report));
  const shapeSummary = `Contract status: ${report.status}. ${report.shapeCounts.nodes} unresolved structural-shape blockers (${report.shapeCounts.arrays} arrays, ${report.shapeCounts.objects} objects) remain independently of enum lint; retained item types are not verified. Publication readiness is not established; other release gates are not evaluated.\n\n`;
  await fs.writeFile(path.join(out, "README.md"), `# Offline source-qualified reconciliation\n\n${report.counts.nodes} unresolved enum nodes; ${report.counts.diagnostics} lint diagnostics (not fields).\n\nMapped diagnostic locations: ${report.counts.mappedDiagnosticLocations}; unmapped: ${report.counts.unmappedDiagnosticLocations}.\n\nCandidate SHA-256: \`${hash(candidateBytes)}\`.\nLint SHA-256: \`${hash(lintBytes)}\`.\nLint/candidate: ${report.artifacts.lint.association}. No mtime-based proof claimed.\n\nCached schema corroboration: ${report.liveArtifact.matchedNodes ?? 0} nodes, ${report.liveArtifact.objectFieldMatches ?? 0} exact object/field chains. Not runtime or operation validation; TLS limitation retained.\n\nHTML documentation corroboration: ${report.htmlArtifact.matchedNodes} nodes, ${report.htmlArtifact.objectFieldMatches} exact chains; unresolved contexts remain explicit.\n\nSee [reconciliation.json](reconciliation.json) for exact pointers, node hashes, contexts and explicit evidence/traversal gaps. No corrections proposed.\n`);
  await fs.appendFile(path.join(out, "README.md"), `\n${shapeSummary}`);
  console.log(JSON.stringify({ ...report.counts, shapeCounts: report.shapeCounts, contractBlockers: report.contractBlockers }));
  return report;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
