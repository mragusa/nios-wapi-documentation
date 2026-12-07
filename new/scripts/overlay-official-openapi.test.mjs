import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { loadSources, resolvePointer } from "./official-wapi-source.mjs";
import { classify, enumContradiction, applyOverlay, proposeManifest, MANIFEST, hash, walk, COUNTER_POINTERS, isApprovedCounter, verifyCounterEvidence, EVIDENCE_SHA256 } from "./overlay-official-openapi.mjs";
import { DTC_POINTER, DTC_VALUES, DTC_EVIDENCE_SHA256, verifyDtcEvidence, isApprovedDtc } from "./overlay-official-openapi.mjs";
import { NETWORK_POINTERS, WEEKDAYS, NETWORK_EVIDENCE_SHA256, NETWORK_EVIDENCE, verifyNetworkEvidence, isApprovedNetwork } from "./overlay-official-openapi.mjs";
import { REMAINING_TARGETS, REMAINING_EVIDENCE, REMAINING_EVIDENCE_SHA256, verifyRemainingEvidence, isApprovedRemaining } from "./overlay-official-openapi.mjs";
import { ENUM_ARRAY_TARGETS, ENUM_ARRAY_EVIDENCE, ENUM_ARRAY_EVIDENCE_SHA256, verifyEnumArrayEvidence, isApprovedEnumArray } from "./overlay-official-openapi.mjs";
import { FINAL_ARRAY_TARGETS, FINAL_ARRAY_EVIDENCE, FINAL_ARRAY_EVIDENCE_SHA256, verifyFinalArrayEvidence, isApprovedFinalArray } from "./overlay-official-openapi.mjs";
import { STRUCTURAL_TARGETS, STRUCTURAL_EVIDENCE, STRUCTURAL_EVIDENCE_SHA256, verifyStructuralEvidence, isApprovedStructural } from "./overlay-official-openapi.mjs";
import { FUNCTION_TARGETS, FUNCTION_SHAPE_TARGETS, FUNCTION_EVIDENCE, FUNCTION_EVIDENCE_SHA256, verifyFunctionEvidence, isApprovedFunction } from "./overlay-official-openapi.mjs";
import { COPY_SELECTOR_TARGETS, COPY_SELECTOR_EVIDENCE, COPY_SELECTOR_EVIDENCE_SHA256, verifyCopySelectorEvidence, isApprovedCopySelector } from "./overlay-official-openapi.mjs";

test("exact two approved copy selectors: pinned evidence and full after projections", async () => {
  const bytes = await fs.readFile(COPY_SELECTOR_EVIDENCE), evidence = verifyCopySelectorEvidence(bytes);
  assert.throws(() => verifyCopySelectorEvidence(Buffer.concat([bytes, Buffer.from("\n")])), /digest/);
  for (const change of [
    e => e.targets.pop(),
    e => { e.targets[0].sourceSha256 = "bad"; },
    e => { e.targets[0].pointer = "#/other"; },
    e => { e.targets[0].selector = "services"; },
    e => { e.targets[0].itemsSha256 = "bad"; },
    e => { e.targets[0].before.enum.reverse(); },
    e => { e.targets[0].proposedAfter.minItems = 1; },
  ]) {
    const invalid = structuredClone(evidence); change(invalid);
    const b = JSON.stringify(invalid);
    assert.throws(() => verifyCopySelectorEvidence(b, hash(b)), /projections/);
  }
  const sources = fixtureSources(), manifest = proposeManifest(sources), derived = applyOverlay(sources, manifest);
  assert.equal(manifest.entries.filter(e => e.kind === "copy-selectors").length, 2);
  for (const [i, target] of COPY_SELECTOR_TARGETS.entries()) {
    const source = sources.find(s => s.lock.category === target.category);
    assert.equal(isApprovedCopySelector(source.lock, target.pointer, target.before), true);
    assert.equal(isApprovedCopySelector({ ...source.lock, sha256: "bad" }, target.pointer, target.before), false);
    assert.equal(isApprovedCopySelector({ ...source.lock, category: "other" }, target.pointer, target.before), false);
    assert.equal(isApprovedCopySelector(source.lock, target.pointer.replace("select_records", "services"), target.before), false);
    for (const change of [
      n => n.enum.reverse(), n => { n.items.minLength = 1; },
      n => { n.items.enum = ["A"]; }, n => { n.minItems = 1; },
    ]) {
      const invalid = structuredClone(target.before); change(invalid);
      assert.equal(isApprovedCopySelector(source.lock, target.pointer, invalid), false);
      const changed = fixtureSources();
      Object.assign(resolvePointer(changed.find(s => s.lock.category === target.category).document, target.pointer), invalid);
      assert.throws(() => proposeManifest(changed), /copy selector precondition/);
    }
    const after = structuredClone(resolvePointer(derived.find(s => s.lock.category === target.category).document, target.pointer));
    assert.deepEqual(after["x-upstream-relocated-enum"].value, target.before.enum);
    delete after["x-upstream-relocated-enum"];
    assert.deepEqual(after, target.proposedAfter);
    assert.equal(hash(after), target.proposedAfterNodeSha256);
    assert.equal(after.items.enum.length, [16, 23][i]);
    assert.deepEqual(resolvePointer(source.document, target.pointer), target.before);
  }
});

