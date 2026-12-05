import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { validateSource, indexDocument, fieldFacts, loadSources, acquireSources, resolvePointer } from "./official-wapi-source.mjs";

function fixture(change = () => {}) {
  const document = {
    openapi: "3.0.0", info: { version: "2.14" }, servers: [{ url: "https://example.invalid/wapi/v2.14" }],
    paths: {
      "/thing": { get: { parameters: [{ in: "query", name: "x", schema: { type: "string" } }],
        responses: { 200: { content: { "application/json": { schema: { $ref: "#/components/schemas/Thing" } } } } } } },
      "/thing/{reference}": { put: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Thing" } } } }, responses: {} } },
      "/thing/{reference}/run": { post: { responses: {} } },
      "/{reference}/run": { post: { responses: {} } },
    },
    components: { schemas: { Thing: { oneOf: [{ type: "string" }, { allOf: [{ type: "object" }], anyOf: [{ type: "null" }, { type: "number" }] }] } } },
  };
  change(document);
  const bytes = Buffer.from(JSON.stringify(document));
  return { document, bytes, lock: { category: "fixture", bytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex"),
    version: "2.14", dialect: "3.0.0", serverPath: "/wapi/v2.14", expectedObjects: ["thing"] } };
}

test("integrity, declared version, dialect and server are enforced", () => {
  const { bytes, lock } = fixture();
  assert.throws(() => validateSource(Buffer.concat([bytes, Buffer.from(" ")]), lock), /integrity/);
  assert.throws(() => validateSource(bytes, { ...lock, sha256: "0".repeat(64) }), /integrity/);
  for (const change of [d => d.info.version = "2.13.7", d => d.openapi = "3.1.0", d => d.servers[0].url += "/wrong"]) {
    const f = fixture(change);
    assert.throws(() => validateSource(f.bytes, f.lock), /mismatch/);
  }
});

test("lossless alternatives and per-operation contexts remain accessible", () => {
  const { bytes, lock, document } = fixture(), result = validateSource(bytes, lock);
  assert.deepEqual(result.document, document);
  assert.deepEqual(result.index.resolve("#/components/schemas/Thing"), document.components.schemas.Thing);
  assert.equal(result.index.operations[0].query[0].resolved.schema.type, "string");
  assert.match(result.index.operations[0].responses[0].pointer, /responses\/200$/);
  assert.ok(result.index.operations[1].request.resolved.content["application/json"].schema.$ref);
  assert.deepEqual(result.index.objects, ["thing"]);
  assert.deepEqual(result.index.operations.map(o => o.kind), ["collection", "reference", "function", "generic"]);
});

test("references are local to their category and external or missing targets fail", () => {
  for (const ref of ["other.json#/components/schemas/Thing", "#/components/schemas/Missing"]) {
    const f = fixture(d => d.components.schemas.Thing = { $ref: ref });
    assert.throws(() => validateSource(f.bytes, f.lock), /reference/);
  }
  const a = fixture(), b = fixture(d => d.components.schemas.Thing = { type: "boolean" });
  assert.notDeepEqual(indexDocument(a.document, "a").resolve("#/components/schemas/Thing"),
    indexDocument(b.document, "b").resolve("#/components/schemas/Thing"));
  assert.throws(() => resolvePointer({}, "#/missing"), /unresolved/);
});

test("required unknown and absent defaults differ from explicit falsy defaults", () => {
  for (const value of [null, false, 0]) assert.deepEqual(fieldFacts({ properties: { x: { default: value } } }, "x"),
    { required: "unknown", default: { present: true, value } });
  assert.deepEqual(fieldFacts({ properties: { use_x: { type: "string" } } }, "use_x"),
    { required: "unknown", default: { present: false } });
  assert.equal(fieldFacts({ required: [], properties: { x: {} } }, "x").required, false);
  assert.equal(fieldFacts({ required: ["x"] }, "x").required, true);
});

test("missing cache fails offline with no implicit acquisition", async () => {
  const cacheDir = new URL("../sources/intentionally-missing-cache/", import.meta.url).pathname;
  await assert.rejects(loadSources({ cacheDir }), /missing source/);
  await assert.rejects(acquireSources({ cacheDir, fetchImpl: () => { throw new Error("network called"); } }), /missing source/);
});
