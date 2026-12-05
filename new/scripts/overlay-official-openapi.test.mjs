import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { loadSources, resolvePointer } from "./official-wapi-source.mjs";
import { classify, enumContradiction, applyOverlay, proposeManifest, MANIFEST, hash, walk } from "./overlay-official-openapi.mjs";

test("bounded classifications preserve meaningful and ambiguous constraints", () => {
  const document = { components: { schemas: { Obj: { type: "object", properties: { a: { type: "string" } } }, Ref: { type: "string" } } } };
  assert.equal(classify({ type: "array", enum: ["label"], items: { $ref: "#/components/schemas/Obj" } }, document), "object-label");
  assert.equal(classify({ type: "array", enum: ["string"], items: { type: "string" } }, document), "string-label");
  for (const node of [
    { type: "array", enum: ["Ref", "Ref"], items: { $ref: "#/components/schemas/Ref" } },
    { type: "array", enum: ["A", "B"], items: { type: "string" } },
    { type: "object", enum: ["Obj"] },
    { type: "string", enum: ["valid"] },
    { type: "array", enum: [["valid"]], items: { type: "string" } },
    { type: "array", enum: ["string"], items: { type: "string", enum: ["meaningful"] } },
  ]) assert.equal(classify(node, document), null);
  assert.equal(enumContradiction("unknown", { type: "string" }, document), false);
  assert.equal(enumContradiction("bad", { type: "string", enum: ["good"] }, document), true);
});

function fixtureSources() {
  const schemas = {
    Obj: { type: "object", properties: { name: { type: "string" } } },
    overlap: { type: "array", enum: ["string"], items: { type: "string", minLength: 2 }, example: ["unknown"] },
    meaningful: { type: "array", enum: ["A", "B"], items: { type: "string" } },
    duplicateLabel: { type: "array", enum: ["Ref"], items: { type: "string", enum: ["Ref", "Ref"] } },
    objectEnum: { type: "object", enum: ["Obj"] },
    validSingleton: { type: "string", enum: ["valid"], example: "valid" },
    validArrayEnum: { type: "array", enum: [["valid"]], items: { type: "string" }, example: ["valid"] },
    structuralReferenceOnly: { type: "object", properties: { child: { $ref: "#/components/schemas/Obj" } }, example: { child: "not-an-object" } },
    resolvedEnum: { type: "string", enum: ["allowed"] },
    invalidResolvedExample: { schema: { $ref: "#/components/schemas/resolvedEnum" }, example: "bad" },
  };
  for (let i = 0; i < 287; i++) schemas[`object${i}`] = { type: "array", enum: ["label"], items: { $ref: "#/components/schemas/Obj" } };
  for (let i = 0; i < 186; i++) schemas[`string${i}`] = { type: "array", enum: ["string"], items: { type: "string", maxLength: 40 } };
  const document = { components: { schemas } };
  const bytes = Buffer.from(JSON.stringify(document));
  return [{ lock: { category: "fixture", url: "https://example.invalid/fixture.json", sha256: hash(bytes) }, document, bytes }];
}