test("ten function targets fail closed and preserve constraint-only projections", async () => {
  const bytes = await fs.readFile(FUNCTION_EVIDENCE), evidence = verifyFunctionEvidence(bytes);
  assert.equal(FUNCTION_SHAPE_TARGETS.length, 9);
  assert.throws(() => verifyFunctionEvidence(Buffer.concat([bytes, Buffer.from("\n")])), /digest/);
  for (const change of [
    e => e.targets.pop(), e => e.targets.push(e.targets[0]),
    e => { e.targets[0].pointer = "#/other"; },
    e => { e.targets[0].sourceSha256 = "bad"; },
    e => { e.targets[0].itemsSha256 = "bad"; },
    e => { e.targets[0].before.type = "object"; },
    e => { e.targets[0].functionEvidence.direction = "Output fields"; },
    e => { e.targets[0].functionEvidence.chain[0].functionName = "other"; },
    e => { e.targets[6].functionEvidence.sourceEnumSetEquality = false; },
    e => { e.targets[0].proposedAfter.items.type = "object"; },
  ]) {
    const invalid = structuredClone(evidence); change(invalid);
    const b = JSON.stringify(invalid);
    assert.throws(() => verifyFunctionEvidence(b, hash(b)), /projections/);
  }
  const sources = fixtureSources(), manifest = proposeManifest(sources), derived = applyOverlay(sources, manifest);
  for (const target of FUNCTION_TARGETS) {
    const source = sources.find(s => s.lock.category === target.category);
    assert.equal(isApprovedFunction(source.lock, target.pointer, target.before), true);
    assert.equal(isApprovedFunction({ ...source.lock, sha256: "bad" }, target.pointer, target.before), false);
    assert.equal(isApprovedFunction(source.lock, "#/other", target.before), false);
    const changed = structuredClone(target.before); changed.items.minLength = 1;
    assert.equal(isApprovedFunction(source.lock, target.pointer, changed), false);
    const after = structuredClone(resolvePointer(derived.find(s => s.lock.category === target.category).document, target.pointer));
    for (const key of Object.keys(after)) if (key.startsWith("x-")) delete after[key];
    assert.deepEqual(after, target.proposedAfter);
    if (target.action === "relocate-root-enum-to-items") {
      assert.equal(after.items.enum.length, 44);
      assert.deepEqual(after.items.enum, target.before.enum);
    }
  }
});

