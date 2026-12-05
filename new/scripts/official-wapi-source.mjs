import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

export const COMMIT = "316cc8017f562d7672894f0018781d6a5b85d513";
export const MANIFEST = fileURLToPath(new URL("../sources/wapi-2.14.manifest.json", import.meta.url));
export const CACHE = fileURLToPath(new URL("../.cache/wapi/2.14/", import.meta.url));
const methods = new Set(["get", "post", "put", "delete", "patch", "head", "options", "trace"]);
const digest = bytes => createHash("sha256").update(bytes).digest("hex");
const escape = key => key.replace(/~/g, "~0").replace(/\//g, "~1");

// References remain category-local. No dereferencing/merging of schema alternatives.
export function resolvePointer(document, ref) {
  if (ref === "#") return document;
  if (typeof ref !== "string" || !ref.startsWith("#/")) throw new Error(`external/unsupported reference: ${ref}`);
  let node = document;
  for (const key of decodeURIComponent(ref.slice(2)).split("/").map(k => k.replace(/~1/g, "/").replace(/~0/g, "~"))) {
    if (!node || typeof node !== "object" || !Object.hasOwn(node, key)) throw new Error(`unresolved reference: ${ref}`);
    node = node[key];
  }
  return node;
}

export function fieldFacts(parent, name) {
  const field = parent.properties?.[name] ?? {};
  return {
    required: Object.hasOwn(parent, "required") ? parent.required.includes(name) : "unknown",
    default: Object.hasOwn(field, "default") ? { present: true, value: field.default } : { present: false },
  };
}

export function indexDocument(document, category) {
  const resolve = (node, seen = new Set()) => {
    if (!node?.$ref) return node;
    if (seen.has(node.$ref)) throw new Error(`cyclic reference handle: ${node.$ref}`);
    return resolve(resolvePointer(document, node.$ref), new Set([...seen, node.$ref]));
  };
  const handle = (node, pointer) => ({ node, pointer, resolved: resolve(node) });
  const operations = [], objects = new Set();
  for (const [route, rawItem] of Object.entries(document.paths)) {
    const item = resolve(rawItem), parts = route.split("/").filter(Boolean);
    const object = parts[0];
    const kind = !object || /[{}]/.test(object) ? "generic" : parts.length === 1 ? "collection"
      : parts.length === 2 && /^\{[^}]+\}$/.test(parts[1]) ? "reference" : "function";
    for (const [method, rawOperation] of Object.entries(item)) {
      if (!methods.has(method)) continue;
      if (kind === "collection" || kind === "reference") objects.add(object);
      const operation = resolve(rawOperation), pointer = `#/paths/${escape(route)}/${method}`;
      const parameters = [...(item.parameters || []).map((node, i) => handle(node, `#/paths/${escape(route)}/parameters/${i}`)),
        ...(operation.parameters || []).map((node, i) => handle(node, `${pointer}/parameters/${i}`))];
      operations.push({
        category, object: kind === "generic" ? null : object, kind, route, method, pointer,
        node: rawOperation, operation, parameters,
        query: parameters.filter(p => p.resolved.in === "query"),
        request: operation.requestBody ? handle(operation.requestBody, `${pointer}/requestBody`) : null,
        responses: Object.entries(operation.responses || {}).map(([status, node]) => ({
          status, ...handle(node, `${pointer}/responses/${escape(status)}`),
        })),
      });
    }
  }
  return { category, objects: [...objects].sort(), operations, resolve: ref => resolvePointer(document, ref) };
}

