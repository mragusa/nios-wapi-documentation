import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { loadSources, resolvePointer } from "./official-wapi-source.mjs";
import { classify, enumContradiction, applyOverlay, proposeManifest, MANIFEST, hash, walk, COUNTER_POINTERS, isApprovedCounter, verifyCounterEvidence, EVIDENCE_SHA256 } from "./overlay-official-openapi.mjs";
import { DTC_POINTER, DTC_VALUES, DTC_EVIDENCE_SHA256, verifyDtcEvidence, isApprovedDtc } from "./overlay-official-openapi.mjs";

test("DTC evidence and exact target preconditions fail closed", () => {
  const evidence = { field: { pointer: DTC_POINTER, name: "types", type: ["enum"], is_array: true, enum_values: DTC_VALUES } };
  const bytes = Buffer.from(JSON.stringify(evidence));
  assert.deepEqual(verifyDtcEvidence(bytes, hash(bytes)), evidence);
  assert.throws(() => verifyDtcEvidence(bytes, DTC_EVIDENCE_SHA256), /digest/);
  for (const change of [
    e => { delete e.field; }, e => { e.field.name = "other"; },
    e => { e.field.type = ["string"]; }, e => { e.field.is_array = false; },
    e => { e.field.enum_values = [...DTC_VALUES].reverse(); },
    e => { e.field.extra = true; },
  ]) {
    const invalid = structuredClone(evidence); change(invalid);
    const b = Buffer.from(JSON.stringify(invalid));
    assert.throws(() => verifyDtcEvidence(b, hash(b)), /projection/);
  }
  const node = { type: "array", enum: DTC_VALUES, items: { type: "string" } };
  assert.equal(isApprovedDtc({ category: "dtc" }, DTC_POINTER, node), true);
  for (const [category, pointer, candidate] of [
    ["other", DTC_POINTER, node], ["dtc", "#/other", node],
    ["dtc", DTC_POINTER, { ...node, type: "object" }],
    ["dtc", DTC_POINTER, { ...node, enum: ["A"] }],
    ["dtc", DTC_POINTER, { ...node, items: { type: "integer" } }],
    ["dtc", DTC_POINTER, { ...node, items: { type: "string", enum: DTC_VALUES } }],
  ]) assert.equal(isApprovedDtc({ category }, pointer, candidate), false);
  for (const change of [
    n => { delete n.enum; }, n => { n.enum = ["A"]; }, n => { n.type = "object"; },
    n => { n.items.enum = DTC_VALUES; }, n => { n["x-upstream-relocated-enum"] = {}; },
  ]) {
    const sources = fixtureSources(), source = sources.at(-1);
    change(resolvePointer(source.document, DTC_POINTER));
    assert.throws(() => proposeManifest(sources), /precondition|collision/);
  }
});