test("49 structural quarantines: exact evidence, identities and collision rejection", async () => {
  const bytes = await fs.readFile(STRUCTURAL_EVIDENCE), evidence = verifyStructuralEvidence(bytes);
  assert.throws(() => verifyStructuralEvidence(Buffer.concat([bytes, Buffer.from("\n")])), /digest/);
  for (const change of [
    e => e.fields.pop(), e => e.fields.push(e.fields[0]), e => { e.fields[1] = e.fields[0]; },
    e => { e.fields[0].category = "other"; }, e => { e.fields[0].pointer = "#/other"; },
    e => { e.fields[0].itemsSha256 = "0".repeat(64); }, e => { e.fields[0].node.enum = ["UNKNOWN"]; },
    e => { e.fields[0].html.matches[0].chain[0].anchor = "wrong"; },
  ]) {
    const invalid = structuredClone(evidence); change(invalid);
    const b = Buffer.from(JSON.stringify(invalid));
    assert.throws(() => verifyStructuralEvidence(b, hash(b)), /projections/);
  }
  for (const target of STRUCTURAL_TARGETS) {
    const source = fixtureSources().find(s => s.lock.category === target.category);
    const node = resolvePointer(source.document, target.pointer);
    assert.equal(isApprovedStructural(source.lock, target.pointer, node), true);
    assert.equal(isApprovedStructural({ ...source.lock, category: "unknown" }, target.pointer, node), false);
    assert.equal(isApprovedStructural(source.lock, "#/other", node), false);
    for (const change of [
      (s, n) => { n.enum = ["UNKNOWN"]; }, (s, n) => { s.lock.sha256 = "0".repeat(64); },
      (s, n) => { n["x-wapi-unresolved-shape"] = false; },
      (s, n) => { n["x-wapi-original-structural-schema"] = {}; },
      (s, n) => { n["x-upstream-quarantined-structural-enums"] = {}; },
      (s, n) => { if (n.items) n.items.enum = ["UNKNOWN"]; else n.type = "string"; },
    ]) {
      const sources = fixtureSources(), candidate = sources.find(s => s.lock.category === target.category);
      change(candidate, resolvePointer(candidate.document, target.pointer));
      assert.throws(() => proposeManifest(sources), /precondition/);
    }
  }
  const sources = fixtureSources(), first = STRUCTURAL_TARGETS[0];
  delete sources.find(s => s.lock.category === first.category).document.components.schemas[first.pointer.split("/")[3]].properties[first.pointer.split("/").at(-1)];
  assert.throws(() => proposeManifest(sources), /unresolved/);
});

test("12 normal array targets: exact evidence and preconditions, no future matches", async () => {
  const bytes = await fs.readFile(FINAL_ARRAY_EVIDENCE), evidence = verifyFinalArrayEvidence(bytes);
  assert.throws(() => verifyFinalArrayEvidence(Buffer.concat([bytes, Buffer.from("\n")])), /digest/);
  for (const change of [
    e => e.fields.pop(), e => e.fields.push(e.fields[0]), e => { e.fields[1] = e.fields[0]; },
    e => { e.fields[0].category = "other"; }, e => { e.fields[0].pointer = "#/other"; },
    e => { e.fields[0].itemsSha256 = "0".repeat(64); }, e => { e.fields[0].node.enum = ["UNKNOWN"]; },
  ]) {
    const invalid = structuredClone(evidence); change(invalid);
    const b = Buffer.from(JSON.stringify(invalid));
    assert.throws(() => verifyFinalArrayEvidence(b, hash(b)), /projections/);
  }
  for (const target of FINAL_ARRAY_TARGETS) {
    const source = fixtureSources().find(s => s.lock.category === target.category);
    const node = resolvePointer(source.document, target.pointer);
    assert.equal(isApprovedFinalArray(source.lock, target.pointer, node), true);
    assert.equal(isApprovedFinalArray({ ...source.lock, category: "unknown" }, target.pointer, node), false);
    assert.equal(isApprovedFinalArray(source.lock, "#/other", node), false);
    for (const change of [
      (s, n) => { n.type = "object"; }, (s, n) => { n.enum = [...n.enum].reverse(); },
      (s, n) => { n.items.enum = n.enum; }, (s, n) => { n.items.minLength = 1; },
      (s, n) => { n["x-upstream-relocated-enum"] = {}; },
      (s, n) => { s.lock.sha256 = "0".repeat(64); },
    ]) {
      const sources = fixtureSources(), candidate = sources.find(s => s.lock.category === target.category);
      change(candidate, resolvePointer(candidate.document, target.pointer));
      assert.throws(() => proposeManifest(sources), /precondition/);
    }
  }
  const sources = fixtureSources(), first = FINAL_ARRAY_TARGETS[0];
  delete sources.find(s => s.lock.category === first.category).document.components.schemas[first.pointer.split("/")[3]];
  assert.throws(() => proposeManifest(sources), /unresolved/);
});