export function validateSource(bytes, lock) {
  if (bytes.length !== lock.bytes || digest(bytes) !== lock.sha256) throw new Error(`${lock.category}: integrity mismatch (bytes/SHA-256)`);
  const document = JSON.parse(bytes.toString("utf8"));
  if (document.info?.version !== lock.version || lock.version !== "2.14") throw new Error(`${lock.category}: version mismatch`);
  if (document.openapi !== lock.dialect) throw new Error(`${lock.category}: dialect mismatch`);
  if (!Array.isArray(document.servers) || !document.servers.length ||
      document.servers.some(s => typeof s.url !== "string" || !s.url.endsWith(lock.serverPath)) ||
      lock.serverPath !== "/wapi/v2.14") throw new Error(`${lock.category}: server version mismatch`);
  const walk = node => {
    if (!node || typeof node !== "object") return;
    if (Object.hasOwn(node, "$ref")) resolvePointer(document, node.$ref);
    for (const value of Object.values(node)) walk(value);
  };
  walk(document);
  const index = indexDocument(document, lock.category);
  if (JSON.stringify(index.objects) !== JSON.stringify(lock.expectedObjects)) throw new Error(`${lock.category}: object inventory mismatch`);
  return { document, index };
}

export async function readManifest(filename = MANIFEST) {
  const manifest = JSON.parse(await fs.readFile(filename, "utf8"));
  if (manifest.commit !== COMMIT || manifest.version !== "2.14" || !manifest.categories?.length) throw new Error("invalid pinned manifest");
  const seen = new Set();
  for (const lock of manifest.categories) {
    if (!/^[a-z]+$/.test(lock.category) || seen.has(lock.category) ||
        lock.url !== `https://raw.githubusercontent.com/infobloxopen/nios-swagger/${COMMIT}/swagger-ui/openspec/v2.14/${lock.category}.json` ||
        !/^[a-f0-9]{64}$/.test(lock.sha256) || !Number.isSafeInteger(lock.bytes) || lock.bytes <= 0 ||
        lock.bytes > 64 * 1024 * 1024) throw new Error("invalid category lock");
    seen.add(lock.category);
  }
  return manifest;
}

export async function loadSources({ manifestPath = MANIFEST, cacheDir = CACHE } = {}) {
  const manifest = await readManifest(manifestPath), sources = [];
  for (const lock of manifest.categories) {
    let bytes;
    try { bytes = await fs.readFile(path.join(cacheDir, `${lock.category}.json`)); }
    catch (error) {
      if (error.code === "ENOENT") throw new Error(`${lock.category}: missing source; explicit --fetch required`);
      throw error;
    }
    sources.push({ lock, bytes, ...validateSource(bytes, lock) });
  }
  return { manifest, sources };
}

// Only missing entries are acquired. Existing mismatches fail, never overwrite.
export async function acquireSources({ fetch: allowNetwork = false, manifestPath = MANIFEST, cacheDir = CACHE, fetchImpl = globalThis.fetch } = {}) {
  if (!allowNetwork) return loadSources({ manifestPath, cacheDir });
  const manifest = await readManifest(manifestPath);
  for (const lock of manifest.categories) {
    const filename = path.join(cacheDir, `${lock.category}.json`);
    try { validateSource(await fs.readFile(filename), lock); continue; }
    catch (error) { if (error.code !== "ENOENT") throw error; }
    const response = await fetchImpl(lock.url, { redirect: "error", signal: AbortSignal.timeout(30_000) });
    if (response.status !== 200) { await response.body?.cancel(); throw new Error(`${lock.category}: HTTP ${response.status}`); }
    const chunks = [];
    let size = 0;
    for await (const chunk of response.body) {
      size += chunk.length;
      if (size > lock.bytes) throw new Error(`${lock.category}: download size limit exceeded`);
      chunks.push(chunk);
    }
    const bytes = Buffer.concat(chunks);
    validateSource(bytes, lock);
    await fs.mkdir(cacheDir, { recursive: true });
    await fs.writeFile(filename, bytes, { flag: "wx" });
  }
  return loadSources({ manifestPath, cacheDir });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const args = process.argv.slice(2);
    if (args.some(a => !["--check", "--fetch"].includes(a))) throw new Error("usage: official-wapi-source.mjs [--check] [--fetch]");
    const { sources } = await acquireSources({ fetch: args.includes("--fetch") });
    console.log(`WAPI 2.14: ${sources.length} categories, ${sources.reduce((n, s) => n + s.index.objects.length, 0)} category objects, ${sources.reduce((n, s) => n + s.index.operations.length, 0)} operations; ${sources.length}/${sources.length} hashes verified`);
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
