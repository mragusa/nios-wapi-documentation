import test from "node:test";
import assert from "node:assert/strict";
import { bundleSources, serializeBundle } from "./bundle-official-openapi.mjs";
import { loadSources } from "./official-wapi-source.mjs";

const source = (category = "a") => ({
  lock: { category, version: "2.14", url: "https://example.test/source", sha256: "abc", bytes: 1 },
  index: { objects: ["thing"] },
  document: {
    openapi: "3.0.0", info: { version: "2.14" }, security: [{ auth: [] }],
    paths: { "/thing": { get: { operationId: "read", parameters: [{ $ref: "#/components/parameters/query" }], responses: {} } } },
    components: {
      securitySchemes: { auth: { type: "http", scheme: "basic" } },
      parameters: { query: { name: "auth", in: "query", schema: { type: "string" } } },
      schemas: {
        Thing: { nullable: true, readOnly: true, oneOf: [{ type: "string", enum: ["yes"], example: "no" }, { type: "integer", writeOnly: true }], properties: { security: { type: "string" }, auth: { type: "string" } } },
        Choice: { discriminator: { propertyName: "kind", mapping: { thing: "#/components/schemas/Thing", implicit: "Thing" } } },
      },
    },
  },
});
test("preserves raw alternatives, flags, query names, examples and namespaced security", () => {
  const s = source(), result = bundleSources([s]);
  assert.deepEqual(result.components.schemas.a__Thing, s.document.components.schemas.Thing);
  assert.deepEqual(result.paths["/thing"].get.security, [{ a__auth: [] }]);
  assert.equal(result.paths["/thing"].get.parameters[0].$ref, "#/components/parameters/a__query");
  assert.equal(result.components.parameters.a__query.name, "auth");
  assert.equal(result.paths["/thing"].get["x-wapi-source"].operationId, "read");
  assert.equal(result.servers[0].url, "https://example.infoblox.local/wapi/v2.14");
});
test("discriminator mappings, including implicit schema names, resolve", () => {
  const mapping = bundleSources([source()]).components.schemas.a__Choice.discriminator.mapping;
  assert.deepEqual(mapping, { thing: "#/components/schemas/a__Thing", implicit: "#/components/schemas/a__Thing" });
});
test("same path different methods merges, inherited security remains category-local", () => {
  const a = source(), b = source("b");
  b.document.paths["/thing"] = { post: b.document.paths["/thing"].get };
  b.document.security = [];
  const result = bundleSources([a, b]);
  assert.deepEqual(result.paths["/thing"].post.security, []);
  assert.notEqual(result.paths["/thing"].get.operationId, result.paths["/thing"].post.operationId);
  assert.equal(serializeBundle(result), serializeBundle(bundleSources([b, a])));
});
test("rejects path/method, path-level and category collisions", () => {
  assert.throws(() => bundleSources([source(), source("b")]), /collision/);
  const b = source("b");
  b.document.paths["/thing"] = { servers: [{ url: "https://example.test" }], post: { responses: {} } };
  assert.throws(() => bundleSources([source(), b]), /path-level conflict/);
  assert.throws(() => bundleSources([source(), source()]), /category/);
});
test("rejects missing/external references, missing discriminator and security targets", () => {
  for (const ref of ["#/components/schemas/Missing", "https://example.test/schema"]) {
    const s = source();
    s.document.components.schemas.Bad = { $ref: ref };
    assert.throws(() => bundleSources([s]), /reference/);
  }
  const s = source();
  s.document.components.schemas.Choice.discriminator.mapping.thing = "Missing";
  assert.throws(() => bundleSources([s]), /reference/);
  delete s.document.components.schemas.Choice;
  s.document.security = [{ missing: [] }];
  assert.throws(() => bundleSources([s]), /security scheme/);
});
test("version mismatch fails and duplicate upstream operation IDs become unique", () => {
  const s = source();
  s.document.info.version = "2.13";
  assert.throws(() => bundleSources([s]), /version/);
  s.document.info.version = "2.14";
  s.document.paths["/other"] = structuredClone(s.document.paths["/thing"]);
  const result = bundleSources([s]);
  assert.notEqual(result.paths["/thing"].get.operationId, result.paths["/other"].get.operationId);
  assert.equal(result.paths["/other"].get["x-wapi-source"].operationId, "read");
});
test("special routes and upstream IDs produce URL-safe unique IDs", () => {
  const s = source();
  s.document.paths["/thing"].get.operationId = "read /%:thing";
  s.document.paths["/special:{ref}/%"] = structuredClone(s.document.paths["/thing"]);
  const operations = Object.values(bundleSources([s]).paths).map(item => item.get);
  for (const operation of operations) assert.match(operation.operationId, /^[A-Za-z0-9_-]+$/);
  assert.equal(new Set(operations.map(operation => operation.operationId)).size, 2);
});
test("all actual offline operation IDs are URL-safe and unique", { skip: process.env.WAPI214_INTEGRATION !== "1" }, async () => {
  const { sources } = await loadSources();
  const result = bundleSources(sources), ids = new Set();
  for (const item of Object.values(result.paths)) for (const operation of Object.values(item)) {
    if (!operation?.operationId) continue;
    assert.match(operation.operationId, /^[A-Za-z0-9_-]+$/);
    assert.ok(!ids.has(operation.operationId), operation.operationId);
    ids.add(operation.operationId);
  }
  assert.ok(ids.size > 0);
});
