import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadSources, resolvePointer } from "./official-wapi-source.mjs";

export const slug = value => value.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
const token = value => String(value).replace(/~/g, "~0").replace(/\//g, "~1");
// Treat upstream prose as text, not executable HTML, Markdown, or template syntax.
export const escapeText = value => String(value).replace(/[&<>{}\\`*_[\]|#!~()]/g, c => `&#${c.codePointAt(0)};`);
const specified = (node, key) => Object.hasOwn(node, key) ? escapeText(JSON.stringify(node[key])) : "Not specified";
const described = node => typeof node?.description === "string" && node.description.trim().length > 0;

export function regexEvidence(operations) {
  return operations.filter(op => op.kind === "collection" && op.method === "get").flatMap(op =>
    op.query.flatMap(handle => {
      const p = handle.resolved, text = p.description || "";
      // A mention of regex, a schema pattern, or a use flag alone is not support.
      const explicit = /(?:regular expression|regex)/i.test(text) &&
        /(?:modifier|operator)/i.test(text) && /~/.test(text);
      const negative = /(?:(?<!invalid )(?:regular expression|regex)(?: matching| search)? (?:is |are )?(?:not supported|unsupported)|does not support (?:regular expression|regex)|cannot use (?:regular expression|regex))/i.test(text);
      const conditional = /\b(?:only|except|unless|when|if|unicode|CIDR)\b/i.test(text) ||
        (negative && /\bfor\b/i.test(text));
      const scope = negative && conditional
        ? text.match(/\b(?:for|when|if|unless|except)\b[^.!?]*/i)?.[0] || text : null;
      return (explicit || negative) && /^[a-zA-Z][a-zA-Z0-9_:.-]*$/.test(p.name)
        ? [{ name: p.name, description: text, pointer: handle.pointer, route: op.route,
          state: conditional ? "conditional" : negative ? "unsupported" : "supported",
          disallowedScope: scope, executable: explicit && !negative }] : [];
    }));
}

export function validateClaimLedger(ledger) {
  if (!ledger) return null;
  if (ledger.schema !== "nios-operational-claims-v1" || ledger.scope?.nios !== "9.1" ||
      ledger.scope?.wapi !== "2.14" || ledger.scope.complete !== false ||
      ledger.scope.liveValidated !== false || ledger.scope.humanApproved !== false ||
      !Array.isArray(ledger.sources) || !Array.isArray(ledger.claims)) throw new Error("Invalid operational claim ledger scope/version");
  const ids = new Set();
  for (const source of ledger.sources) {
    if (!source.id || ids.has(source.id) || !source.title ||
        !/^https:\/\/docs\.infoblox\.com\//.test(source.url) ||
        !source.retrievedThrough?.startsWith("Glean ") || !/^\d{4}-\d{2}-\d{2}$/.test(source.retrievedDate))
      throw new Error("Invalid operational claim source");
    ids.add(source.id);
  }
  const claims = new Set();
  for (const claim of ledger.claims) {
    if (!claim.id || claims.has(claim.id) || claim.status !== "source-reviewed" ||
        !claim.description || !claim.context || !claim.limits || !Array.isArray(claim.targets) ||
        !claim.sourceIds?.length || claim.sourceIds.some(id => !ids.has(id)) ||
        claim.targets.some(t => typeof t.object !== "string" || !t.object || typeof t.field !== "string" || !t.field))
      throw new Error("Invalid operational claim or source reference");
    claims.add(claim.id);
  }
  return ledger;
}

export function renderObject(object, sources, claimLedger = null) {
  validateClaimLedger(claimLedger);
  const matchingClaims = claimLedger?.claims.filter(c => c.targets.some(t => t.object === object)) || [];
  const out = [`---`, `layout: layouts/page.njk`, `title: ${JSON.stringify(object)}`,
    `description: ${JSON.stringify(`Official WAPI 2.14 source reference for ${object}`)}`,
    `permalink: /reference/objects/${slug(object)}/`, `---`, "",
    `# ${escapeText(object)}`, "", "Descriptions below are reproduced from the pinned official WAPI 2.14 specifications. They are source evidence, not proof of corrected schema semantics, live behavior, or blanket Glean validation.",
    "", "**Coverage:** operational effect/inheritance not yet separately reviewed through Glean except for the exact object/field claims listed separately below. Glean-reviewed schema field occurrences: 0; no exact operation/schema-context mapping has been reviewed. Claim targets do not automatically review nested field occurrences.",
    "", "Fields below are context-local. Response envelope properties are response schema fields, not ordinary object fields. Alternatives are not merged. Source examples are not used to fabricate request payloads.", ""];
  const counts = { fieldOccurrences: 0, sourceDescribed: 0, missingDescriptions: 0, gleanReviewed: 0 };
  if (matchingClaims.length) {
    out.push("## Separately source-reviewed operational claims", "",
      "Scope: NIOS 9.1 / WAPI 2.14, incomplete coverage. Source review is not human approval or live validation. No automatic propagation to other objects, use flags, defaults, or schema contexts.", "");
    for (const claim of matchingClaims) {
      out.push(`### ${escapeText(claim.id)}`, "",
        `Exact fields: ${claim.targets.filter(t => t.object === object).map(t => escapeText(t.field)).join(", ")}`, "",
        escapeText(claim.description), "", `Context: ${escapeText(claim.context)}`, "",
        `Limits: ${escapeText(claim.limits)}`, "");
      for (const id of claim.sourceIds) {
        const source = claimLedger.sources.find(s => s.id === id);
        out.push(`Source: ${escapeText(source.title)} — ${escapeText(source.url)}`, "",
          `Retrieval: ${escapeText(source.retrievedThrough)}; ${escapeText(source.retrievedDate)}. Status: source-reviewed.`, "");
      }
    }
  }
  const allOperations = [];
  for (const source of sources) {
    const operations = source.index.operations.filter(op => op.object === object);
    if (!operations.length) continue;
    allOperations.push(...operations);
    const cite = pointer => `Source: ${escapeText(source.lock.url + pointer)}`;
    const description = node => described(node) ? escapeText(node.description) : "Description: Not specified.";
    function schema(node, pointer, label, seen = new Set()) {
      if (!node || typeof node !== "object") return;
      out.push(`**${escapeText(label)}**`, "", cite(pointer), "");
      if (node.$ref) {
        out.push(`Reference: ${escapeText(node.$ref)}`, "");
        if (seen.has(node.$ref)) {
          out.push("Recursive reference; see source for full detail.", "");
        } else {
          schema(resolvePointer(source.document, node.$ref), node.$ref, `${label} → referenced schema`, new Set([...seen, node.$ref]));
        }
      }
      out.push(description(node), "");
      const constraints = Object.fromEntries(Object.entries(node).filter(([key]) =>
        !["$ref", "description", "properties", "items", "allOf", "oneOf", "anyOf", "not", "additionalProperties", "example", "examples"].includes(key)));
      if (Object.keys(constraints).length) out.push(`Schema attributes: ${escapeText(JSON.stringify(constraints))}`, "");
      for (const [name, field] of Object.entries(node.properties || {})) {
        counts.fieldOccurrences++;
        let fact = field;
        if (field.$ref) fact = resolvePointer(source.document, field.$ref);
        if (described(field) || described(fact)) counts.sourceDescribed++; else counts.missingDescriptions++;
        out.push(`- Field ${escapeText(name)} — Required: ${Array.isArray(node.required) ? node.required.includes(name) ? "true" : "false" : "Not specified"}; readOnly: ${specified(field, "readOnly")}; default: ${specified(field, "default")}.`, "");
        schema(field, `${pointer}/properties/${token(name)}`, `${label}.${name}`, seen);
      }
      for (const kind of ["allOf", "oneOf", "anyOf"]) {
        (node[kind] || []).forEach((variant, i) => schema(variant, `${pointer}/${kind}/${i}`, `${label} ${kind} variant ${i + 1} (independent)`, seen));
      }
      for (const key of ["items", "not", "additionalProperties"]) {
        if (node[key] && typeof node[key] === "object") schema(node[key], `${pointer}/${key}`, `${label} ${key}`, seen);
      }
    }
    function content(handle, label) {
      if (!handle) return;
      out.push(`### ${label}`, "", description(handle.resolved), "", cite(handle.pointer), "");
      for (const [media, value] of Object.entries(handle.resolved.content || {})) {
        const base = handle.node.$ref || handle.pointer;
        schema(value.schema, `${base}/content/${token(media)}/schema`, `${label}: ${media}`);
      }
    }
    for (const op of operations) {
      out.push(`## ${op.kind === "function" ? "Function" : ({ get: "Read", post: "Create", put: "Update", delete: "Delete" }[op.method] || "Operation")} — ${op.method.toUpperCase()} ${escapeText(op.route)} (${escapeText(source.lock.category)})`, "",
        escapeText(op.operation.summary || ""), "", description(op.operation), "", cite(op.pointer), "", "### Query parameters", "");
      for (const p of op.query) {
        out.push(`#### ${escapeText(p.resolved.name)}`, "", description(p.resolved), "",
          `Required: ${specified(p.resolved, "required")}.`, "", cite(p.pointer), "");
        schema(p.resolved.schema, `${p.node.$ref || p.pointer}/schema`, `Query ${p.resolved.name}`);
      }
      content(op.request, "Request");
      for (const response of op.responses) content(response, `Response ${response.status}`);
    }
  }
  const evidence = regexEvidence(allOperations);
  out.push("## Regular-expression search", "");
  if (!evidence.length) out.push("Unknown: target collection query descriptions do not establish an explicit supported regex modifier. No executable request is inferred.", "");
  for (const e of evidence) {
    out.push(`### ${escapeText(e.name)}`, "", escapeText(e.description), "",
      `State: ${e.state}. Source pointer: ${escapeText(e.pointer)}`, "");
    if (e.disallowedScope) out.push(`Disallowed scope: ${escapeText(e.disallowedScope)}. This is not a global prohibition.`, "");
    if (!e.executable) {
      out.push("Executable request: false. No positive supported regex operator evidence is independently established; no URL template is inferred.", "");
      continue;
    }
    out.push(
      "Text URL template only; preserve the source conditions above and URL-encode the chosen pattern:", "",
      escapeText(`https://{grid}/wapi/v2.14${e.route}?${e.name}~={encoded-pattern}`), "");
  }
  const states = new Set(evidence.map(e => e.state));
  return { markdown: out.join("\n"), counts,
    regexState: states.has("conditional") || states.size > 1 ? "conditional" : evidence[0]?.state || "unknown" };
}

export function renderReference(sources, claimLedger = null) {
  validateClaimLedger(claimLedger);
  const objects = [...new Set(sources.flatMap(s => s.index.objects))].sort();
  const pages = new Map(), coverage = { version: "2.14", objects: objects.length, fieldOccurrences: 0,
    sourceDescribed: 0, missingDescriptions: 0, gleanReviewed: 0,
    gleanReviewedClaims: 0, gleanReviewedFieldTargets: 0,
    regexStates: { supported: 0, unsupported: 0, conditional: 0, unknown: 0 } };
  const relevantClaims = claimLedger?.claims.filter(c => c.targets.some(t => objects.includes(t.object))) || [];
  coverage.gleanReviewedClaims = relevantClaims.length;
  coverage.gleanReviewedFieldTargets = new Set(relevantClaims.flatMap(c => c.targets
    .filter(t => objects.includes(t.object)).map(t => JSON.stringify([t.object, t.field])))).size;
  for (const object of objects) {
    const result = renderObject(object, sources, claimLedger);
    const filename = `${slug(object)}.md`;
    if (pages.has(filename)) throw new Error(`slug collision: ${object}`);
    pages.set(filename, result.markdown);
    for (const key of Object.keys(result.counts)) coverage[key] += result.counts[key];
    coverage.regexStates[result.regexState]++;
  }
  return { pages, coverage };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length > 2) throw new Error("usage: render-official-reference.mjs (offline preview only)");
    const { sources } = await loadSources();
    const claimLedger = JSON.parse(await fs.readFile(new URL("../sources/nios-9.1-operational-claims.json", import.meta.url), "utf8"));
    const { pages, coverage } = renderReference(sources, claimLedger);
    const destination = fileURLToPath(new URL("../test-results/wapi214-preview/reference/", import.meta.url));
    await fs.mkdir(destination, { recursive: true });
    for (const [name, markdown] of pages) await fs.writeFile(path.join(destination, name), markdown);
    await fs.writeFile(path.join(destination, "coverage.json"), JSON.stringify(coverage, null, 2) + "\n");
    console.log(JSON.stringify(coverage));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