test("counter evidence locks bytes and exactly five scalar field projections without cache access", () => {
  const evidence = { fields: COUNTER_POINTERS.map(pointer => ({ pointer, name: pointer.split("/").at(-1), type: ["unsigned long integer"], is_array: false })) };
  const bytes = Buffer.from(JSON.stringify(evidence));
  assert.deepEqual(verifyCounterEvidence(bytes, hash(bytes)), evidence);
  assert.throws(() => verifyCounterEvidence(bytes, EVIDENCE_SHA256), /digest mismatch/);
  assert.throws(() => verifyCounterEvidence(Buffer.concat([bytes, Buffer.from("\n")]), hash(bytes)), /digest mismatch/);
  for (const change of [
    e => e.fields.pop(),
    e => e.fields.push(e.fields[0]),
    e => { e.fields[0].name = "unknown"; },
    e => { e.fields[0].pointer = "#/other"; },
    e => { e.fields[0].type = ["integer"]; },
    e => { e.fields[0].is_array = true; },
    e => { e.fields[0].minimum = 0; },
  ]) {
    const invalid = structuredClone(evidence); change(invalid);
    const invalidBytes = Buffer.from(JSON.stringify(invalid));
    assert.throws(() => verifyCounterEvidence(invalidBytes, hash(invalidBytes)), /projections mismatch/);
  }
});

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
  const counterDocument = { components: { schemas: { ThreatprotectionStatisticsStatInfos: { properties: Object.fromEntries(COUNTER_POINTERS.map(pointer => [pointer.split("/").at(-1), { type: "object", enum: ["unsigned long integer"], description: "count", example: 1 }])) } } } };
  const counterBytes = Buffer.from(JSON.stringify(counterDocument));
  const dtcDocument = { components: { schemas: { DtcLbdn: { properties: { types: { type: "array", enum: DTC_VALUES, items: { type: "string", minLength: 1 }, description: "Allowed RR types", default: ["A", "AAAA"] } } } } } };
  const dtcBytes = Buffer.from(JSON.stringify(dtcDocument));
  return [{ lock: { category: "fixture", url: "https://example.invalid/fixture.json", sha256: hash(bytes) }, document, bytes },
    { lock: { category: "threatprotection", url: "https://example.invalid/threatprotection.json", sha256: hash(counterBytes) }, document: counterDocument, bytes: counterBytes },
    { lock: { category: "dtc", url: "https://example.invalid/dtc.json", sha256: hash(dtcBytes) }, document: dtcDocument, bytes: dtcBytes }];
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
    if (entry.action === "relocate-item-enum") {
      assert.equal(Object.hasOwn(after, "enum"), false);
      assert.deepEqual(after.items, { ...before.items, enum: before.enum });
      const metadata = after["x-upstream-relocated-enum"];
      assert.deepEqual(metadata.value, before.enum);
      assert.deepEqual(metadata.originalItems, { enumPresent: false, sha256: hash(before.items) });
      assert.equal(metadata.nodeSha256, hash(before));
      assert.equal(metadata.evidenceSha256, DTC_EVIDENCE_SHA256);
      continue;
    }
    if (entry.action === "correct-counter-type") {
      assert.equal(after.type, "integer");
      assert.equal(Object.hasOwn(after, "enum"), false);
      assert.equal(after["x-upstream-invalid-type"].value, "object");
      assert.deepEqual(after["x-upstream-invalid-enum"].value, before.enum);
      assert.equal(after["x-upstream-invalid-type"].nodeSha256, hash(before));
      assert.equal(after["x-upstream-invalid-type"].sourceSha256, entry.sourceSha256);
      assert.equal(entry.evidenceSha256, EVIDENCE_SHA256);
      assert.equal(after["x-upstream-invalid-type"].evidenceSha256, EVIDENCE_SHA256);
      assert.equal(after["x-upstream-invalid-enum"].evidenceSha256, EVIDENCE_SHA256);
      continue;
    }
    const key = entry.action === "quarantine-enum" ? "enum" : "example";
    assert.equal(Object.hasOwn(after, key), false);
    assert.deepEqual(after[`x-upstream-invalid-${key}`].value, before[key]);
    if (key === "enum") assert.deepEqual(after.items, before.items);
  }
  // Reverse only authorized moves; every other node/constraint must be identical.
  for (const entry of [...manifest.entries].reverse()) {
    const node = resolvePointer(result.find(s => s.lock.category === entry.category).document, entry.pointer);
    if (entry.action === "relocate-item-enum") {
      node.enum = node["x-upstream-relocated-enum"].value;
      delete node.items.enum;
      delete node["x-upstream-relocated-enum"];
      continue;
    }
    if (entry.action === "correct-counter-type") {
      for (const key of ["type", "enum"]) {
        node[key] = node[`x-upstream-invalid-${key}`].value;
        delete node[`x-upstream-invalid-${key}`];
      }
      continue;
    }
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
  verifyInventory(sources, manifest, 7);
  const result = applyOverlay(sources, manifest)[0].document.components.schemas;
  const original = sources[0].document.components.schemas;
  for (const name of ["meaningful", "duplicateLabel", "objectEnum", "validSingleton", "validArrayEnum", "structuralReferenceOnly"]) {
    assert.deepEqual(result[name], original[name]);
  }
});

test("only five exact counter pointers with exact preconditions are authorized", () => {
  const lock = { category: "threatprotection" }, node = { type: "object", enum: ["unsigned long integer"] };
  for (const pointer of COUNTER_POINTERS) assert.equal(isApprovedCounter(lock, pointer, node), true);
  for (const [candidateLock, pointer, candidate] of [
    [{ category: "other" }, COUNTER_POINTERS[0], node],
    [lock, COUNTER_POINTERS[0].replace("critical", "unknown"), node],
    [lock, COUNTER_POINTERS[0].replace("StatInfos", "Other"), node],
    [lock, COUNTER_POINTERS[0], { ...node, type: "integer" }],
    [lock, COUNTER_POINTERS[0], { ...node, enum: ["integer"] }],
  ]) assert.equal(isApprovedCounter(candidateLock, pointer, candidate), false);
  for (const key of ["type", "enum"]) {
    const sources = fixtureSources();
    sources[1].document.components.schemas.ThreatprotectionStatisticsStatInfos.properties.critical[key] = "wrong";
    assert.throws(() => proposeManifest(sources), /precondition/);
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
    if (isApprovedCounter(source.lock, pointer, node)) return;
    if (isApprovedDtc(source.lock, pointer, node)) return;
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
  assert.equal(manifest.entries.filter(e => e.action === "correct-counter-type").length, 5);
  assert.equal(manifest.entries.filter(e => e.action === "relocate-item-enum").length, 1);
  assert.deepEqual(counts, { string: 1187, singletonArray: 56, multiArray: 57, object: 2 });
});
