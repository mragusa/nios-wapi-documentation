import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

export const COMMIT = "316cc8017f562d7672894f0018781d6a5b85d513";
export const CATEGORIES = "acl cloud dhcp discovery dns dtc federatedrealms grid ipam microsoftserver misc notification parentalcontrol rir rpz security smartfolder threatinsight threatprotection".split(" ");
const METHODS = new Set(["get", "post", "put", "delete", "patch", "head", "options", "trace"]);
const urlFor = (version, category) => `https://raw.githubusercontent.com/infobloxopen/nios-swagger/${COMMIT}/swagger-ui/openspec/v${version}/${category}.json`;
const hash = data => createHash("sha256").update(data).digest("hex");
const sorted = value => Array.isArray(value) ? value.map(sorted) : value && typeof value === "object" ? Object.fromEntries(Object.keys(value).sort().map(k => [k, sorted(value[k])])) : value;
const encode = value => JSON.stringify(sorted(value));
const record = value => value !== null && typeof value === "object" && !Array.isArray(value);

export function inventory(spec, category) {
  if (!record(spec) || !/^3\./.test(spec.openapi || "") || !record(spec.paths) || !record(spec.components?.schemas)) throw new Error(`${category}: expected OpenAPI 3 paths and schemas`);
  function resolve(node, seen = new Set()) {
    if (!record(node)) throw new Error(`${category}: invalid schema/reference`);
    if (!node.$ref) return node;
    const ref = node.$ref;
    if (typeof ref !== "string" || !ref.startsWith("#/") || seen.has(ref)) throw new Error(`${category}: unsupported/cyclic reference ${ref}`);
    let target = spec;
    for (const part of ref.slice(2).split("/").map(p => p.replace(/~1/g, "/").replace(/~0/g, "~"))) {
      if (!record(target) || !Object.hasOwn(target, part)) throw new Error(`${category}: unresolved reference ${ref}`);
      target = target[part];
    }
    return { ...resolve(target, new Set([...seen, ref])), ...Object.fromEntries(Object.entries(node).filter(([k]) => k !== "$ref")) };
  }
  // Validate every reachable reference, including parameter and function schemas.
  function validate(node, seen = new Set()) {
    if (!node || typeof node !== "object") return;
    if (node.$ref) {
      if (seen.has(node.$ref)) return;
      validate(resolve(node), new Set([...seen, node.$ref]));
    }
    for (const [key, child] of Object.entries(node)) if (key !== "$ref") validate(child, seen);
  }
  validate(spec.paths);
  const operations = {}, objects = {};
  function fields(schema, prefix = "", active = new Set(), result = {}) {
    const identity = schema.$ref;
    if (identity && active.has(identity)) return result;
    const next = new Set(active);
    if (identity) next.add(identity);
    const s = resolve(schema);
    for (const branch of ["allOf", "oneOf", "anyOf"]) for (const part of s[branch] || []) fields(part, prefix, next, result);
    if (s.items) fields(s.items, `${prefix}[]`, next, result);
    for (const [name, raw] of Object.entries(s.properties || {})) {
      const field = resolve(raw), key = prefix ? `${prefix}.${name}` : name;
      result[key] = {
        type: field.type ?? null, format: field.format ?? null, enum: field.enum ?? null,
        required: (s.required || []).includes(name), readOnly: field.readOnly === true,
        writeOnly: field.writeOnly === true, deprecated: field.deprecated === true,
        default: Object.hasOwn(field, "default") ? { present: true, value: field.default } : { present: false },
        description: field.description ?? null,
        deprecationDescription: /deprecat/i.test(field.description || "") ? field.description : null,
        ref: raw.$ref ?? null
      };
      fields(raw, key, next, result);
    }
    return result;
  }
  for (const [route, rawItem] of Object.entries(spec.paths)) {
    const item = resolve(rawItem);
    const segments = route.split("/").filter(Boolean);
    if (!segments.length) throw new Error(`${category}: unsupported root route`);
    const object = segments[0];
    const kind = /[{}]/.test(object) ? "generic" : segments.length === 1 ? "collection" : segments.length === 2 && /^\{[^}]+\}$/.test(segments[1]) ? "reference" : "function";
    for (const [method, rawOperation] of Object.entries(item)) {
      if (!METHODS.has(method)) continue;
      const op = resolve(rawOperation), key = `${category}:${method.toUpperCase()} ${route}`;
      operations[key] = { category, object, route, method, kind, operationId: op.operationId ?? null, deprecated: op.deprecated === true };
      if (kind === "function" || kind === "generic") continue;
      const objectKey = `${category}:${object}`;
      const entry = objects[objectKey] ||= { category, object, schemas: {} };
      function content(holder, context) {
        if (!holder) return;
        const body = resolve(holder);
        for (const [media, value] of Object.entries(body.content || {})) {
          if (!value.schema) continue;
          entry.schemas[`${method.toUpperCase()} ${route} ${context} ${media}`] = { ref: value.schema.$ref ?? null, fields: fields(value.schema) };
        }
      }
      content(op.requestBody, "request");
      for (const [status, response] of Object.entries(op.responses || {})) content(response, `response:${status}`);
    }
  }
  return { operations, objects };
}

