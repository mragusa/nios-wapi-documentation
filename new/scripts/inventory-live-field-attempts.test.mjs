import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { buildInventory, catalog, attempts, inputPaths, serialize, expectedIdentities } from "./inventory-live-field-attempts.mjs";
import { hash } from "./inventory-active-search.mjs";
import { safeRead } from "./inventory-ea-search-evidence.mjs";

function fixture() {
  const files = new Map(inputPaths().map(p => [p, Buffer.from("reviewed fixture source")]));
  const set = (p, x) => files.set(p, Buffer.from(JSON.stringify(x)));
  const journal = (id, n, c) => ({ runId: id, profile: "canary", canaryCase: c,
    entries: Array.from({ length: n }, (_, i) => ({ type: i ? "record:a" : "zone_auth", name: `fixture-${i}` })) });
  const jp = id => `new/test-results/live-lab/${id}/recovery.json`;
  set(jp("old"), journal("old", 1, "historical"));
  for (const c of catalog) {
    const j = journal(c.runId, c.fixtures, c.id);
    j.entries = expectedIdentities(c).map(s => { const [type,name] = s.split("|"); return { type,name }; });
    set(jp(c.runId), j);
    const audit = [];
    const add = (method, n, phase) => { for (let i = 0; i < n; i++) audit.push({ method, phase, object: c.object, status: method === "POST" ? 201 : 200 }); };
    add("POST", c.fixtures, "validation");
    for (const stage of c.stages) { void stage; add("PUT", 1, "validation"); add("GET", 1, "validation"); }
    add("GET", c.validation - c.fixtures - 2*c.stages.length, "validation");
    add("DELETE", c.fixtures, "cleanup"); add("GET", c.cleanup - c.fixtures, "cleanup");
    set(`new/test-results/live-lab/${c.runId}/result.json`, {
      status: "passed", cleanup: "passed", profile: "canary", canaryCase: c.id, tlsVerification: false, audit });
  }
  const environment = { target: "10.113.21.86", wapiVersion: "v2.14", tlsVerification: false, timestamp: "2026-12-21T14:35:20.590Z" };
  const cohort = ["old"];
  const report = blocked => ({
    ...environment, disposition: blocked ? "BLOCKED" : "OBSERVED_ABSENT",
    code: blocked ? "TIMEOUT" : "FRESH_OBSERVATION_ONLY",
    requests: blocked ? 1 : cohort.reduce((n,id) => n + JSON.parse(files.get(jp(id))).entries.length, 0),
    sourceJournals: cohort.map(runId => ({ runId, sha256: hash(files.get(jp(runId))) })),
    runs: cohort.map(runId => {
      const identities = JSON.parse(files.get(jp(runId))).entries.length;
      return { runId, identities, absent: blocked ? 0 : identities, present: 0, unresolved: 0,
        disposition: blocked ? "BLOCKED" : "OBSERVED_ABSENT", code: blocked ? "TIMEOUT" : "FRESH_OBSERVATION_ONLY" };
    }),
  });
  for (const a of attempts) {
    const c = catalog.find(c => c.id === a.caseId), base = `new/test-results/${a.directory}/live-`;
    const pre = report(a.blocked), entries = cohort.reduce((n,id) => n + JSON.parse(files.get(jp(id))).entries.length, 0);
    set(`${base}capacity.json`, { ...environment, manifests: cohort.length, entries,
      prospectiveManifests: cohort.length + 1, prospectiveEntries: entries + c.fixtures, unresolved: 0 });
    set(`${base}pre-audit.json`, pre);
    if (!a.blocked) {
      set(`${base}run-plan.json`, { ...environment, runId: c.runId, canaryCase: c.id, maximumFixtures: c.fixtures });
      set(`${base}invocation.json`, { ...environment, runId: c.runId,
        result: JSON.parse(files.get(`new/test-results/live-lab/${c.runId}/result.json`)) });
      cohort.push(c.runId); set(`${base}post-audit.json`, report(false));
    }
  }
  return { files, set, mutate(p, fn) { const x = JSON.parse(files.get(p)); fn(x); set(p,x); },
    options() { return { expectedHashes: Object.fromEntries([...files].map(([p,b]) => [p,hash(b)])),
      read: async p => { if (!files.has(p)) throw new Error("missing"); return files.get(p); } }; } };
}
const prePath = (i = 1) => `new/test-results/${attempts[i].directory}/live-pre-audit.json`;
test("bounded totals, blocked attempts and no invented readback; deterministic", async () => {
  const f = fixture(), x = await buildInventory(f.options());
  assert.deepEqual(x.stats, { scopedCaseCount: 3, behaviorStageCount: 4, changedObjectFieldCount: 5,
    eligibleRuntimeObjectFieldCaseCount: null, attemptCount: 5, successfulAttemptCount: 3, blockedAttemptCount: 2 });
  for (const i of [0,3]) {
    assert.equal(x.attempts[i].preAudit.absent, null);
    assert.equal(x.attempts[i].postAudit, null);
    assert.equal(x.attempts[i].mutationRequests, 0);
    assert.equal(x.attempts[i].fixturesCreated, 0);
  }
  assert.equal(x.attempts[1].readbackStatus, "reviewed-runner-assertions-passed");
  for (const c of x.cases) for (const s of c.stages) {
    assert.equal(s.observedValues, null); assert.match(s.observedValuesAvailability, /not-retained/);
  }
  assert.deepEqual(x.cases[2].stages.map(s => s.intent), [{ priority: 30 }, { weight: 40 }]);
  assert.equal(x.cases[2].stages[0].unchanged.weight, 20);
  assert.equal(x.cases[2].stages[1].unchanged.priority, 30);
  assert.equal(serialize(x), serialize(await buildInventory(f.options())));
  // Project only allowlisted metadata: fixture identities and sensitive-shaped keys must not leak.
  assert.doesNotMatch(serialize(x), /fixture-\d|"(?:password|authorization|view|ref|owner)"\s*:/i);
});
test("hash mismatch and missing private input fail closed", async () => {
  const f = fixture(), options = f.options();
  f.files.set(prePath(), Buffer.from("{}"));
  await assert.rejects(buildInventory(options), /Hash mismatch/);
  f.files.delete(prePath());
  await assert.rejects(buildInventory(options), /ignored private inputs are not mock evidence/);
});
test("incomplete hash bindings fail closed", async () => {
  const f = fixture(), options = f.options(); delete options.expectedHashes[prePath()];
  await assert.rejects(buildInventory(options), /Incomplete hash bindings/);
});
for (const [label, mutate, error] of [
  ["incomplete cohort", x => x.sourceJournals.pop(), /Capacity count|cohort|bindings/],
  ["unknown disposition", x => { x.disposition = "UNKNOWN"; }, /bindings/],
  ["incorrect count", x => { x.runs[0].absent++; }, /count/],
  ["missing absence", x => { delete x.runs[0].absent; }, /count/],
  ["null absence", x => { x.runs[0].absent = null; }, /count/],
  ["wrong request count", x => { x.requests++; }, /request count/],
]) test(label, async () => {
  const f = fixture(); f.mutate(prePath(), mutate);
  await assert.rejects(buildInventory(f.options()), error);
});
test("blocked cannot claim absence", async () => {
  const f = fixture(); f.mutate(prePath(0), x => { x.runs[0].absent = 1; });
  await assert.rejects(buildInventory(f.options()), /Blocked is not absence/);
});
test("malformed input rejected without contents", async () => {
  const f = fixture(); f.files.set(prePath(), Buffer.from("{"));
  await assert.rejects(buildInventory(f.options()), /Malformed JSON/);
});
test("mutable global checkpoints are not evidence inputs", () => {
  assert.ok(!inputPaths().includes("checkpoints.md"));
});
test("existing implementation and evidence-doc commits remain distinct", async () => {
  const x = await buildInventory(fixture().options());
  assert.deepEqual(x.cases.map(c => c.implementationCommit), ["507d86be", "f7084294", "7f87e703"]);
  assert.equal(x.cases[2].evidenceDocsCommit, "556af7bb");
});
test("agreement on wrong target does not authorize capacity or audits", async () => {
  const f = fixture();
  for (const a of attempts) for (const n of a.blocked ? ["capacity","pre-audit"] : ["capacity","pre-audit","run-plan","invocation","post-audit"]) {
    f.mutate(`new/test-results/${a.directory}/live-${n}.json`, x => { x.target = "192.0.2.86"; });
  }
  await assert.rejects(buildInventory(f.options()), /Capacity target mismatch/);
  f.mutate(`new/test-results/${attempts[0].directory}/live-capacity.json`, x => { x.target = "10.113.21.86"; });
  await assert.rejects(buildInventory(f.options()), /Audit environment mismatch/);
});
for (const flag of [true, false, null]) test(`bound journal unresolved flag ${flag} rejected`, async () => {
  const f = fixture(), p = "new/test-results/live-lab/old/recovery.json";
  f.mutate(p, x => { x.entries[0].unresolved = flag; });
  const sha256 = hash(f.files.get(p));
  // Rebind synthetic bytes so this exercises semantics rather than the hash guard.
  for (const [source,bytes] of f.files) {
    if (!source.endsWith("audit.json")) continue;
    const report = JSON.parse(bytes);
    for (const binding of report.sourceJournals) if (binding.runId === "old") binding.sha256 = sha256;
    f.set(source,report);
  }
  await assert.rejects(buildInventory(f.options()), /journal unresolved/i);
});
test("new successful journal cannot retain unresolved entry", async () => {
  const f = fixture(), p = `new/test-results/live-lab/${catalog[0].runId}/recovery.json`;
  f.mutate(p, x => { x.entries[0].unresolved = true; });
  await assert.rejects(buildInventory(f.options()), /New journal unresolved count mismatch/);
});
test("audit unresolved count cannot disagree with clear bound journal", async () => {
  const f = fixture(); f.mutate(prePath(), x => { x.runs[0].unresolved = 1; });
  await assert.rejects(buildInventory(f.options()), /absence count\/status/);
});
test("successful status alone is insufficient: reject request audit drift", async () => {
  const f = fixture(), c = catalog[0], p = `new/test-results/live-lab/${c.runId}/result.json`;
  f.mutate(p, x => { x.audit[0].status = 500; });
  f.mutate(`new/test-results/${attempts[1].directory}/live-invocation.json`, x => { x.result = JSON.parse(f.files.get(p)); });
  await assert.rejects(buildInventory(f.options()), /Unknown method\/phase\/status/);
});
test("synthetic fixtures read from temp directory; safe reader rejects escapes", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "field-attempts-"));
  try {
    const f = fixture();
    for (const [p,b] of f.files) {
      await fs.mkdir(path.dirname(path.join(dir,p)), { recursive: true });
      await fs.writeFile(path.join(dir,p), b);
    }
    const x = await buildInventory({ ...f.options(), read: p => safeRead(dir,p) });
    assert.equal(x.stats.attemptCount, 5);
    await assert.rejects(safeRead(dir,"../escape"), /Unsafe/);
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
});
