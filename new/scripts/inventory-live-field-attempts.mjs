import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { safeRead } from "./inventory-ea-search-evidence.mjs";
import { hash } from "./inventory-active-search.mjs";

export const artifactPath = "LIVE_LAB_FIELD_ATTEMPTS.json";
export const catalog = [
  { id: "aaaa-ttl", object: "record:aaaa", fixtures: 2, runId: "mxtlwwyvjjc4txol", total: 19, validation: 13, cleanup: 6, gets: 14,
    note: "OWNED_AAAA_TTL_CANARY.md", implementationCommit: "507d86be", stages: [
      { intent: { ttl: 300, use_ttl: true }, unchanged: { ipv6addr: "2001:db8::10", ownership: "unchanged", parentDisabled: true } }] },
  { id: "mx-exchanger", object: "record:mx", fixtures: 4, runId: "mxtmsifs4bdy8zr1", total: 32, validation: 20, cleanup: 12, gets: 23,
    note: "OWNED_MX_EXCHANGER_CANARY.md", implementationCommit: "f7084294", stages: [
      { intent: { mail_exchanger: "beta.<owned-zone>" }, previous: { mail_exchanger: "alpha.<owned-zone>" },
        unchanged: { preference: 10, ownership: "unchanged", parentDisabled: true } }] },
  { id: "srv-selection-fields", object: "record:srv", fixtures: 3, runId: "mxxdl6ul5cemb1rr", total: 31, validation: 22, cleanup: 9, gets: 23,
    note: "OWNED_SRV_SELECTION_FIELDS_CANARY.md", implementationCommit: "7f87e703", evidenceDocsCommit: "556af7bb", stages: [
      { intent: { priority: 30 }, previous: { priority: 10 }, unchanged: { weight: 20, target: "alpha.<owned-zone>", port: 8443, ownership: "unchanged", parentDisabled: true } },
      { intent: { weight: 40 }, previous: { weight: 20 }, unchanged: { priority: 30, target: "alpha.<owned-zone>", port: 8443, ownership: "unchanged", parentDisabled: true } }] },
];
export const attempts = [
  { pass: 34, caseId: "aaaa-ttl", directory: "pass34-final-checks/attempt-20261218T212245602126Z", blocked: true },
  { pass: 35, caseId: "aaaa-ttl", directory: "pass35-aaaa-ttl/attempt-1797635683213", blocked: false },
  { pass: 36, caseId: "mx-exchanger", directory: "pass36-mx-exchanger/attempt-1797637172081", blocked: false },
  { pass: 37, caseId: "srv-selection-fields", directory: "pass37-srv-selection-fields/attempt-1797861884869", blocked: true },
  { pass: 38, caseId: "srv-selection-fields", directory: "pass38-srv-selection-fields/attempt-1797863553235", blocked: false },
];
// Exact reviewed input bytes; never refreshed by --write.
export const pins = {
  "new/scripts/live-validate-lab.mjs": "6a6f8239ce12871dd32371a6e4b5a901dc589041f681299ce132c2e432a9c747",
  "OWNED_AAAA_TTL_CANARY.md": "8adc7505d771edcfc15ead474fcbc092335f75cacb996c2ea40adbdb7988198e",
  "OWNED_MX_EXCHANGER_CANARY.md": "508c2fa6c8946c05588df9448c25a0f32bfab17bd45b4c52d9804ee8820a8dd2",
  "OWNED_SRV_SELECTION_FIELDS_CANARY.md": "ca6575abcb7d1e8bc37c27fa1d57c205f5d24acbdfc7cb372f526a84c7eab30c",
  "new/test-results/pass34-final-checks/attempt-20261218T212245602126Z/live-capacity.json": "559732e54e33ced932020ae7e151485def3e0f37a77d5202d72cfe78b60f5b16",
  "new/test-results/pass34-final-checks/attempt-20261218T212245602126Z/live-pre-audit.json": "9f3b8b712fe94160373a8760d7901d98b97e737e0125a103be845936a467ef44",
  "new/test-results/pass35-aaaa-ttl/attempt-1797635683213/live-capacity.json": "30cd74ec99175a42f2b6de46f01395cd0f542668b119a78570b78070d0cafdb0",
  "new/test-results/pass35-aaaa-ttl/attempt-1797635683213/live-pre-audit.json": "d37e3601b1bc49a92c1ce42a4f6b87e286321209b4e6cf92a1a5ad92450e4289",
  "new/test-results/pass35-aaaa-ttl/attempt-1797635683213/live-run-plan.json": "beb9d5514d2e9eca3a197a5fee96dca61a8fe78cc3ab162430dc0bfba776befc",
  "new/test-results/pass35-aaaa-ttl/attempt-1797635683213/live-invocation.json": "fd57764f6399fb486f5e0260bb53b8b27681667acf5800f66a0a394d9971e1e1",
  "new/test-results/pass35-aaaa-ttl/attempt-1797635683213/live-post-audit.json": "a7c67750cb4338e6deb5d9c9c78f7664f95c045a295490670a7958028c6daa2b",
  "new/test-results/pass36-mx-exchanger/attempt-1797637172081/live-capacity.json": "a305ab8e9455f88af86be55fcddd5bb39172cfb929fe8fc01d9d91070ba80650",
  "new/test-results/pass36-mx-exchanger/attempt-1797637172081/live-pre-audit.json": "81b80920b50e82d1c7940be0949d49dba282117b04f5a41d2857b14822daaa30",
  "new/test-results/pass36-mx-exchanger/attempt-1797637172081/live-run-plan.json": "b45023a97aa5d07596e15c4013c79e6bb068e012ee362c99ba56f0ead52e39bc",
  "new/test-results/pass36-mx-exchanger/attempt-1797637172081/live-invocation.json": "93687097aae00f1ce84762d48791ba5b7e5ee218c72632ce8119432ba85735e5",
  "new/test-results/pass36-mx-exchanger/attempt-1797637172081/live-post-audit.json": "6e5945a8582f7a254d240926a9348fcbce969ee96ed7a363d22d45119968e092",
  "new/test-results/pass37-srv-selection-fields/attempt-1797861884869/live-capacity.json": "b7e0dacf29afd192745bde5da0bed047171e5d3bd723676a1f1ac381087a0a02",
  "new/test-results/pass37-srv-selection-fields/attempt-1797861884869/live-pre-audit.json": "07fd9fbc4be17ba0edea4e70690b3e9669eb1490c3359dfa19b67ebd816ee378",
  "new/test-results/pass38-srv-selection-fields/attempt-1797863553235/live-capacity.json": "a10a81332acdcfc804b012f7dfacddc638dc037ef6aa5d22312d94afb3f0daf4",
  "new/test-results/pass38-srv-selection-fields/attempt-1797863553235/live-pre-audit.json": "32b033b0102a69745a146851aeb1108c7337efd08f7612f1d077d26f22226d73",
  "new/test-results/pass38-srv-selection-fields/attempt-1797863553235/live-run-plan.json": "698f37914520b2eb04e33c4b8aed2fa8130f5e83e1cc304bf67a3cea2f16edf9",
  "new/test-results/pass38-srv-selection-fields/attempt-1797863553235/live-invocation.json": "9f819997b4dbb78400f7e3dbae5a41499a5bdee7fc8db27cc359b976e1a2f74a",
  "new/test-results/pass38-srv-selection-fields/attempt-1797863553235/live-post-audit.json": "dc7ab17a4f148011102ecf99804b0c7fd8e2b5bd12a396b4daac6a54135660ce",
  "new/test-results/live-lab/mxtlwwyvjjc4txol/recovery.json": "011c270e4db2c80820d0b7ccfadcd165164306c6b3b20ea5d7de1bbb0ddf2909",
  "new/test-results/live-lab/mxtlwwyvjjc4txol/result.json": "b9d170edf7e92f4d811dca0f91a8eb8e2b8f7cf3a3ff2b3a8088c70a7f9b798e",
  "new/test-results/live-lab/mxtmsifs4bdy8zr1/recovery.json": "f72cf01992c88674bb99fe3d39cf33e26db183c1c2da3c895e891b777de4b9e7",
  "new/test-results/live-lab/mxtmsifs4bdy8zr1/result.json": "26134ce26007a76a5e1d3c2cb1e90c374db3fdd506e0cf4832db16288ad9d432",
  "new/test-results/live-lab/mxxdl6ul5cemb1rr/recovery.json": "6faaee8becb6183bb4139a780a61066d13d77b70a9bb1f979dcc15dcf358222b",
  "new/test-results/live-lab/mxxdl6ul5cemb1rr/result.json": "4590661f95631ab2d022598ee960b98f02ecf70cffa887c885d329e42668f4a5"
};
export const serialize = value => `${JSON.stringify(value, null, 2)}\n`;
const requireThat = (condition, label) => { if (!condition) throw new Error(label); };
const journalPath = id => {
  requireThat(typeof id === "string" && /^[a-z0-9]+$/.test(id), "Invalid run identity");
  return `new/test-results/live-lab/${id}/recovery.json`;
};
export function expectedIdentities(c) {
  const zone = `wapi-qa-${c.runId}.invalid`;
  return [`zone_auth|${zone}`, ...(c.id === "aaaa-ttl" ? [`record:aaaa|beta.${zone}`] :
    c.id === "mx-exchanger" ? [`record:a|alpha.${zone}`, `record:a|beta.${zone}`, `record:mx|delta.${zone}`] :
      [`record:a|alpha.${zone}`, `record:srv|_wapi._tcp.service.${zone}`])];
}
export function inputPaths() {
  return [...new Set(["new/scripts/live-validate-lab.mjs", ...catalog.map(c => c.note),
    ...attempts.flatMap(a => (a.blocked ? ["capacity", "pre-audit"] : ["capacity", "pre-audit", "run-plan", "invocation", "post-audit"])
      .map(n => `new/test-results/${a.directory}/live-${n}.json`)),
    ...catalog.flatMap(c => [journalPath(c.runId), `new/test-results/live-lab/${c.runId}/result.json`])])];
}

