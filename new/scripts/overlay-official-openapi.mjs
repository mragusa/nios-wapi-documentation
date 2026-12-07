import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { loadSources, resolvePointer } from "./official-wapi-source.mjs";
import { bundleSources, serializeBundle } from "./bundle-official-openapi.mjs";

export const MANIFEST = fileURLToPath(new URL("../sources/wapi-2.14.compatibility-overlay.json", import.meta.url));
export const OUTPUT = fileURLToPath(new URL("../test-results/wapi214-preview/openapi.compatibility-preview.json", import.meta.url));
export const hash = value => createHash("sha256").update(typeof value === "string" || Buffer.isBuffer(value) ? value : serializeBundle(value)).digest("hex");
const esc = key => key.replace(/~/g, "~0").replace(/\//g, "~1");
export const STRUCTURAL_EVIDENCE = fileURLToPath(new URL("../sources/wapi-2.14.structural-label-evidence.json", import.meta.url));
export const STRUCTURAL_EVIDENCE_SHA256 = "b869e1d5a6d9e66e69b8b9f555bc05dcfe733cf0634b0d7e5f93355825074b4c";
export function verifyStructuralEvidence(bytes, expectedSha256 = STRUCTURAL_EVIDENCE_SHA256) {
  if (hash(bytes) !== expectedSha256) throw new Error("structural evidence digest mismatch");
  const evidence = JSON.parse(bytes);
  if (!Array.isArray(evidence.fields) || evidence.fields.length !== 49 ||
      hash(evidence.fields) !== "51468fc7e6b82098335a0cbf4b972b95100a2428bee5f70c89ad5bb0084bae59") throw new Error("structural exact projections mismatch");
  return evidence;
}
export const STRUCTURAL_TARGETS = verifyStructuralEvidence(await fs.readFile(STRUCTURAL_EVIDENCE)).fields;
export const FUNCTION_EVIDENCE = fileURLToPath(new URL("../sources/wapi-2.14.function-enum-evidence.json", import.meta.url));
export const FUNCTION_EVIDENCE_SHA256 = "43e308eaf91ef623c60fa68d6acd96e0cee3919b4ec1dee99a1cca60ecc95baf";
export function verifyFunctionEvidence(bytes, expectedSha256 = FUNCTION_EVIDENCE_SHA256) {
  if (hash(bytes) !== expectedSha256) throw new Error("function evidence digest mismatch");
  const evidence = JSON.parse(bytes);
  if (evidence.proposalSha256 !== "c48416fc661363f6431a3e1b6ab2f8f023b54589cd872ec3780ccf6119e28ca5" ||
      evidence.targets?.length !== 10 || hash(evidence.targets) !== "08ab420e74cdec261e2ce139d881b6dab6d7c4ae598adcd3950475be9b21f1ec") throw new Error("function exact projections mismatch");
  return evidence;
}
export const FUNCTION_TARGETS = verifyFunctionEvidence(await fs.readFile(FUNCTION_EVIDENCE)).targets;
export const COPY_SELECTOR_EVIDENCE = fileURLToPath(new URL("../sources/wapi-2.14.copy-selector-approval-evidence.json", import.meta.url));
export const COPY_SELECTOR_EVIDENCE_SHA256 = "02e09459a1d7c1a948cf6246aecf0d53eb450a2dba21c238fcecc843bbbb5c33";
export function verifyCopySelectorEvidence(bytes, expectedSha256 = COPY_SELECTOR_EVIDENCE_SHA256) {
  if (hash(bytes) !== expectedSha256) throw new Error("copy selector evidence digest mismatch");
  const evidence = JSON.parse(bytes);
  if (evidence.status !== "explicit-user-approved-exact-two-fields" ||
      evidence.approval !== "Approve exact two fields" || evidence.targets?.length !== 2 ||
      hash(evidence.targets) !== "423fd50cbc698cfbbb632f11c7639baf18d52d5b28506cc9b859776050e20db8") throw new Error("copy selector exact projections mismatch");
  return evidence;
}
export const COPY_SELECTOR_TARGETS = verifyCopySelectorEvidence(await fs.readFile(COPY_SELECTOR_EVIDENCE)).targets;
export function isApprovedCopySelector(lock, pointer, node) {
  const target = COPY_SELECTOR_TARGETS.find(t => t.category === lock.category && t.pointer === pointer);
  return Boolean(target && lock.sha256 === target.sourceSha256 &&
    hash(node) === target.beforeNodeSha256 && isDeepStrictEqual(node, target.before) &&
    node.type === "array" && node.items?.type === "string" && !Object.hasOwn(node.items, "enum") &&
    hash(node.items) === target.itemsSha256 && isDeepStrictEqual(node.enum, target.before.enum));
}
export const FUNCTION_SHAPE_TARGETS = FUNCTION_TARGETS.filter(t => t.action === "quarantine-structural-label-enums");
export function isApprovedFunction(lock, pointer, node) {
  const target = FUNCTION_TARGETS.find(t => t.category === lock.category && t.pointer === pointer);
  return Boolean(target && lock.sha256 === target.sourceSha256 && hash(node) === target.beforeNodeSha256 &&
    isDeepStrictEqual(node, target.before) && hash(node.items) === target.itemsSha256);
}
export function isApprovedStructural(lock, pointer, node) {
  const target = STRUCTURAL_TARGETS.find(t => t.category === lock.category && t.pointer === pointer);
  return Boolean(target && lock.sha256 === target.sourceSha256 && hash(node) === target.beforeNodeSha256 &&
    isDeepStrictEqual(node.enum, target.node.enum) &&
    (target.node.type === "array" ? node.type === "array" && node.items?.type === "string" &&
      hash(node.items) === target.itemsSha256 && isDeepStrictEqual(node.items.enum, target.node.items.enum) :
      node.type === "object" && isDeepStrictEqual(node.enum, ["subobj"])));
}
export const FINAL_ARRAY_EVIDENCE = fileURLToPath(new URL("../sources/wapi-2.14.remaining-enum-array-evidence.json", import.meta.url));
export const FINAL_ARRAY_EVIDENCE_SHA256 = "68f5a7cdc75c9d445ce5933a57753a6b20ad73e50203039aa599664bec73ac7a";
export function verifyFinalArrayEvidence(bytes, expectedSha256 = FINAL_ARRAY_EVIDENCE_SHA256) {
  if (hash(bytes) !== expectedSha256) throw new Error("12 enum array evidence digest mismatch");
  const evidence = JSON.parse(bytes);
  if (!Array.isArray(evidence.fields) || evidence.fields.length !== 12 ||
      hash(evidence.fields) !== "9246a15e64578acba2e341aa670a69a7363469b778e0522cb33e978626060cfb") throw new Error("12 enum array exact projections mismatch");
  return evidence;
}
export const FINAL_ARRAY_TARGETS = verifyFinalArrayEvidence(await fs.readFile(FINAL_ARRAY_EVIDENCE)).fields;
export function isApprovedFinalArray(lock, pointer, node) {
  const target = FINAL_ARRAY_TARGETS.find(t => t.category === lock.category && t.pointer === pointer);
  return Boolean(target && lock.sha256 === target.sourceSha256 && hash(node) === target.beforeNodeSha256 &&
    node.type === "array" && isDeepStrictEqual(node.enum, target.node.enum) &&
    node.items?.type === "string" && !Object.hasOwn(node.items, "enum") && hash(node.items) === target.itemsSha256);
}
export const ENUM_ARRAY_EVIDENCE = fileURLToPath(new URL("../sources/wapi-2.14.enum-array-evidence.json", import.meta.url));
export const ENUM_ARRAY_EVIDENCE_SHA256 = "bd6b33cf510cb097f2496adff07171b93e7a9468bb6575e16bebfe5eed15286f";
export function verifyEnumArrayEvidence(bytes, expectedSha256 = ENUM_ARRAY_EVIDENCE_SHA256) {
  if (hash(bytes) !== expectedSha256) throw new Error("enum array evidence digest mismatch");
  const evidence = JSON.parse(bytes);
  if (!Array.isArray(evidence.fields) || evidence.fields.length !== 9 ||
      hash(evidence.fields) !== "2707dbf40e1311668dd31043f32d1a47df3b179c192023a4f04076fd1c422625") throw new Error("enum array exact projections mismatch");
  return evidence;
}
export const ENUM_ARRAY_TARGETS = verifyEnumArrayEvidence(await fs.readFile(ENUM_ARRAY_EVIDENCE)).fields;
export function isApprovedEnumArray(lock, pointer, node) {
  const target = ENUM_ARRAY_TARGETS.find(t => t.category === lock.category && t.pointer === pointer);
  return Boolean(target && lock.sha256 === target.sourceSha256 && hash(node) === target.beforeNodeSha256 &&
    node.type === "array" && isDeepStrictEqual(node.enum, target.node.enum) &&
    node.items?.type === "string" && !Object.hasOwn(node.items, "enum") && hash(node.items) === target.itemsSha256);
}
export const REMAINING_EVIDENCE = fileURLToPath(new URL("../sources/wapi-2.14.remaining-weekdays-evidence.json", import.meta.url));
export const REMAINING_EVIDENCE_SHA256 = "df87f316b566acfe45109f5efb55daa4c746062bb42e33f2e585a51e2db6c813";
export function verifyRemainingEvidence(bytes, expectedSha256 = REMAINING_EVIDENCE_SHA256) {
  if (hash(bytes) !== expectedSha256) throw new Error("remaining weekdays evidence digest mismatch");
  const evidence = JSON.parse(bytes);
  if (!Array.isArray(evidence.fields) || evidence.fields.length !== 26 ||
      hash(evidence.fields) !== "058ac938b04fe438e201efb037eec7a205deb7cb9195e5a93183bd39cbe931ce") throw new Error("remaining weekdays exact projections mismatch");
  return evidence;
}
// Independently hash-pinned reviewed target data; no discovery of future matches.
export const REMAINING_TARGETS = verifyRemainingEvidence(await fs.readFile(REMAINING_EVIDENCE)).fields;
export function isApprovedRemaining(lock, pointer, node) {
  const target = REMAINING_TARGETS.find(t => t.category === lock.category && t.pointer === pointer);
  return Boolean(target && lock.sha256 === target.sourceSha256 && hash(node) === target.beforeNodeSha256 &&
    node.type === "array" && isDeepStrictEqual(node.enum, target.enum) &&
    node.items?.type === "string" && !Object.hasOwn(node.items, "enum"));
}
export const NETWORK_POINTERS = [
  "Ipv6networkdiscoverybasicpollsettingsSwitchPortDataCollectionPollingSchedule",
  "Ipv6networkdiscoveryblackoutsettingBlackoutSchedule",
  "Ipv6networkportcontrolblackoutsettingBlackoutSchedule",
  "NetworkdiscoverybasicpollsettingsSwitchPortDataCollectionPollingSchedule",
  "NetworkdiscoveryblackoutsettingBlackoutSchedule",
  "NetworkportcontrolblackoutsettingBlackoutSchedule",
].map(name => `#/components/schemas/${name}/properties/weekdays`);
export const WEEKDAYS = ["SATURDAY", "SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"];
export const NETWORK_EVIDENCE_SHA256 = "2a2010bbfed36b4bf8041705ee55ea4d8eccc01dd6cfba6e4f7f8f75da05ca10";
export const NETWORK_EVIDENCE = fileURLToPath(new URL("../sources/wapi-2.14.network-schedule-evidence.json", import.meta.url));
export function verifyNetworkEvidence(bytes, expectedSha256 = NETWORK_EVIDENCE_SHA256) {
  if (hash(bytes) !== expectedSha256) throw new Error("network evidence digest mismatch");
  const evidence = JSON.parse(bytes);
  const expected = NETWORK_POINTERS.map((pointer, i) => {
    const object = i < 3 ? "ipv6network" : "network", basic = i % 3 === 0;
    const fieldPath = basic ? ["discovery_basic_poll_settings", "switch_port_data_collection_polling_schedule", "weekdays"] :
      [i % 3 === 1 ? "discovery_blackout_setting" : "port_control_blackout_setting", "blackout_schedule", "weekdays"];
    return { pointer, object, fieldPath, type: ["enum"], is_array: true, enum_values: WEEKDAYS,
      canonicalChain: [`objects/${object}.html#${object}.${fieldPath[0]}`, basic ? "additional/structs.html#discovery.basicpollsettings.switch_port_data_collection_polling_schedule" : "additional/structs.html#properties.blackoutsetting.blackout_schedule", "additional/structs.html#setting.schedule.weekdays"] };
  });
  if (!isDeepStrictEqual(evidence.fields, expected)) throw new Error("network evidence field projections mismatch");
  return evidence;
}
export function isApprovedNetwork(lock, pointer, node) {
  return lock.category === "ipam" && NETWORK_POINTERS.includes(pointer) && node.type === "array" &&
    isDeepStrictEqual(node.enum, WEEKDAYS) && node.items?.type === "string" && !Object.hasOwn(node.items, "enum");
}
export const DTC_POINTER = "#/components/schemas/DtcLbdn/properties/types";
export const DTC_VALUES = ["A", "AAAA", "NAPTR", "CNAME", "SRV"];
export const DTC_EVIDENCE_SHA256 = "3193400134a69975f9be826279fc8097dfe81e27553d9f78dc6585474cd7643c";
export const DTC_EVIDENCE = fileURLToPath(new URL("../sources/wapi-2.14.dtc-types-evidence.json", import.meta.url));
export function verifyDtcEvidence(bytes, expectedSha256 = DTC_EVIDENCE_SHA256) {
  if (hash(bytes) !== expectedSha256) throw new Error("DTC evidence digest mismatch");
  const evidence = JSON.parse(bytes);
  if (!isDeepStrictEqual(evidence.field, { pointer: DTC_POINTER, name: "types", type: ["enum"], is_array: true, enum_values: DTC_VALUES })) throw new Error("DTC evidence field projection mismatch");
  return evidence;
}
export function isApprovedDtc(lock, pointer, node) {
  return lock.category === "dtc" && pointer === DTC_POINTER && node.type === "array" &&
    isDeepStrictEqual(node.enum, DTC_VALUES) && node.items?.type === "string" && !Object.hasOwn(node.items, "enum");
}
export const COUNTER_POINTERS = ["critical", "informational", "major", "total", "warning"].map(field => `#/components/schemas/ThreatprotectionStatisticsStatInfos/properties/${field}`);
export const EVIDENCE_SHA256 = "b67c4dd64f2d844b4efe0b6f78c4882933745036dd2ec439b1d39c151b0b3c69";
export const EVIDENCE = fileURLToPath(new URL("../sources/wapi-2.14.counter-schema-evidence.json", import.meta.url));
export function verifyCounterEvidence(bytes, expectedSha256 = EVIDENCE_SHA256) {
  if (hash(bytes) !== expectedSha256) throw new Error("counter evidence digest mismatch");
  const evidence = JSON.parse(bytes);
  const expected = COUNTER_POINTERS.map(pointer => ({ pointer, name: pointer.split("/").at(-1), type: ["unsigned long integer"], is_array: false }));
  if (!isDeepStrictEqual(evidence.fields, expected)) throw new Error("counter evidence field projections mismatch");
  return evidence;
}
export function isApprovedCounter(lock, pointer, node) {
  return lock.category === "threatprotection" && COUNTER_POINTERS.includes(pointer) &&
    node.type === "object" && isDeepStrictEqual(node.enum, ["unsigned long integer"]);
}
export function walk(node, visit, pointer = "#") {
  if (!node || typeof node !== "object") return;
  visit(node, pointer);
  for (const [key, value] of Object.entries(node)) if (!key.startsWith("x-")) walk(value, visit, `${pointer}/${esc(key)}`);
}
export function classify(node, document) {
  if (node.type !== "array" || !Array.isArray(node.enum) || node.enum.length !== 1 || typeof node.enum[0] !== "string") return null;
  if (node.items?.$ref) {
    const target = resolvePointer(document, node.items.$ref);
    if (target.type === "object" && target.properties) return "object-label";
  }
  if (node.enum[0] === "string" && node.items?.type === "string" &&
      (!Object.hasOwn(node.items, "enum") || isDeepStrictEqual(node.items.enum, ["string"]))) return "string-label";
  return null;
}
// A proof of an enum contradiction only; not a general example validator.
export function enumContradiction(value, schema, document, seen = new Set()) {
  if (!schema || typeof schema !== "object" || seen.has(schema)) return false;
  const next = new Set([...seen, schema]);
  if (schema.$ref) return enumContradiction(value, resolvePointer(document, schema.$ref), document, next);
  if (Array.isArray(schema.enum) && !schema.enum.some(item => isDeepStrictEqual(item, value))) return true;
  if (Array.isArray(value) && schema.type === "array") return value.some(item => enumContradiction(item, schema.items, document, next));
  if (value && typeof value === "object" && !Array.isArray(value)) return Object.entries(value).some(([key, item]) => enumContradiction(item, schema.properties?.[key], document, next));
  return false;
}
const reasons = {
  "copy-selectors": "Explicit user-approved exact two copy selectors: relocate only existing ordered 16/23-value root enums to items.enum, preserving array types and every other constraint. WAPI 2.14 preview only; empty-array runtime behavior unverified; active 2.13.7 and 58 unresolved shape blockers unchanged.",
  "function-enums": "Explicit user-approved ten-node function package: nine structural-label quarantines retaining unresolved shape and one 44-value item-enum relocation. Exact canonical function evidence only; no inferred types, references or constraints, function execution, or active-contract changes.",
  "structural-shape": "Explicit user-approved 49 exact structural-label quarantines: remove only contradictory root/item enums and retain unresolved shape with full original schema. No references, item types or other constraints inferred; publication remains blocked independently of lint. TLS identity unverified; no runtime or function-output validation.",
  "remaining-enum-arrays": "Explicit user-approved 12 hash-pinned normal array fields: scalar allowed values belong to array items, corroborated by captured schema fields and canonical HTML chains; function inputs excluded and no other constraints inferred. TLS identity unverified; not runtime or operation-context validation.",
  "reviewed-enum-arrays": "Explicit user-approved nine hash-pinned array fields: scalar allowed values belong to array items, corroborated by exact captured schema fields and canonical HTML chains; no other constraints inferred. TLS identity unverified; not runtime or operation-context validation.",
  "remaining-weekdays": "Explicit user-approved 26 hash-pinned weekday targets: scalar allowed days belong to array items, corroborated by exact cached schema fields and canonical HTML chains; no other constraints inferred. TLS identity unverified; not runtime behavior validation.",
  "network-weekdays": "Explicit user-approved six network/ipv6network weekdays corrections: scalar allowed days belong to array items, corroborated by exact cached schema field paths and canonical HTML struct chains; no other constraints inferred. TLS identity unverified; not runtime behavior validation.",
  "dtc-types": "Explicit user-approved DtcLbdn.types correction: scalar allowed values belong to array items, as supported by appliance schema and reviewed documentation; no other constraints inferred. TLS identity unverified; not full runtime behavior validation.",
  "unsigned-counter": "Explicit user-approved five-field correction: appliance schema reports scalar unsigned long integer and snapshot documentation describes event counts; integer only, no inferred format or bounds. TLS identity was not verified; not full runtime behavior validation.",
  "object-label": "Scalar reference-name label cannot be a value of an array; referenced object properties retained without changes.",
  "string-label": "Scalar string type label cannot be a value of an array; string item constraints retained without changes.",
  example: "Original example contradicts an enum at its schema or resolved property/item context; no replacement inferred.",
};
function transformed(node, entry) {
  const result = structuredClone(node);
  if (entry.action === "quarantine-structural-enums") {
    for (const key of ["x-wapi-unresolved-shape", "x-wapi-original-structural-schema", "x-upstream-quarantined-structural-enums"]) {
      if (Object.hasOwn(node, key)) throw new Error(`structural metadata collision: ${entry.pointer}`);
    }
    result["x-wapi-unresolved-shape"] = true;
    result["x-wapi-original-structural-schema"] = structuredClone(node);
    result["x-upstream-quarantined-structural-enums"] = {
      source: entry.url, sourceSha256: entry.sourceSha256, nodeSha256: entry.beforeSha256,
      itemsSha256: node.items ? hash(node.items) : null,
      locations: node.type === "array" ? ["enum", "items.enum"] : ["enum"],
      originalPointer: entry.pointer, reason: entry.reason, reviewStatus: entry.reviewStatus,
      evidence: entry.evidence, evidenceSha256: entry.evidenceSha256,
      manifestEntry: `${entry.category}:${entry.pointer}:${entry.action}`,
    };
    delete result.enum;
    if (node.type === "array") delete result.items.enum;
    return result;
  }
  if (entry.action === "relocate-item-enum") {
    if (Object.hasOwn(node, "x-upstream-relocated-enum") || Object.hasOwn(node.items, "enum")) throw new Error(`metadata/items enum collision: ${entry.pointer}`);
    result["x-upstream-relocated-enum"] = { value: structuredClone(node.enum), originalPointer: `${entry.pointer}/enum`, destinationPointer: `${entry.pointer}/items/enum`, originalItems: { enumPresent: false, sha256: hash(node.items) }, source: entry.url, sourceSha256: entry.sourceSha256, nodeSha256: entry.beforeSha256, reason: entry.reason, reviewStatus: entry.reviewStatus, evidence: entry.evidence, evidenceSha256: entry.evidenceSha256, manifestEntry: `${entry.category}:${entry.pointer}:${entry.action}` };
    result.items.enum = structuredClone(node.enum);
    delete result.enum;
    return result;
  }
  if (entry.action === "correct-counter-type") {
    for (const key of ["x-upstream-invalid-type", "x-upstream-invalid-enum"]) if (Object.hasOwn(node, key)) throw new Error(`metadata collision: ${entry.pointer}`);
    const provenance = { source: entry.url, sourceSha256: entry.sourceSha256, nodeSha256: entry.beforeSha256, reason: entry.reason, reviewStatus: entry.reviewStatus, evidence: entry.evidence, evidenceSha256: entry.evidenceSha256, manifestEntry: `${entry.category}:${entry.pointer}:${entry.action}` };
    for (const key of ["type", "enum"]) result[`x-upstream-invalid-${key}`] = { ...provenance, value: structuredClone(node[key]), originalPointer: `${entry.pointer}/${key}` };
    result.type = "integer";
    delete result.enum;
    return result;
  }
  const key = entry.action === "quarantine-enum" ? "enum" : "example";
  const extension = `x-upstream-invalid-${key}`;
  if (Object.hasOwn(node, extension)) throw new Error(`metadata collision: ${entry.pointer}`);
  result[extension] = { value: result[key], originalPointer: `${entry.pointer}/${key}`, manifestEntry: `${entry.category}:${entry.pointer}:${entry.action}` };
  delete result[key];
  return result;
}
// Explicit one-time manifest authoring utility; never invoked by the preview CLI.
export function proposeManifest(sources) {
  const entries = [], counts = { "object-label": 0, "string-label": 0, "unsigned-counter": 0, "dtc-types": 0, "network-weekdays": 0, "remaining-weekdays": 0, "reviewed-enum-arrays": 0, "remaining-enum-arrays": 0, "structural-shape": 0 };
  for (const source of sources) {
    const { lock, document } = source;
    if (lock.category === "threatprotection") for (const pointer of COUNTER_POINTERS) {
      const node = resolvePointer(document, pointer);
      if (!isApprovedCounter(lock, pointer, node)) throw new Error(`counter precondition failed: ${pointer}`);
      counts["unsigned-counter"]++;
      entries.push(makeEntry(lock, pointer, node, "correct-counter-type", "unsigned-counter"));
    }
    walk(document, (node, pointer) => {
      const kind = classify(node, document);
      if (kind) {
        counts[kind]++;
        entries.push(makeEntry(lock, pointer, node, "quarantine-enum", kind));
      }
      if (Object.hasOwn(node, "example") && enumContradiction(node.example, node.schema ?? node, document)) {
        entries.push(makeEntry(lock, pointer, node, "quarantine-example", "example"));
      }
    });
  }
  // Append the single reviewed target without changing any pre-existing entry.
  const dtc = sources.find(source => source.lock.category === "dtc");
  if (dtc) {
    const node = resolvePointer(dtc.document, DTC_POINTER);
    if (!isApprovedDtc(dtc.lock, DTC_POINTER, node)) throw new Error("DTC precondition failed");
    counts["dtc-types"]++;
    entries.push(makeEntry(dtc.lock, DTC_POINTER, node, "relocate-item-enum", "dtc-types"));
  }
  const ipam = sources.find(source => source.lock.category === "ipam");
  if (ipam) for (const pointer of NETWORK_POINTERS) {
    const node = resolvePointer(ipam.document, pointer);
    if (!isApprovedNetwork(ipam.lock, pointer, node)) throw new Error(`network weekdays precondition failed: ${pointer}`);
    counts["network-weekdays"]++;
    entries.push(makeEntry(ipam.lock, pointer, node, "relocate-item-enum", "network-weekdays"));
  }
  for (const target of REMAINING_TARGETS) {
    const source = sources.find(s => s.lock.category === target.category);
    if (!source) throw new Error(`missing remaining weekdays category: ${target.category}`);
    const node = resolvePointer(source.document, target.pointer);
    if (!isApprovedRemaining(source.lock, target.pointer, node)) throw new Error(`remaining weekdays precondition failed: ${target.pointer}`);
    counts["remaining-weekdays"]++;
    entries.push(makeEntry(source.lock, target.pointer, node, "relocate-item-enum", "remaining-weekdays"));
  }
  for (const target of ENUM_ARRAY_TARGETS) {
    const source = sources.find(s => s.lock.category === target.category);
    if (!source) throw new Error(`missing enum array category: ${target.category}`);
    const node = resolvePointer(source.document, target.pointer);
    if (!isApprovedEnumArray(source.lock, target.pointer, node)) throw new Error(`enum array precondition failed: ${target.pointer}`);
    counts["reviewed-enum-arrays"]++;
    entries.push(makeEntry(source.lock, target.pointer, node, "relocate-item-enum", "reviewed-enum-arrays"));
  }
  for (const target of FINAL_ARRAY_TARGETS) {
    const source = sources.find(s => s.lock.category === target.category);
    if (!source) throw new Error(`missing 12 enum array category: ${target.category}`);
    const node = resolvePointer(source.document, target.pointer);
    if (!isApprovedFinalArray(source.lock, target.pointer, node)) throw new Error(`12 enum array precondition failed: ${target.pointer}`);
    counts["remaining-enum-arrays"]++;
    entries.push(makeEntry(source.lock, target.pointer, node, "relocate-item-enum", "remaining-enum-arrays"));
  }
  for (const target of STRUCTURAL_TARGETS) {
    const source = sources.find(s => s.lock.category === target.category);
    if (!source) throw new Error(`missing structural category: ${target.category}`);
    const node = resolvePointer(source.document, target.pointer);
    if (!isApprovedStructural(source.lock, target.pointer, node)) throw new Error(`structural precondition failed: ${target.pointer}`);
    counts["structural-shape"]++;
    entries.push(makeEntry(source.lock, target.pointer, node, "quarantine-structural-enums", "structural-shape"));
  }
  counts["function-enums"] = 0;
  for (const target of FUNCTION_TARGETS) {
    const source = sources.find(s => s.lock.category === target.category);
    if (!source) throw new Error(`missing function category: ${target.category}`);
    const node = resolvePointer(source.document, target.pointer);
    if (!isApprovedFunction(source.lock, target.pointer, node)) throw new Error(`function precondition failed: ${target.pointer}`);
    const constraintOnly = structuredClone(node);
    delete constraintOnly.enum;
    if (target.action === "quarantine-structural-label-enums") delete constraintOnly.items.enum;
    else constraintOnly.items.enum = structuredClone(node.enum);
    if (!isDeepStrictEqual(constraintOnly, target.proposedAfter) || hash(constraintOnly) !== target.proposedAfterSha256) throw new Error("function after projection mismatch");
    counts["function-enums"]++;
    entries.push(makeEntry(source.lock, target.pointer, node,
      target.action === "quarantine-structural-label-enums" ? "quarantine-structural-enums" : "relocate-item-enum", "function-enums"));
  }
  counts["copy-selectors"] = 0;
  for (const target of COPY_SELECTOR_TARGETS) {
    const source = sources.find(s => s.lock.category === target.category);
    if (!source) throw new Error(`missing copy selector category: ${target.category}`);
    const node = resolvePointer(source.document, target.pointer);
    if (!isApprovedCopySelector(source.lock, target.pointer, node)) throw new Error(`copy selector precondition failed: ${target.pointer}`);
    const after = structuredClone(node);
    after.items.enum = structuredClone(node.enum);
    delete after.enum;
    if (!isDeepStrictEqual(after, target.proposedAfter) || hash(after) !== target.proposedAfterNodeSha256) throw new Error("copy selector after projection mismatch");
    entries.push(makeEntry(source.lock, target.pointer, node, "relocate-item-enum", "copy-selectors"));
    counts["copy-selectors"]++;
  }
  if (counts["object-label"] !== 287 || counts["string-label"] !== 187) throw new Error(`unexpected classification counts: ${JSON.stringify(counts)}`);
  return { version: 1, policy: "Bounded reviewed preview only; ambiguous semantics blocked; no automatic future matching.", hashFormat: "SHA-256 of recursively key-sorted JSON, two-space indent, trailing newline", counts, sources: sources.map(({ lock }) => ({ category: lock.category, url: lock.url, sha256: lock.sha256 })), entries };
}
function makeEntry(lock, pointer, node, action, kind) {
  const entry = { category: lock.category, url: lock.url, sourceSha256: lock.sha256, pointer, beforeSha256: hash(node), action, kind, reason: reasons[kind], reviewStatus: "approved-bounded-policy" };
  if (kind === "copy-selectors") {
    entry.reviewStatus = "explicit-user-approved-exact-two-copy-selectors";
    entry.evidence = "wapi-2.14.copy-selector-approval-evidence.json";
    entry.evidenceSha256 = COPY_SELECTOR_EVIDENCE_SHA256;
  }
  if (kind === "function-enums") {
    entry.reviewStatus = "explicit-user-approved-ten-node-function-package";
    entry.evidence = "wapi-2.14.function-enum-evidence.json";
    entry.evidenceSha256 = FUNCTION_EVIDENCE_SHA256;
  }
  if (kind === "unsigned-counter") {
    entry.reviewStatus = "explicit-user-approved-five-field-extension";
    entry.evidence = "wapi-2.14.counter-schema-evidence.json";
    entry.evidenceSha256 = EVIDENCE_SHA256;
  }
  if (kind === "dtc-types") {
    entry.reviewStatus = "explicit-user-approved-dtc-types-relocation";
    entry.evidence = "wapi-2.14.dtc-types-evidence.json";
    entry.evidenceSha256 = DTC_EVIDENCE_SHA256;
  }
  if (kind === "network-weekdays") {
    entry.reviewStatus = "explicit-user-approved-six-network-weekdays-relocations";
    entry.evidence = "wapi-2.14.network-schedule-evidence.json";
    entry.evidenceSha256 = NETWORK_EVIDENCE_SHA256;
  }
  if (kind === "remaining-weekdays") {
    entry.reviewStatus = "explicit-user-approved-26-remaining-weekdays-relocations";
    entry.evidence = "wapi-2.14.remaining-weekdays-evidence.json";
    entry.evidenceSha256 = REMAINING_EVIDENCE_SHA256;
  }
  if (kind === "reviewed-enum-arrays") {
    entry.reviewStatus = "explicit-user-approved-nine-enum-array-relocations";
    entry.evidence = "wapi-2.14.enum-array-evidence.json";
    entry.evidenceSha256 = ENUM_ARRAY_EVIDENCE_SHA256;
  }
  if (kind === "remaining-enum-arrays") {
    entry.reviewStatus = "explicit-user-approved-12-enum-array-relocations";
    entry.evidence = "wapi-2.14.remaining-enum-array-evidence.json";
    entry.evidenceSha256 = FINAL_ARRAY_EVIDENCE_SHA256;
  }
  if (kind === "structural-shape") {
    entry.reviewStatus = "explicit-user-approved-49-structural-quarantines";
    entry.evidence = "wapi-2.14.structural-label-evidence.json";
    entry.evidenceSha256 = STRUCTURAL_EVIDENCE_SHA256;
  }
  entry.afterSha256 = hash(transformed(node, entry));
  return entry;
}
export function applyOverlay(sources, manifest) {
  const locks = sources.map(({ lock }) => ({ category: lock.category, url: lock.url, sha256: lock.sha256 }));
  if (!isDeepStrictEqual(locks, manifest.sources)) throw new Error("source lock mismatch");
  for (const source of sources) {
    if (source.bytes && hash(source.bytes) !== source.lock.sha256) throw new Error("raw source digest mismatch");
    if (source.bytes && !isDeepStrictEqual(JSON.parse(source.bytes), source.document)) throw new Error("source document differs from locked bytes / already transformed");
  }
  const clones = sources.map(source => ({ ...source, document: structuredClone(source.document) }));
  const seen = new Set();
  // Validate every before state before any change (including overlapping schema/example entries).
  if (!isDeepStrictEqual(manifest, proposeManifest(sources))) throw new Error("locked manifest differs from approved bounded inventory");
  for (const entry of manifest.entries) {
    const source = clones.find(s => s.lock.category === entry.category);
    if (!source || entry.url !== source.lock.url || entry.sourceSha256 !== source.lock.sha256) throw new Error("entry source mismatch");
    const id = `${entry.category}:${entry.pointer}:${entry.action}`;
    if (seen.has(id)) throw new Error("duplicate manifest entry");
    seen.add(id);
    const node = resolvePointer(source.document, entry.pointer);
    if (hash(node) !== entry.beforeSha256) throw new Error(`before hash mismatch / already transformed: ${entry.pointer}`);
    if (entry.kind === "copy-selectors") {
      if (!isApprovedCopySelector(source.lock, entry.pointer, node) || entry.action !== "relocate-item-enum" ||
          entry.reviewStatus !== "explicit-user-approved-exact-two-copy-selectors" || entry.reason !== reasons[entry.kind] ||
          entry.evidenceSha256 !== COPY_SELECTOR_EVIDENCE_SHA256) throw new Error("unapproved copy selector action");
    } else if (entry.kind === "function-enums") {
      const target = FUNCTION_TARGETS.find(t => t.category === entry.category && t.pointer === entry.pointer);
      if (!target || !isApprovedFunction(source.lock, entry.pointer, node) ||
          entry.action !== (target.action === "quarantine-structural-label-enums" ? "quarantine-structural-enums" : "relocate-item-enum") ||
          entry.reviewStatus !== "explicit-user-approved-ten-node-function-package" || entry.reason !== reasons[entry.kind] ||
          entry.evidenceSha256 !== FUNCTION_EVIDENCE_SHA256) throw new Error("unapproved function action");
    } else if (entry.kind === "structural-shape") {
      if (entry.reviewStatus !== "explicit-user-approved-49-structural-quarantines" || entry.reason !== reasons[entry.kind] ||
          entry.action !== "quarantine-structural-enums" || !isApprovedStructural(source.lock, entry.pointer, node)) throw new Error("unapproved structural action");
    } else if (entry.reviewStatus !== (entry.kind === "remaining-enum-arrays" ? "explicit-user-approved-12-enum-array-relocations" : entry.kind === "reviewed-enum-arrays" ? "explicit-user-approved-nine-enum-array-relocations" : entry.kind === "remaining-weekdays" ? "explicit-user-approved-26-remaining-weekdays-relocations" : entry.kind === "network-weekdays" ? "explicit-user-approved-six-network-weekdays-relocations" : entry.kind === "dtc-types" ? "explicit-user-approved-dtc-types-relocation" : entry.kind === "unsigned-counter" ? "explicit-user-approved-five-field-extension" : "approved-bounded-policy") || entry.reason !== reasons[entry.kind] ||
        (entry.action === "relocate-item-enum" ? !(entry.kind === "remaining-enum-arrays" && isApprovedFinalArray(source.lock, entry.pointer, node) || entry.kind === "reviewed-enum-arrays" && isApprovedEnumArray(source.lock, entry.pointer, node) || entry.kind === "remaining-weekdays" && isApprovedRemaining(source.lock, entry.pointer, node) || entry.kind === "dtc-types" && isApprovedDtc(source.lock, entry.pointer, node) || entry.kind === "network-weekdays" && isApprovedNetwork(source.lock, entry.pointer, node)) :
        (entry.action === "correct-counter-type" ? entry.kind !== "unsigned-counter" || !isApprovedCounter(source.lock, entry.pointer, node) :
          entry.action === "quarantine-enum" ? classify(node, source.document) !== entry.kind :
          entry.action !== "quarantine-example" || entry.kind !== "example" || !Object.hasOwn(node, "example") || !enumContradiction(node.example, node.schema ?? node, source.document)))) throw new Error("unapproved action");
    if (hash(transformed(node, entry)) !== entry.afterSha256) throw new Error("after hash mismatch");
  }
  for (const entry of manifest.entries) {
    const node = resolvePointer(clones.find(s => s.lock.category === entry.category).document, entry.pointer);
    const result = transformed(node, entry);
    for (const key of Object.keys(node)) delete node[key];
    Object.assign(node, result);
  }
  return clones;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length !== 2) throw new Error("usage: overlay-official-openapi.mjs (offline, ignored preview only)");
    const { sources } = await loadSources();
    const bytes = await fs.readFile(MANIFEST);
    const manifest = JSON.parse(bytes);
    verifyCounterEvidence(await fs.readFile(EVIDENCE));
    verifyDtcEvidence(await fs.readFile(DTC_EVIDENCE));
    verifyNetworkEvidence(await fs.readFile(NETWORK_EVIDENCE));
    verifyRemainingEvidence(await fs.readFile(REMAINING_EVIDENCE));
    verifyEnumArrayEvidence(await fs.readFile(ENUM_ARRAY_EVIDENCE));
    verifyFinalArrayEvidence(await fs.readFile(FINAL_ARRAY_EVIDENCE));
    verifyStructuralEvidence(await fs.readFile(STRUCTURAL_EVIDENCE));
    if (!isDeepStrictEqual(manifest, proposeManifest(sources))) throw new Error("locked manifest differs from approved bounded inventory");
    const document = bundleSources(applyOverlay(sources, manifest));
    document["x-documentation-note"] = "DERIVED compatibility preview with bounded structural corrections, five approved integer type corrections, 57 exact approved item-enum relocations, 58 structural-label quarantines with persistently unresolved shapes, and quarantined enum-invalid examples. Unresolved shape blocks publication independently of lint. Not a lossless contract, equivalence claim, or validation claim. Examples are not execution instructions.";
    document["x-compatibility-overlay"] = { manifest: "wapi-2.14.compatibility-overlay.json", sha256: hash(bytes) };
    const summary = { structuralFixes: manifest.entries.filter(e => e.action === "quarantine-enum").length, counterTypeFixes: manifest.entries.filter(e => e.action === "correct-counter-type").length, uniqueExamplesQuarantined: manifest.entries.filter(e => e.action === "quarantine-example").length, unresolvedErrors: null, validation: "not run; lint required separately" };
    if (summary.structuralFixes !== 474) throw new Error("unexpected locked structural count");
    if (summary.counterTypeFixes !== 5) throw new Error("unexpected locked counter type count");
    summary.itemEnumRelocations = manifest.entries.filter(e => e.action === "relocate-item-enum").length;
    if (summary.itemEnumRelocations !== 57 || manifest.counts["copy-selectors"] !== 2 || manifest.counts["network-weekdays"] !== 6 || manifest.counts["remaining-weekdays"] !== 26 || manifest.counts["reviewed-enum-arrays"] !== 9 || manifest.counts["remaining-enum-arrays"] !== 12) throw new Error("unexpected locked item enum relocation count");
    summary.structuralShapeQuarantines = manifest.entries.filter(e => e.action === "quarantine-structural-enums").length;
    if (summary.structuralShapeQuarantines !== 58) throw new Error("unexpected locked structural shape quarantine count");
    await fs.mkdir(path.dirname(OUTPUT), { recursive: true });
    await fs.writeFile(OUTPUT, serializeBundle(document));
    await fs.writeFile(path.join(path.dirname(OUTPUT), "compatibility-summary.json"), `${JSON.stringify(summary, null, 2)}\n`);
    console.log(JSON.stringify(summary));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