function verifyInventory(sources, manifest, examples) {
  assert.deepEqual(proposeManifest(sources), manifest);
  const originals = sources.map(s => hash(s.document));
  const result = applyOverlay(sources, manifest);
  assert.deepEqual(result.map(s => hash(s.document)), applyOverlay(sources, manifest).map(s => hash(s.document)));
  assert.deepEqual(sources.map(s => hash(s.document)), originals);
  assert.equal(manifest.entries.filter(e => e.action === "quarantine-enum").length, 474);
  assert.equal(manifest.entries.filter(e => e.action === "quarantine-example").length, examples);
  // Overlapping enum/example entries must produce both precise moves.
  for (const entry of manifest.entries) {
    const before = resolvePointer(sources.find(s => s.lock.category === entry.category).document, entry.pointer);
    const after = resolvePointer(result.find(s => s.lock.category === entry.category).document, entry.pointer);
    const key = entry.action === "quarantine-enum" ? "enum" : "example";
    assert.equal(Object.hasOwn(after, key), false);
    assert.deepEqual(after[`x-upstream-invalid-${key}`].value, before[key]);
    if (key === "enum") assert.deepEqual(after.items, before.items);
  }
  // Reverse only authorized moves; every other node/constraint must be identical.
  for (const entry of [...manifest.entries].reverse()) {
    const node = resolvePointer(result.find(s => s.lock.category === entry.category).document, entry.pointer);
    const key = entry.action === "quarantine-enum" ? "enum" : "example";
    node[key] = node[`x-upstream-invalid-${key}`].value;
    delete node[`x-upstream-invalid-${key}`];
  }
  assert.deepEqual(result.map(s => hash(s.document)), originals);
  const missing = structuredClone(manifest);
  missing.entries.pop();
  assert.throws(() => applyOverlay(sources, missing), /inventory/);
  for (const change of [
    e => { delete e.beforeSha256; },
    e => { e.beforeSha256 = "0".repeat(64); },
    e => { e.pointer = "#/missing"; },
    e => { e.action = "change-type"; },
    e => { e.afterSha256 = "0".repeat(64); },
  ]) {
    const stale = structuredClone(manifest); change(stale.entries[0]);
    assert.throws(() => applyOverlay(sources, stale));
  }
  const transformed = applyOverlay(sources, manifest);
  assert.throws(() => applyOverlay(transformed, manifest), /already transformed/);
  const collisionSources = structuredClone(sources.map(({ lock, document }) => ({ lock, document })));
  const first = manifest.entries[0];
  const node = resolvePointer(collisionSources.find(s => s.lock.category === first.category).document, first.pointer);
  node["x-upstream-invalid-enum"] = {};
  const collisionManifest = structuredClone(manifest);
  collisionManifest.entries[0].beforeSha256 = hash(node);
  assert.throws(() => applyOverlay(collisionSources, collisionManifest), /collision/);
}

test("fixture inventory: stale locks, exact changes, collisions, source immutability and explicit rerun policy", () => {
  const sources = fixtureSources();
  const manifest = proposeManifest(sources);
  verifyInventory(sources, manifest, 2);
  const result = applyOverlay(sources, manifest)[0].document.components.schemas;
  const original = sources[0].document.components.schemas;
  for (const name of ["meaningful", "duplicateLabel", "objectEnum", "validSingleton", "validArrayEnum", "structuralReferenceOnly"]) {
    assert.deepEqual(result[name], original[name]);
  }
});

test("locked real inventory and protected enum populations", { skip: process.env.WAPI214_INTEGRATION !== "1" }, async () => {
  const { sources } = await loadSources();
  const manifest = JSON.parse(await fs.readFile(MANIFEST));
  verifyInventory(sources, manifest, 1025);
  const result = applyOverlay(sources, manifest);
  const counts = { string: 0, singletonArray: 0, multiArray: 0, object: 0 };
  // Example quarantine is independent: compare enum and all non-example schema
  // constraints, excluding metadata, rather than pretending examples were retained.
  const constraints = node => Object.fromEntries(Object.entries(node).filter(([key]) => key !== "example" && !key.startsWith("x-")));
  for (const source of sources) walk(source.document, (node, pointer) => {
    if (!Array.isArray(node.enum)) return;
    let population;
    if (node.type === "string") population = "string";
    else if (node.type === "object") population = "object";
    else if (node.type === "array" && !classify(node, source.document)) population = node.enum.length === 1 ? "singletonArray" : "multiArray";
    if (!population) return;
    counts[population]++;
    const after = resolvePointer(result.find(s => s.lock.category === source.lock.category).document, pointer);
    assert.deepEqual(after.enum, node.enum, `${source.lock.category}:${pointer}`);
    assert.deepEqual(constraints(after), constraints(node), `${source.lock.category}:${pointer}`);
  });
  assert.deepEqual(counts, { string: 1187, singletonArray: 56, multiArray: 58, object: 7 });
});