export async function buildInventory({ read, expectedHashes = pins }) {
  const sources = new Map();
  async function load(sourcePath, expected = expectedHashes[sourcePath]) {
    requireThat(/^[a-f0-9]{64}$/.test(expected ?? ""), "Incomplete hash bindings");
    let bytes;
    try { bytes = await read(sourcePath); }
    catch { throw new Error(`Missing required offline input: ${sourcePath}; ignored private inputs are not mock evidence`); }
    requireThat(hash(bytes) === expected, `Hash mismatch: ${sourcePath}`);
    const binding = { sourcePath, sha256: expected };
    if (sources.has(sourcePath)) requireThat(sources.get(sourcePath).sha256 === expected, "Conflicting hash bindings");
    sources.set(sourcePath, binding);
    return bytes;
  }
  for (const p of inputPaths()) await load(p);
  async function json(p, expected) {
    try { return JSON.parse(await load(p, expected)); }
    catch (e) { if (e instanceof SyntaxError) throw new Error(`Malformed JSON: ${p}`); throw e; }
  }
  function unresolvedCount(journal) {
    requireThat(Array.isArray(journal.entries) && journal.entries.every(e =>
      e && typeof e === "object" && (e.unresolved === undefined || e.unresolved === true)),
    "Invalid journal unresolved flags");
    return journal.entries.filter(e => e.unresolved === true).length;
  }
  async function audit(report, blocked) {
    requireThat(report.target === "10.113.21.86" && report.wapiVersion === "v2.14" &&
      report.tlsVerification === false, "Audit environment mismatch");
    requireThat(Array.isArray(report.sourceJournals) && report.sourceJournals.length > 0 && Array.isArray(report.runs), "Incomplete cohort bindings");
    const ids = new Set(), runs = new Map();
    for (const r of report.runs) {
      requireThat(!runs.has(r.runId), "Duplicate audit run");
      runs.set(r.runId, r);
    }
    for (const binding of report.sourceJournals) {
      requireThat(!ids.has(binding.runId), "Duplicate cohort binding");
      ids.add(binding.runId);
      await json(journalPath(binding.runId), binding.sha256);
    }
    if (blocked) {
      requireThat(report.disposition === "BLOCKED" && report.code === "TIMEOUT" && report.requests === 1 &&
        runs.size === ids.size && [...ids].every(id => runs.has(id)), "Invalid blocked audit");
      for (const r of runs.values()) {
        requireThat(r.disposition === "BLOCKED" && r.code === "TIMEOUT" && r.absent === 0 && r.present === 0 && r.unresolved === 0, "Blocked is not absence");
        const j = await json(journalPath(r.runId), report.sourceJournals.find(b => b.runId === r.runId).sha256);
        requireThat(j.runId === r.runId && j.entries?.length === r.identities, "Blocked cohort count mismatch");
        requireThat(unresolvedCount(j) === r.unresolved, "Journal unresolved count mismatch");
      }
      return { disposition: "BLOCKED", code: "TIMEOUT", requests: 1, method: "GET", absent: null,
        observedRuns: null, timestamp: report.timestamp, sourceJournals: report.sourceJournals };
    }
    requireThat(report.disposition === "OBSERVED_ABSENT" && report.code === "FRESH_OBSERVATION_ONLY" &&
      runs.size === ids.size && [...ids].every(id => runs.has(id)), "Incomplete absence bindings");
    let absent = 0;
    for (const r of runs.values()) {
      requireThat(Number.isSafeInteger(r.identities) && r.identities > 0 && r.absent === r.identities &&
        r.present === 0 && r.unresolved === 0 && r.disposition === "OBSERVED_ABSENT" &&
        r.code === "FRESH_OBSERVATION_ONLY", "Invalid absence count/status");
      const j = await json(journalPath(r.runId), report.sourceJournals.find(b => b.runId === r.runId).sha256);
      requireThat(j.runId === r.runId && j.entries?.length === r.identities, "Journal identity count mismatch");
      requireThat(unresolvedCount(j) === r.unresolved, "Journal unresolved count mismatch");
      absent += r.absent;
    }
    requireThat(report.requests === absent, "Audit request count mismatch");
    return { disposition: report.disposition, code: report.code, requests: report.requests, absent,
      observedRuns: runs.size, timestamp: report.timestamp, tlsVerification: false, sourceJournals: report.sourceJournals };
  }
  const rows = [];
  for (const a of attempts) {
    const c = catalog.find(c => c.id === a.caseId), base = `new/test-results/${a.directory}/live-`;
    const capacity = await json(`${base}capacity.json`), preRaw = await json(`${base}pre-audit.json`);
    requireThat(capacity.target === "10.113.21.86", "Capacity target mismatch");
    requireThat(capacity.wapiVersion === "v2.14" && capacity.tlsVerification === false && capacity.unresolved === 0 &&
      capacity.manifests === preRaw.sourceJournals?.length && capacity.prospectiveManifests === capacity.manifests + 1 &&
      capacity.prospectiveEntries === capacity.entries + c.fixtures, "Capacity count mismatch");
    const preAudit = await audit(preRaw, a.blocked);
    requireThat(capacity.entries === preRaw.runs.reduce((n,r) => n+r.identities,0), "Capacity cohort sum mismatch");
    const row = { pass: a.pass, caseId: c.id, outcome: a.blocked ? "pre-audit-blocked-timeout" : "passed",
      preAudit, fixturesCreated: a.blocked ? 0 : c.fixtures, mutationRequests: 0, postAudit: null };
    if (!a.blocked) {
      requireThat(preAudit.absent === capacity.entries, "Capacity/absence mismatch");
      const plan = await json(`${base}run-plan.json`), invocation = await json(`${base}invocation.json`);
      const result = await json(`new/test-results/live-lab/${c.runId}/result.json`);
      const journal = await json(journalPath(c.runId));
      requireThat(unresolvedCount(journal) === 0, "New journal unresolved count mismatch");
      requireThat([preRaw, plan, invocation].every(x => x.target === capacity.target) &&
        [plan, invocation].every(x => x.wapiVersion === "v2.14" && x.tlsVerification === false), "Attempt environment mismatch");
      requireThat(plan.runId === c.runId && plan.canaryCase === c.id && plan.maximumFixtures === c.fixtures &&
        invocation.runId === c.runId && JSON.stringify(invocation.result) === JSON.stringify(result), "Invocation/plan mismatch");
      requireThat(journal.runId === c.runId && journal.profile === "canary" && journal.canaryCase === c.id &&
        journal.entries.length === c.fixtures && new Set(journal.entries.map(e => `${e.type}|${e.name}`)).size === c.fixtures &&
        journal.entries.every(e => expectedIdentities(c).includes(`${e.type}|${e.name}`)),
      "Journal case/profile/identity mismatch");
      requireThat(result.status === "passed" && result.cleanup === "passed" && result.profile === "canary" &&
        result.canaryCase === c.id && result.tlsVerification === false && Array.isArray(result.audit), "Unsuccessful advisory");
      const counts = { GET: 0, POST: 0, PUT: 0, DELETE: 0 }, phases = { validation: 0, cleanup: 0 };
      for (const event of result.audit) {
        requireThat(Object.hasOwn(counts, event.method) && Object.hasOwn(phases, event.phase) &&
          event.status === (event.method === "POST" ? 201 : 200), "Unknown method/phase/status");
        if (event.method === "PUT") requireThat(event.object === c.object && event.phase === "validation", "Unexpected PUT");
        if (event.method === "DELETE") requireThat(event.phase === "cleanup", "Unexpected DELETE");
        counts[event.method]++; phases[event.phase]++;
      }
      requireThat(result.audit.length === c.total && counts.GET === c.gets && counts.POST === c.fixtures &&
        counts.DELETE === c.fixtures && counts.PUT === c.stages.length && phases.validation === c.validation &&
        phases.cleanup === c.cleanup, "Canary request count mismatch");
      const putIndexes = result.audit.flatMap((e,i) => e.method === "PUT" ? [i] : []);
      for (const [stage,index] of putIndexes.entries()) {
        const next = putIndexes[stage+1] ?? result.audit.findIndex(e => e.phase === "cleanup");
        requireThat(result.audit.slice(index+1,next).some(e => e.method === "GET" && e.object === c.object),
          "Missing ordered stage readback request");
      }
      const postRaw = await json(`${base}post-audit.json`);
      requireThat(postRaw.target === capacity.target, "Post-audit environment mismatch");
      row.postAudit = await audit(postRaw, false);
      const postIds = new Set(row.postAudit.sourceJournals.map(b => b.runId));
      requireThat(row.postAudit.absent === preAudit.absent + c.fixtures && postIds.size === preAudit.observedRuns + 1 &&
        postIds.has(c.runId) && preAudit.sourceJournals.every(b => row.postAudit.sourceJournals.some(p => p.runId === b.runId && p.sha256 === b.sha256)),
      "Old cohort changed or incomplete post-audit");
      row.runId = c.runId; row.requests = { total: c.total, ...counts, ...phases };
      row.mutationRequests = counts.POST + counts.PUT + counts.DELETE;
      row.readbackStatus = "reviewed-runner-assertions-passed";
    } else row.requests = { total: 1, GET: 1, POST: 0, PUT: 0, DELETE: 0 };
    rows.push(row);
  }
  const cases = catalog.map(c => ({ caseId: c.id, object: c.object, transport: "Node", sourceNote: c.note,
    implementationCommit: c.implementationCommit, ...(c.evidenceDocsCommit ? { evidenceDocsCommit: c.evidenceDocsCommit } : {}),
    stages: c.stages.map((s, i) => ({ order: i + 1, method: "PUT", ...s,
      readbackStatus: "reviewed-runner-assertions-passed", observedValues: null,
      observedValuesAvailability: "not-retained; exact expectations are not raw observed values" })) }));
  return { schemaVersion: 1, purpose: "Scoped three Node cases only; not a complete API or attempt inventory.",
    evidenceBasis: "Successful saved advisory plus reviewed runner code assertions; no raw readback bodies or packet proof. No DNS, service, language parity or full API claim. Historical absence only; blocked attempts do not refresh it.",
    stats: { scopedCaseCount: cases.length, behaviorStageCount: cases.reduce((n,c) => n+c.stages.length,0),
      changedObjectFieldCount: new Set(cases.flatMap(c => c.stages.flatMap(s => Object.keys(s.intent).map(f => `${c.object}|${f}`)))).size,
      eligibleRuntimeObjectFieldCaseCount: null, attemptCount: rows.length,
      successfulAttemptCount: rows.filter(r => r.outcome === "passed").length,
      blockedAttemptCount: rows.filter(r => r.outcome !== "passed").length },
    cases, attempts: rows, sources: [...sources.values()].sort((a,b) => a.sourcePath.localeCompare(b.sourcePath)) };
}
export async function generate(repository, mode = "--check") {
  requireThat(["--check", "--write"].includes(mode), "Use --write or --check");
  const bytes = serialize(await buildInventory({ read: p => safeRead(repository, p) }));
  if (mode === "--write") {
    try { requireThat(!(await fs.lstat(path.join(repository, artifactPath))).isSymbolicLink(), "Symlink output"); }
    catch (e) { if (e.code !== "ENOENT") throw e; }
    await fs.writeFile(path.join(repository, artifactPath), bytes);
  } else requireThat((await safeRead(repository, artifactPath)).toString() === bytes, "Artifact drift; run --write");
  return { mode, sha256: hash(bytes), bytes: Buffer.byteLength(bytes), stats: JSON.parse(bytes).stats };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length > 3) { console.error("Use --write or --check"); process.exitCode = 1; }
  else generate(fileURLToPath(new URL("../../", import.meta.url)), process.argv[2]).then(r => console.log(JSON.stringify(r)))
    .catch(e => { console.error(e.message); process.exitCode = 1; });
}