test("nine reviewed array identities and evidence fail closed", async () => {
  const bytes = await fs.readFile(ENUM_ARRAY_EVIDENCE), evidence = verifyEnumArrayEvidence(bytes);
  assert.throws(() => verifyEnumArrayEvidence(Buffer.concat([bytes, Buffer.from("\n")])), /digest/);
  for (const change of [
    e => e.fields.pop(), e => e.fields.push(e.fields[0]), e => { e.fields[1] = e.fields[0]; },
    e => { e.fields[0].category = "other"; }, e => { e.fields[0].pointer = "#/other"; },
    e => { e.fields[0].itemsSha256 = "0".repeat(64); },
    e => { e.fields[0].node.enum = ["UNKNOWN"]; },
  ]) {
    const invalid = structuredClone(evidence); change(invalid);
    const b = Buffer.from(JSON.stringify(invalid));
    assert.throws(() => verifyEnumArrayEvidence(b, hash(b)), /projections/);
  }
  for (const target of ENUM_ARRAY_TARGETS) {
    const source = fixtureSources().find(s => s.lock.category === target.category);
    const node = resolvePointer(source.document, target.pointer);
    assert.equal(isApprovedEnumArray(source.lock, target.pointer, node), true);
    assert.equal(isApprovedEnumArray({ ...source.lock, category: "other" }, target.pointer, node), false);
    assert.equal(isApprovedEnumArray(source.lock, "#/other", node), false);
    for (const change of [
      (s, n) => { n.type = "object"; }, (s, n) => { n.enum = [...n.enum].reverse(); },
      (s, n) => { n.items.enum = n.enum; }, (s, n) => { n.items.minLength = 1; },
      (s, n) => { n["x-upstream-relocated-enum"] = {}; },
      (s, n) => { s.lock.sha256 = "0".repeat(64); },
    ]) {
      const sources = fixtureSources(), candidate = sources.find(s => s.lock.category === target.category);
      change(candidate, resolvePointer(candidate.document, target.pointer));
      assert.throws(() => proposeManifest(sources), /precondition/);
    }
  }
  const sources = fixtureSources(), first = ENUM_ARRAY_TARGETS[0];
  delete sources.find(s => s.lock.category === first.category).document.components.schemas[first.pointer.split("/")[3]];
  assert.throws(() => proposeManifest(sources), /unresolved/);
});

test("26 reviewed targets: evidence and node identity fail closed", async () => {
  const bytes = await fs.readFile(REMAINING_EVIDENCE), evidence = verifyRemainingEvidence(bytes);
  assert.throws(() => verifyRemainingEvidence(Buffer.concat([bytes, Buffer.from("\n")])), /digest/);
  for (const change of [
    e => e.fields.pop(), e => e.fields.push(e.fields[0]), e => { e.fields[1] = e.fields[0]; },
    e => { e.fields[0].category = "other"; }, e => { e.fields[0].pointer = "#/other"; },
    e => { e.fields[0].enum = ["MONDAY"]; },
  ]) {
    const invalid = structuredClone(evidence); change(invalid);
    const b = Buffer.from(JSON.stringify(invalid));
    assert.throws(() => verifyRemainingEvidence(b, hash(b)), /projections/);
  }
  for (const change of [
    (s, n) => { n.type = "object"; }, (s, n) => { n.enum = [...WEEKDAYS].reverse(); },
    (s, n) => { n.items.enum = WEEKDAYS; }, (s, n) => { n["x-upstream-relocated-enum"] = {}; },
    (s, n) => { delete n.enum; }, (s, n) => { s.lock.sha256 = "0".repeat(64); },
  ]) {
    const sources = fixtureSources(), target = REMAINING_TARGETS[0], source = sources.find(s => s.lock.category === target.category);
    change(source, resolvePointer(source.document, target.pointer));
    assert.throws(() => proposeManifest(sources), /precondition/);
  }
  const sources = fixtureSources();
  sources.splice(sources.findIndex(s => s.lock.category === "dhcp"), 1);
  assert.throws(() => proposeManifest(sources), /missing/);
  const target = REMAINING_TARGETS[0], original = fixtureSources().find(s => s.lock.category === target.category);
  const node = resolvePointer(original.document, target.pointer);
  assert.equal(isApprovedRemaining({ ...original.lock, category: "unknown" }, target.pointer, node), false);
  assert.equal(isApprovedRemaining(original.lock, target.pointer.replace("/weekdays", "/other"), node), false);
  delete original.document.components.schemas[target.pointer.split("/")[3]];
  const missingNode = fixtureSources();
  missingNode[missingNode.findIndex(s => s.lock.category === target.category)] = original;
  assert.throws(() => proposeManifest(missingNode), /unresolved/);
});