export function differences(before, after) {
  const added = [], removed = [], changed = [];
  function visit(a, b, location) {
    for (const key of [...new Set([...Object.keys(a), ...Object.keys(b)])].sort()) {
      const at = [...location, key];
      if (!Object.hasOwn(a, key)) added.push({ path: at, after: b[key] });
      else if (!Object.hasOwn(b, key)) removed.push({ path: at, before: a[key] });
      else if (encode(a[key]) !== encode(b[key])) {
        if (record(a[key]) && record(b[key])) visit(a[key], b[key], at);
        else changed.push({ path: at, before: a[key], after: b[key] });
      }
    }
  }
  visit(before, after, []);
  return { interpretation: "Observed spec differences only; absence is not confirmed runtime removal.", added, removed, changed };
}

export async function loadVersion(version, { directory, fetchOfficial = false, output, categories = CATEGORIES }) {
  const sources = [], combined = { operations: {}, objects: {} };
  for (const category of categories) {
    const url = urlFor(version, category);
    let bytes;
    if (fetchOfficial) {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
      // Bound memory even if the remote server returns an unexpected payload.
      const chunks = [];
      let size = 0;
      for await (const chunk of response.body) {
        size += chunk.length;
        if (size > 40 * 1024 * 1024) throw new Error(`${url}: exceeds 40 MiB limit`);
        chunks.push(chunk);
      }
      bytes = Buffer.concat(chunks);
    } else {
      if (!directory) throw new Error("Offline mode requires both --before-dir and --after-dir");
      bytes = await fs.readFile(path.join(directory, `${category}.json`));
    }
    const spec = JSON.parse(bytes.toString("utf8"));
    if (spec.info?.version !== version || !Array.isArray(spec.servers) || !spec.servers.length ||
        !spec.servers.every(server => typeof server.url === "string" && server.url.endsWith(`/wapi/v${version}`))) {
      throw new Error(`${category}: expected info.version ${version} and servers ending /wapi/v${version}`);
    }
    const data = inventory(spec, category);
    Object.assign(combined.operations, data.operations);
    Object.assign(combined.objects, data.objects);
    sources.push({ category, version, pinnedUrl: url, commit: COMMIT, sha256: hash(bytes), bytes: bytes.length, input: fetchOfficial ? "official-fetch" : "offline-unverified-origin" });
    if (fetchOfficial && output) {
      const dir = path.join(output, `v${version}`);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, `${category}.json`), bytes);
    }
  }
  return { version, sources, ...combined };
}

