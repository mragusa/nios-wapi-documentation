import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { createHash } from "node:crypto";
import { COMMIT, loadSources, resolvePointer } from "./official-wapi-source.mjs";

const methods = new Set(["get", "post", "put", "delete", "patch", "head", "options", "trace"]);
const escape = value => value.replace(/~/g, "~0").replace(/\//g, "~1");
export const DEFAULT_OUTPUT = fileURLToPath(new URL("../test-results/wapi214-preview/openapi.json", import.meta.url));
const canonical = value => Array.isArray(value) ? value.map(canonical)
  : value && typeof value === "object"
    ? Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])])) : value;
export const serializeBundle = document => `${JSON.stringify(canonical(document), null, 2)}\n`;

// Do not dereference schemas: alternatives and all upstream constraints remain intact.
export function bundleSources(sources) {
  const output = {
    openapi: "3.0.0", info: { title: "Official Infoblox WAPI", version: "2.14" },
    servers: [{ url: "https://example.infoblox.local/wapi/v2.14" }],
    tags: [], paths: {}, components: {},
    "x-documentation-note": "Upstream contracts and examples are preserved, not normalized or validated. Examples are unvalidated and are not execution instructions.",
    "x-wapi-source": { commit: COMMIT, version: "2.14", sources: [] },
  };
  const categories = new Set(), ids = new Set(), tagNames = new Map();
  for (const { lock, document, index } of [...sources].sort((a, b) => a.lock.category.localeCompare(b.lock.category, "en"))) {
    const category = lock.category;
    if (!/^[a-z]+$/.test(category) || categories.has(category)) throw new Error(`duplicate/invalid category: ${category}`);
    categories.add(category);
    if (document.info?.version !== "2.14" || lock.version !== "2.14" || document.openapi !== "3.0.0") throw new Error(`${category}: version/dialect mismatch`);
    const namespace = name => `${category}__${name}`;
    const ref = value => {
      resolvePointer(document, value);
      if (value === "#") throw new Error("root reference cannot be preserved in a combined document");
      const parts = decodeURIComponent(value.slice(2)).split("/").map(p => p.replace(/~1/g, "/").replace(/~0/g, "~"));
      if (parts[0] === "components" && parts.length >= 3) parts[2] = namespace(parts[2]);
      else if (parts[0] !== "paths") throw new Error(`unsupported local reference in bundle: ${value}`);
      return `#/${parts.map(escape).join("/")}`;
    };
    const security = requirements => requirements.map(requirement => Object.fromEntries(Object.entries(requirement).map(([name, scopes]) => {
      if (!Object.hasOwn(document.components?.securitySchemes || {}, name)) throw new Error(`unresolved security scheme: ${name}`);
      return [namespace(name), structuredClone(scopes)];
    })));
    const rewrite = node => {
      if (Array.isArray(node)) return node.map(rewrite);
      if (!node || typeof node !== "object") return node;
      const result = Object.fromEntries(Object.entries(node).map(([key, value]) => [key, key === "$ref" ? ref(value) : rewrite(value)]));
      if (node.discriminator?.mapping) {
        result.discriminator.mapping = Object.fromEntries(Object.entries(node.discriminator.mapping).map(([key, value]) => [
          key, ref(value.startsWith("#") || value.includes("/") || value.includes(":") ? value : `#/components/schemas/${escape(value)}`),
        ]));
      }
      return result;
    };
    for (const [section, entries] of Object.entries(document.components || {})) {
      output.components[section] ??= {};
      for (const [name, value] of Object.entries(entries)) {
        const key = namespace(name);
        if (Object.hasOwn(output.components[section], key)) throw new Error(`component collision: ${key}`);
        output.components[section][key] = rewrite(value);
      }
    }
    for (const tag of document.tags || []) {
      if (tagNames.has(tag.name)) {
        if (!isDeepStrictEqual(tagNames.get(tag.name), tag)) throw new Error(`tag collision: ${tag.name}`);
      } else {
        tagNames.set(tag.name, tag);
        output.tags.push(structuredClone(tag));
      }
    }
    let operationCount = 0;
    for (const [route, rawItem] of Object.entries(document.paths || {})) {
      // Path-item references cannot safely be combined with sibling operations.
      if (rawItem.$ref) throw new Error(`unsupported path-item reference: ${route}`);
      const item = rewrite(rawItem);
      for (const method of methods) {
        if (!Object.hasOwn(item, method)) continue;
        const operation = item[method], original = rawItem[method];
        if (operation.$ref) throw new Error(`unsupported operation reference: ${route}`);
        const originalId = original.operationId;
        // Upstream reuses IDs (notably FileopRead); retain the original in provenance.
        const safeId = String(originalId ?? "operation").replace(/[^A-Za-z0-9_-]/g, "_");
        const routeHash = createHash("sha256").update(route).digest("hex").slice(0, 16);
        operation.operationId = namespace(`${safeId}__${method}__${routeHash}`);
        if (ids.has(operation.operationId)) throw new Error(`operationId collision: ${operation.operationId}`);
        ids.add(operation.operationId);
        operation["x-wapi-source"] = { category, path: route, method, ...(originalId === undefined ? {} : { operationId: originalId }) };
        operation.security = security(original.security ?? document.security ?? []);
        operationCount++;
      }
      if (!Object.hasOwn(output.paths, route)) output.paths[route] = item;
      else {
        const target = output.paths[route];
        const metadata = value => Object.fromEntries(Object.entries(value).filter(([key]) => !methods.has(key)));
        // Strict equality also covers parameters, servers, summaries and extensions.
        if (!isDeepStrictEqual(metadata(target), metadata(item))) throw new Error(`path-level conflict: ${route}`);
        for (const method of methods) if (Object.hasOwn(item, method)) {
          if (Object.hasOwn(target, method)) throw new Error(`path/method collision: ${method} ${route}`);
          target[method] = item[method];
        }
      }
    }
    output["x-wapi-source"].sources.push({
      category, url: lock.url, sha256: lock.sha256, bytes: lock.bytes, commit: COMMIT,
      paths: Object.keys(document.paths || {}).length, operations: operationCount,
      objects: index?.objects?.length ?? null,
      components: Object.fromEntries(Object.entries(document.components || {}).map(([key, entries]) => [key, Object.keys(entries).length])),
    });
  }
  const check = node => {
    if (!node || typeof node !== "object") return;
    if (Object.hasOwn(node, "$ref")) resolvePointer(output, node.$ref);
    if (node.discriminator?.mapping) for (const value of Object.values(node.discriminator.mapping)) resolvePointer(output, value);
    for (const value of Object.values(node)) check(value);
  };
  check(output);
  return output;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length !== 2) throw new Error("usage: bundle-official-openapi.mjs (offline; writes ignored preview only)");
    const { sources } = await loadSources();
    const document = bundleSources(sources);
    await fs.mkdir(path.dirname(DEFAULT_OUTPUT), { recursive: true });
    await fs.writeFile(DEFAULT_OUTPUT, serializeBundle(document));
    console.log(`Bundled ${sources.length} categories to ${DEFAULT_OUTPUT}`);
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