test("six exact network weekday targets and locked evidence fail closed", async () => {
  const bytes = await fs.readFile(NETWORK_EVIDENCE);
  const evidence = verifyNetworkEvidence(bytes);
  for (const field of evidence.fields) assert.equal(field.canonicalChain[0], `objects/${field.object}.html#${field.object}.${field.fieldPath[0]}`);
  assert.throws(() => verifyNetworkEvidence(Buffer.concat([bytes, Buffer.from("\n")])), /digest/);
  for (const change of [
    e => e.fields.pop(), e => e.fields.push(e.fields[0]),
    e => { e.fields[0].pointer = "#/other"; }, e => { e.fields[0].object = "other"; },
    e => { e.fields[0].fieldPath = ["weekdays"]; }, e => { e.fields[0].is_array = false; },
    e => { e.fields[0].type = ["string"]; }, e => { e.fields[0].enum_values = ["MONDAY"]; },
    e => { e.fields[0].canonicalChain[0] = `objects/${e.fields[0].object}.html#${e.fields[0].fieldPath[0]}`; },
  ]) {
    const invalid = structuredClone(evidence); change(invalid);
    const b = Buffer.from(JSON.stringify(invalid));
    assert.throws(() => verifyNetworkEvidence(b, hash(b)), /projections/);
  }
  const node = { type: "array", enum: WEEKDAYS, items: { type: "string" } };
  for (const pointer of NETWORK_POINTERS) assert.equal(isApprovedNetwork({ category: "ipam" }, pointer, node), true);
  for (const [category, pointer, candidate] of [
    ["dtc", NETWORK_POINTERS[0], node], ["ipam", NETWORK_POINTERS[0].replace("Ipv6network", "Other"), node],
    ["ipam", NETWORK_POINTERS[0], { ...node, type: "object" }],
    ["ipam", NETWORK_POINTERS[0], { ...node, enum: [...WEEKDAYS].reverse() }],
    ["ipam", NETWORK_POINTERS[0], { ...node, items: { type: "string", enum: WEEKDAYS } }],
    ["ipam", NETWORK_POINTERS[0], { ...node, items: { type: "integer" } }],
  ]) assert.equal(isApprovedNetwork({ category }, pointer, candidate), false);
  for (const change of [
    n => { delete n.enum; }, n => { n.type = "string"; }, n => { n.items.enum = WEEKDAYS; },
    n => { n["x-upstream-relocated-enum"] = {}; },
  ]) {
    const sources = fixtureSources();
    change(resolvePointer(sources.find(s => s.lock.category === "ipam").document, NETWORK_POINTERS[0]));
    assert.throws(() => proposeManifest(sources), /precondition|collision/);
  }
  const sources = fixtureSources(), source = sources.find(s => s.lock.category === "ipam");
  delete source.document.components.schemas[NETWORK_POINTERS[0].split("/")[3]];
  assert.throws(() => proposeManifest(sources), /unresolved/);
  const result = applyOverlay(fixtureSources(), proposeManifest(fixtureSources()));
  assert.deepEqual(result.find(s => s.lock.category === "ipam").document.components.schemas.Lookalike,
    fixtureSources().find(s => s.lock.category === "ipam").document.components.schemas.Lookalike);
});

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
    const sources = fixtureSources(), source = sources.find(s => s.lock.category === "dtc");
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
  const networkDocument = { components: { schemas: Object.fromEntries(NETWORK_POINTERS.map(pointer =>
    [pointer.split("/")[3], { properties: { weekdays: { type: "array", enum: WEEKDAYS, items: { type: "string", minLength: 1 }, description: "Days", default: ["MONDAY"] } } }])) } };
  networkDocument.components.schemas.Lookalike = { type: "array", enum: WEEKDAYS, items: { type: "string" } };
  const networkBytes = Buffer.from(JSON.stringify(networkDocument));
  const sources = [{ lock: { category: "fixture", url: "https://example.invalid/fixture.json", sha256: hash(bytes) }, document, bytes },
    { lock: { category: "threatprotection", url: "https://example.invalid/threatprotection.json", sha256: hash(counterBytes) }, document: counterDocument, bytes: counterBytes },
    { lock: { category: "dtc", url: "https://example.invalid/dtc.json", sha256: hash(dtcBytes) }, document: dtcDocument, bytes: dtcBytes },
    { lock: { category: "ipam", url: "https://example.invalid/ipam.json", sha256: hash(networkBytes) }, document: networkDocument, bytes: networkBytes }];
  for (const target of REMAINING_TARGETS) {
    let source = sources.find(s => s.lock.category === target.category);
    if (!source) {
      source = { lock: { category: target.category, url: `https://example.invalid/${target.category}.json`, sha256: target.sourceSha256 }, document: { components: { schemas: {} } } };
      sources.push(source);
    }
    // Synthetic documents use the approved source identity for precondition tests;
    // raw-byte verification remains exercised by the other fixtures and integration.
    delete source.bytes;
    source.lock.sha256 = target.sourceSha256;
    source.document.components.schemas[target.pointer.split("/")[3]] = { properties: { weekdays: { type: "array", description: "Days of the week when scheduling is triggered.", items: { type: "string" }, enum: structuredClone(target.enum) } } };
  }
  for (const target of ENUM_ARRAY_TARGETS) {
    const source = sources.find(s => s.lock.category === target.category);
    const schema = source.document.components.schemas[target.pointer.split("/")[3]] ??= { properties: {} };
    schema.properties[target.pointer.split("/").at(-1)] = structuredClone(target.node);
  }
  for (const target of FINAL_ARRAY_TARGETS) {
    let source = sources.find(s => s.lock.category === target.category);
    if (!source) {
      source = { lock: { category: target.category, url: `https://example.invalid/${target.category}.json`, sha256: target.sourceSha256 }, document: { components: { schemas: {} } } };
      sources.push(source);
    }
    delete source.bytes;
    source.lock.sha256 = target.sourceSha256;
    const schema = source.document.components.schemas[target.pointer.split("/")[3]] ??= { properties: {} };
    schema.properties[target.pointer.split("/").at(-1)] = structuredClone(target.node);
  }
  for (const target of STRUCTURAL_TARGETS) {
    let source = sources.find(s => s.lock.category === target.category);
    if (!source) {
      source = { lock: { category: target.category, url: `https://example.invalid/${target.category}.json`, sha256: target.sourceSha256 }, document: { components: { schemas: {} } } };
      sources.push(source);
    }
    delete source.bytes;
    source.lock.sha256 = target.sourceSha256;
    const schema = source.document.components.schemas[target.pointer.split("/")[3]] ??= { properties: {} };
    schema.properties[target.pointer.split("/").at(-1)] = structuredClone(target.node);
  }
  for (const target of [...FUNCTION_TARGETS, ...COPY_SELECTOR_TARGETS]) {
    let source = sources.find(s => s.lock.category === target.category);
    if (!source) {
      source = { lock: { category: target.category, url: `https://example.invalid/${target.category}.json`, sha256: target.sourceSha256 }, document: { components: { schemas: {} } } };
      sources.push(source);
    }
    delete source.bytes;
    source.lock.sha256 = target.sourceSha256;
    const schema = source.document.components.schemas[target.pointer.split("/")[3]] ??= { properties: {} };
    schema.properties[target.pointer.split("/").at(-1)] = structuredClone(target.before);
  }
  return sources;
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
    if (entry.action === "quarantine-structural-enums") {
      assert.equal(after["x-wapi-unresolved-shape"], true);
      assert.deepEqual(after["x-wapi-original-structural-schema"], before);
      assert.equal(after["x-upstream-quarantined-structural-enums"].evidenceSha256, entry.kind === "function-enums" ? FUNCTION_EVIDENCE_SHA256 : STRUCTURAL_EVIDENCE_SHA256);
      const expected = structuredClone(before);
      delete expected.enum;
      if (before.type === "array") delete expected.items.enum;
      const actual = structuredClone(after);
      for (const key of ["x-wapi-unresolved-shape", "x-wapi-original-structural-schema", "x-upstream-quarantined-structural-enums"]) delete actual[key];
      assert.deepEqual(actual, expected);
      continue;
    }
    if (entry.action === "relocate-item-enum") {
      assert.equal(Object.hasOwn(after, "enum"), false);
      assert.deepEqual(after.items, { ...before.items, enum: before.enum });
      const metadata = after["x-upstream-relocated-enum"];
      assert.deepEqual(metadata.value, before.enum);
      assert.deepEqual(metadata.originalItems, { enumPresent: false, sha256: hash(before.items) });
      assert.equal(metadata.nodeSha256, hash(before));
      assert.equal(metadata.evidenceSha256, entry.kind === "copy-selectors" ? COPY_SELECTOR_EVIDENCE_SHA256 : entry.kind === "function-enums" ? FUNCTION_EVIDENCE_SHA256 : entry.kind === "remaining-enum-arrays" ? FINAL_ARRAY_EVIDENCE_SHA256 : entry.kind === "reviewed-enum-arrays" ? ENUM_ARRAY_EVIDENCE_SHA256 : entry.kind === "remaining-weekdays" ? REMAINING_EVIDENCE_SHA256 : entry.kind === "network-weekdays" ? NETWORK_EVIDENCE_SHA256 : DTC_EVIDENCE_SHA256);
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
    if (entry.action === "quarantine-structural-enums") {
      const original = node["x-wapi-original-structural-schema"];
      for (const key of Object.keys(node)) delete node[key];
      Object.assign(node, original);
      continue;
    }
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
  const networkEvidence = verifyNetworkEvidence(await fs.readFile(NETWORK_EVIDENCE));
  const rootHtml = new Map(await Promise.all(["network", "ipv6network"].map(async object =>
    [object, await fs.readFile(new URL(`../../current/10.113.21.86/wapidoc/objects/${object}.html`, import.meta.url), "utf8")])));
  for (const field of networkEvidence.fields) {
    const anchor = field.canonicalChain[0].split("#")[1];
    assert.ok(rootHtml.get(field.object).includes(`id="${anchor}"`), `missing actual root HTML anchor: ${anchor}`);
  }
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
    if (isApprovedNetwork(source.lock, pointer, node)) return;
    if (isApprovedRemaining(source.lock, pointer, node)) return;
    if (isApprovedEnumArray(source.lock, pointer, node)) return;
    if (isApprovedFinalArray(source.lock, pointer, node)) return;
    if (isApprovedStructural(source.lock, pointer, node)) return;
    if (isApprovedFunction(source.lock, pointer, node)) return;
    if (isApprovedCopySelector(source.lock, pointer, node)) return;
    if (pointer.endsWith("/items") && STRUCTURAL_TARGETS.some(t => t.category === source.lock.category && `${t.pointer}/items` === pointer)) return;
    if (pointer.endsWith("/items") && FUNCTION_SHAPE_TARGETS.some(t => t.category === source.lock.category && `${t.pointer}/items` === pointer)) return;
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
  assert.equal(manifest.entries.filter(e => e.action === "relocate-item-enum").length, 57);
  assert.equal(manifest.entries.filter(e => e.action === "quarantine-structural-enums").length, 58);
  assert.deepEqual(counts, { string: 1131, singletonArray: 0, multiArray: 1, object: 0 });
  let remainingWeekdayArrays = 0, relocatedStringEnums = 0;
  for (const source of result) walk(source.document, (node, pointer) => {
    if (node.type === "array" && JSON.stringify(node.enum) === JSON.stringify(WEEKDAYS)) remainingWeekdayArrays++;
    if (node.type === "string" && manifest.entries.some(entry => entry.action === "relocate-item-enum" && entry.category === source.lock.category && `${entry.pointer}/items` === pointer)) relocatedStringEnums++;
  });
  assert.equal(remainingWeekdayArrays, 0);
  assert.equal(relocatedStringEnums, 57);
});