export function compactSummary(before, after) {
  const objectAdded = Object.keys(after.objects).filter(key => !Object.hasOwn(before.objects, key)).sort();
  const objectRemoved = Object.keys(before.objects).filter(key => !Object.hasOwn(after.objects, key)).sort();
  // Membership is schema-context-qualified, not a count of unique WAPI field names.
  function flatten(snapshot) {
    const result = new Map();
    for (const [object, entry] of Object.entries(snapshot.objects)) {
      for (const [context, schema] of Object.entries(entry.schemas)) {
        for (const [field, attributes] of Object.entries(schema.fields)) result.set(JSON.stringify([object, context, field]), attributes);
      }
    }
    return result;
  }
  const a = flatten(before), b = flatten(after);
  const attributeChanges = {};
  let added = 0, removed = 0, changedFields = 0;
  for (const [key, attributes] of a) {
    if (!b.has(key)) { removed++; continue; }
    let changed = false;
    for (const attribute of new Set([...Object.keys(attributes), ...Object.keys(b.get(key))])) {
      if (encode(attributes[attribute]) !== encode(b.get(key)[attribute])) {
        attributeChanges[attribute] = (attributeChanges[attribute] || 0) + 1;
        changed = true;
      }
    }
    if (changed) changedFields++;
  }
  for (const key of b.keys()) if (!a.has(key)) added++;
  function lifecycle(snapshot, fields) {
    return {
      fieldOccurrences: fields.size,
      fieldDeprecatedTrue: [...fields.values()].filter(field => field.deprecated).length,
      fieldDeprecationTextOccurrences: [...fields.values()].filter(field => field.deprecationDescription !== null).length,
      operationDeprecatedTrue: Object.values(snapshot.operations).filter(op => op.deprecated).length
    };
  }
  const sourceHashes = before.sources.map(source => {
    const match = after.sources.find(other => other.category === source.category);
    return { category: source.category, beforeSha256: source.sha256, afterSha256: match?.sha256 ?? null, identical: source.sha256 === match?.sha256 };
  });
  return {
    interpretation: "Observed static spec differences, not confirmed runtime lifecycle. Deprecation text is not a confirmed lifecycle status.",
    membershipUnit: "[category:object, method/route/request-or-response/media context, nested field path]; includes contexts on added/removed objects",
    requiredContext: "required is evaluated against the immediate containing schema required array, not requestBody.required",
    objects: { added: objectAdded, removed: objectRemoved },
    fields: { added, removed, changedFields, attributeChanges },
    before: { version: before.version, sources: before.sources.length, operations: Object.keys(before.operations).length, objects: Object.keys(before.objects).length, ...lifecycle(before, a) },
    after: { version: after.version, sources: after.sources.length, operations: Object.keys(after.operations).length, objects: Object.keys(after.objects).length, ...lifecycle(after, b) },
    sourceHashes
  };
}

async function main() {
  const args = process.argv.slice(2), options = {};
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--fetch") options.fetchOfficial = true;
    else if (["--before-dir", "--after-dir", "--output"].includes(arg) && args[i + 1] && !args[i + 1].startsWith("--")) options[arg.slice(2)] = args[++i];
    else throw new Error(`Unknown or incomplete argument: ${arg}`);
  }
  if (options.fetchOfficial && (options["before-dir"] || options["after-dir"])) throw new Error("--fetch cannot be combined with offline directories");
  const output = path.resolve(options.output || fileURLToPath(new URL("../test-results/wapi-comparison", import.meta.url)));
  const allowed = path.resolve(fileURLToPath(new URL("../test-results/wapi-comparison", import.meta.url)));
  if (output !== allowed && !output.startsWith(`${allowed}${path.sep}`)) throw new Error("Output must remain under new/test-results/wapi-comparison");
  const before = await loadVersion("2.13.7", { directory: options["before-dir"], fetchOfficial: options.fetchOfficial, output });
  const after = await loadVersion("2.14", { directory: options["after-dir"], fetchOfficial: options.fetchOfficial, output });
  const report = {
    schema: "wapi-official-spec-comparison-v1", commit: COMMIT, categories: CATEGORIES,
    limitations: ["Static published OpenAPI only; not runtime validation or exhaustive WAPI parity.", "Fields are schema-context-qualified, including response wrappers and nested properties; alternatives are merged, not runtime constraints.", "Recursive schemas stop at repeated references; function operations are inventoried but excluded from object fields.", "Offline input provenance is unverified; pinned URLs identify intended sources, hashes identify actual bytes."],
    before, after, differences: differences({ operations: before.operations, objects: before.objects }, { operations: after.operations, objects: after.objects })
  };
  await fs.mkdir(output, { recursive: true });
  await fs.writeFile(path.join(output, "comparison.json"), `${JSON.stringify(sorted(report), null, 2)}\n`);
  await fs.writeFile(path.join(output, "summary.json"), `${JSON.stringify(sorted(compactSummary(before, after)), null, 2)}\n`);
  console.log(JSON.stringify({ output, before: { sources: before.sources.length, operations: Object.keys(before.operations).length, objects: Object.keys(before.objects).length }, after: { sources: after.sources.length, operations: Object.keys(after.operations).length, objects: Object.keys(after.objects).length }, differences: Object.fromEntries(["added", "removed", "changed"].map(k => [k, report.differences[k].length])) }));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(error => { console.error(error.message); process.exitCode = 1; });
