import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { buildProposal, summarizeLive, verifyBytes, TARGETS, ITEMS_SHA256 } from "./prepare-copy-selector-proposal.mjs";
import { hash } from "./overlay-official-openapi.mjs";
import { serializeBundle } from "./bundle-official-openapi.mjs";

// Tracked, sanitized pending data only. No private cache, appliance snapshot or live lab reads.
const pending = JSON.parse(await fs.readFile(new URL("../sources/wapi-2.14.copy-selector-proposal.json", import.meta.url)));
test("tracked artifact stays pending and names only the exact preview targets", () => {
  assert.equal(pending.status, "awaiting-exact-approval");
  assert.equal(pending.version, "2.14");
  assert.deepEqual(pending.entries.map(({ category, pointer }) => ({ category, pointer })),
    TARGETS.map(({ category, pointer }) => ({ category, pointer })));
  assert.equal(pending.prediction.relinted, false);
});
function fixture() {
  const source = { info: { version: "2.14" }, components: { schemas: {} } };
  for (const entry of pending.entries) {
    source.components.schemas[entry.pointer.split("/")[3]] = { properties: { select_records: structuredClone(entry.before) } };
  }
  const sourceBytes = serializeBundle(source), sourceSha256 = hash(sourceBytes);
  const rows = pending.entries.map(entry => ({
    category: entry.category, rawPointer: entry.pointer, beforeNodeSha256: hash(entry.before), sourceSha256,
    current: { type: entry.before.type, enum: structuredClone(entry.before.enum), items: structuredClone(entry.before.items) },
    operationContexts: [structuredClone(entry.operationContext)],
    functionHtml: { status: "available", unmatchedContexts: [], matches: [{
      object: entry.object, functionName: entry.functionName, direction: "Input fields", fieldPath: ["select_records"],
      contextIndices: [0], enumStatus: "explicit", documentationTypingHint: "string", typeConflict: true,
      sourceEnumSetEquality: true, explicitTypeEnumLists: [structuredClone(entry.before.enum)],
      chain: [{ ...entry.documentation, functionName: entry.functionName, direction: "Input fields", field: "select_records" }],
    }] },
  }));
  const live = pending.entries.map(entry => ({
    status: "passed", cleanup: "passed", tlsVerification: false,
    plan: { selectCases: entry.live.cases.map(c => structuredClone(c.select_records)),
      clear_destination_first: false, replace_existing_records: false,
      ...(entry.object === "zone_rp" ? { destinationRepresentation: structuredClone(entry.live.destinationRepresentation) } : {}) },
    copyObservations: entry.live.cases.map(c => ({ name: Array.isArray(c.select_records) ? c.select_records.join("+") : c.select_records,
      shape: c.shape, status: c.status, semanticVerified: c.semanticVerified, httpStatus: c.httpStatus,
      ...(c.shape === "string" ? { errorSummary: { knownFieldsMentioned: ["select_records"], reasonHints: ["expected", "list"] } } : {}) })),
    audit: [
      ...entry.live.cases.map(c => ({ operation: "copy-owned-records", object: entry.object, method: "POST", phase: "validation", status: c.httpStatus })),
      ...Array.from({ length: 13 }, () => ({ method: "DELETE" })),
      ...Array.from({ length: 82 }, () => ({ method: "GET" })),
    ],
  }));
  return { input: { version: "2.14", sourceBytes, source, rows, live,
    cleanup: structuredClone(pending.independentCleanup),
    evidence: { live: pending.entries.map(e => ({ path: e.live.path, sha256: e.live.sha256 })), cleanup: {}, runner: {} } },
    locks: { sourceSha256, itemsSha256: ITEMS_SHA256, targets: structuredClone(TARGETS) } };
}
test("golden projections move enum only, retaining complete raw nodes and order", () => {
  const { input, locks } = fixture(), original = structuredClone(input);
  const proposal = buildProposal(input, locks);
  assert.deepEqual(input, original);
  assert.equal(proposal.status, "awaiting-exact-approval");
  assert.equal(proposal.entries.length, 2);
  assert.ok(proposal.limitations.some(text => text.includes("WAPI acceptance of empty arrays is unverified")));
  for (const [i, entry] of proposal.entries.entries()) {
    assert.deepEqual(entry.before, pending.entries[i].before);
    assert.deepEqual(entry.proposedAfter, pending.entries[i].proposedAfter);
    assert.equal(entry.proposedAfterNodeSha256, hash(entry.proposedAfter));
    const reverted = structuredClone(entry.proposedAfter);
    reverted.enum = reverted.items.enum;
    delete reverted.items.enum;
    assert.deepEqual(reverted, entry.before);
    assert.equal(hash(entry.before), TARGETS[i].beforeNodeSha256);
  }
});
const negatives = {
  "source bytes": f => { f.input.sourceBytes += " "; },
  "node digest": f => { f.input.source.components.schemas.ZoneAuthCopyzonerecordsRequest.properties.select_records.description += "changed"; f.input.sourceBytes = serializeBundle(f.input.source); f.locks.sourceSha256 = hash(f.input.sourceBytes); },
  "items digest": f => { f.locks.itemsSha256 = "wrong"; },
  "selector": f => { f.locks.targets[0].pointer += "_other"; },
  "category": f => { f.locks.targets[0].category = "grid"; },
  "function": f => { f.input.rows[0].functionHtml.matches[0].functionName = "restartservices"; },
  "direction": f => { f.input.rows[0].operationContexts[0].traversal[0] = "responses"; },
  "ambiguous chains": f => { f.input.rows[0].functionHtml.matches.push(f.input.rows[0].functionHtml.matches[0]); },
  "enum values": f => { f.input.rows[0].functionHtml.matches[0].explicitTypeEnumLists[0][0] = "other"; },
  "enum order": f => { f.input.rows[0].functionHtml.matches[0].explicitTypeEnumLists[0].reverse(); },
  "missing cases": f => { f.input.live[0].plan.selectCases.pop(); },
  "all rejected success label": f => { f.input.live[0].copyObservations[1].status = "rejected"; },
  "semantic false": f => { f.input.live[0].copyObservations[1].semanticVerified = false; },
  "cleanup failed": f => { f.input.live[0].cleanup = "failed"; },
  "TLS truth": f => { f.input.live[0].tlsVerification = true; },
  "version": f => { f.input.version = "2.13.7"; },
  "extra targets": f => { f.locks.targets.push(f.locks.targets[0]); },
  "independent cleanup": f => { f.input.cleanup.retained = 1; },
  "audit function identity": f => { f.input.live[0].audit[0].object = "zone_rp"; },
  "RPZ representation": f => { f.input.live[1].plan.destinationRepresentation.sameViewOnly = false; },
};
for (const [name, mutate] of Object.entries(negatives)) test(`fail closed: ${name}`, () => {
  const f = fixture();
  mutate(f);
  assert.throws(() => buildProposal(f.input, f.locks));
});
test("byte evidence guard and standalone live summary are pure", () => {
  verifyBytes("fixture", hash("fixture"));
  assert.throws(() => verifyBytes("modified", hash("fixture")));
  const f = fixture(), before = structuredClone(f.input.live[0]);
  assert.equal(summarizeLive(f.input.live[0], TARGETS[0]).cases[1].semanticVerified, true);
  assert.deepEqual(f.input.live[0], before);
});
