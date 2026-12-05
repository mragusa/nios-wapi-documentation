import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { inventory, differences, loadVersion, compactSummary } from "./compare-wapi-versions.mjs";

const fixture = properties => ({
  openapi: "3.0.0",
  paths: {
    "/thing": { post: { requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/Shared" } } } } } },
    "/thing/{reference}": { get: { responses: { 200: { content: { "application/json": { schema: { $ref: "#/components/schemas/Shared" } } } } } } },
    "/thing/run": { post: {} }
  },
  components: { schemas: { Shared: { type: "object", properties, required: ["same"] } } }
});

test("category-local refs and schema names do not collide; reference and function routes classified", () => {
  const a = inventory(fixture({ same: { type: "string" } }), "a");
  const b = inventory(fixture({ same: { type: "integer" } }), "b");
  assert.deepEqual(Object.keys({ ...a.objects, ...b.objects }), ["a:thing", "b:thing"]);
  assert.equal(Object.keys(a.objects).length, 1);
  assert.equal(a.operations["a:post /thing/run".replace(":post", ":POST")].kind, "function");
  assert.equal(a.operations["a:GET /thing/{reference}"].kind, "reference");
  assert.equal(a.objects["a:thing"].schemas["POST /thing request application/json"].fields.same.required, true);
});

test("changed, removed and added fields and deprecation metadata", () => {
  const before = inventory(fixture({ same: { type: "string", enum: ["a"] }, old: { type: "boolean" } }), "a");
  const after = inventory(fixture({ same: { type: "integer", readOnly: true, writeOnly: true, deprecated: true, description: "Deprecated since release X" }, new: { type: "string" } }), "a");
  const diff = differences(before, after);
  assert.ok(diff.added.some(x => x.path.at(-1) === "new"));
  assert.ok(diff.removed.some(x => x.path.at(-1) === "old"));
  assert.ok(diff.changed.some(x => x.path.at(-1) === "type"));
  assert.ok(diff.changed.some(x => x.path.at(-1) === "deprecationDescription"));
});

test("invalid documents and unresolved relevant refs fail, including functions", async () => {
  assert.throws(() => inventory({}, "a"), /expected OpenAPI/);
  const invalid = fixture({});
  delete invalid.components.schemas.Shared;
  assert.throws(() => inventory(invalid, "a"), /unresolved/);
  const fn = fixture({});
  fn.paths["/thing/run"].post.requestBody = { $ref: "elsewhere.json" };
  assert.throws(() => inventory(fn, "a"), /unsupported/);
  await assert.rejects(loadVersion("2.14", { categories: ["a"] }), /requires both/);
  await assert.rejects(loadVersion("2.14", { directory: "/nonexistent-wapi-fixture", categories: ["a"] }), /ENOENT/);
});

test("offline source version and server validation matches official shape", async () => {
  const directory = new URL("../test-results/wapi-comparison/fixtures/", import.meta.url);
  await fs.mkdir(directory, { recursive: true });
  const spec = fixture({ value: { type: "string" } });
  spec.info = { version: "2.14" };
  spec.servers = [{ url: "https://{NIOS_Grid_IP}/wapi/v2.14" }];
  const write = () => fs.writeFile(new URL("a.json", directory), JSON.stringify(spec));
  await write();
  const loaded = await loadVersion("2.14", { directory: directory.pathname, categories: ["a"] });
  assert.equal(loaded.sources[0].input, "offline-unverified-origin");
  spec.info.version = "2.13.7";
  await write();
  await assert.rejects(loadVersion("2.14", { directory: directory.pathname, categories: ["a"] }), /expected info.version/);
  spec.info.version = "2.14";
  spec.servers[0].url = "https://example.invalid/wapi/v2.13.7";
  await write();
  await assert.rejects(loadVersion("2.14", { directory: directory.pathname, categories: ["a"] }), /servers ending/);
});

test("compact summary distinguishes membership, attributes and lifecycle text", () => {
  const before = { ...inventory(fixture({ same: { type: "string", default: null, description: "old" }, old: { type: "string" } }), "a"), sources: [], version: "before" };
  const after = { ...inventory(fixture({ same: { type: "string", default: "new", description: "Deprecated wording only" }, added: { type: "string", deprecated: true } }), "a"), sources: [], version: "after" };
  const generic = fixture({});
  generic.paths["/{reference}"] = { get: {} };
  assert.equal(Object.keys(inventory(generic, "a").objects).length, 1);
  const summary = compactSummary(before, after);
  assert.deepEqual(summary.objects, { added: [], removed: [] });
  assert.equal(summary.fields.added, 2);
  assert.equal(summary.fields.removed, 2);
  assert.equal(summary.fields.attributeChanges.default, 2);
  assert.equal(summary.fields.attributeChanges.description, 2);
  assert.equal(summary.after.fieldDeprecatedTrue, 2);
  assert.equal(summary.after.fieldDeprecationTextOccurrences, 2);
  after.objects["a:extra"] = { schemas: {} };
  delete after.objects["a:thing"];
  assert.deepEqual(compactSummary(before, after).objects, { added: ["a:extra"], removed: ["a:thing"] });
});
