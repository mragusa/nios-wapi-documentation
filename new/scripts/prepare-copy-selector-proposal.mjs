import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual as equal } from "node:util";
import { spawnSync } from "node:child_process";
import { loadSources, resolvePointer } from "./official-wapi-source.mjs";
import { hash } from "./overlay-official-openapi.mjs";
import { serializeBundle } from "./bundle-official-openapi.mjs";
import { attachFunctionHtml } from "./reconcile-wapi214-contract.mjs";

const root = new URL("../", import.meta.url);
export const OUTPUT = new URL("sources/wapi-2.14.copy-selector-proposal.json", root);
export const SOURCE_SHA256 = "5aaed0c0c970bc4e0423e80c761458427369a4ba4d26f9359f5d8799d316fc45";
export const ITEMS_SHA256 = "bf0b727f7b1c6d07c7312c6c7760fd34302744385611a86804210c77d80b0cc7";
export const TARGETS = [
  { category: "dns", pointer: "#/components/schemas/ZoneAuthCopyzonerecordsRequest/properties/select_records", object: "zone_auth", functionName: "copyzonerecords", enumCount: 16, beforeNodeSha256: "5d8bb1bfffcb3955b7cf291f8bdfa9ef5f8180e0f6ed1351e692964c8792b8ee" },
  { category: "dns", pointer: "#/components/schemas/ZoneRpCopyRpzRecordsRequest/properties/select_records", object: "zone_rp", functionName: "copy_rpz_records", enumCount: 23, beforeNodeSha256: "d0d573068cc2d4f5f2632bd335b6ccd554a61f12743337f62f1e810b666d6f7c" },
];
const liveLocks = [
  ["test-results/live-lab/mxd3zh1l6bpgkaas/result.json", "bf4fd2c77c7d25bfdf592f98c0ddb37094cb2edb682ecd522704afb842f5ad30"],
  ["test-results/live-lab/mxd7hxpxfxx26ca4/result.json", "a62406bb6ffe4c596c22cad210583e071c56567299054e78d45659a026c33b73"],
];
const cleanupLock = ["test-results/lab-validation/cleanup-verification-rpz-copy-final-20261207.json", "91f7e79ec534a7ca57c5480e68b8f493ee38cf9f4883a10986347a71d67d1d64"];
const runnerLock = ["scripts/live-validate-lab.mjs", "8b12d30b5f88fa1977bda130eed80f7099a0324e0a8cd7be0c0ab62ccd848cb2"];
function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}
export function verifyBytes(bytes, expected) {
  requireThat(hash(bytes) === expected, "artifact bytes digest mismatch");
}

export function summarizeLive(result, target) {
  requireThat(result.status === "passed" && result.cleanup === "passed" && result.tlsVerification === false, "live status/cleanup/TLS mismatch");
  const first = target.object === "zone_auth" ? "A" : "SubstituteCName";
  const second = target.object === "zone_auth" ? "AAAA" : "SubstituteARecord";
  const expectedCases = [first, [first], [first, second]];
  requireThat(equal(result.plan?.selectCases, expectedCases), "live select cases mismatch");
  requireThat(result.plan.clear_destination_first === false && result.plan.replace_existing_records === false, "live fixed options mismatch");
  const operations = result.audit.filter(a => a.operation === "copy-owned-records");
  requireThat(result.audit.length === 98 && result.audit.filter(a => ["POST", "PUT", "PATCH", "DELETE"].includes(a.method)).length === 16, "live request counts mismatch");
  requireThat(operations.length === 3 && operations.every(a => a.object === target.object && a.method === "POST" && a.phase === "validation"), "live function audit mismatch");
  requireThat(result.copyObservations?.length === 3, "live observations missing");
  const cases = expectedCases.map((select_records, i) => {
    const observation = result.copyObservations[i], scalar = i === 0;
    requireThat(observation.name === (scalar ? select_records : select_records.join("+")) &&
      observation.shape === (scalar ? "string" : "array") &&
      observation.status === (scalar ? "rejected" : "accepted") &&
      observation.semanticVerified === !scalar &&
      observation.httpStatus === (scalar ? 400 : 200) &&
      operations[i].status === observation.httpStatus, "live case outcome mismatch");
    requireThat(!observation.function || observation.function === target.functionName, "live function identity mismatch");
    if (scalar) requireThat(equal(observation.errorSummary?.knownFieldsMentioned, ["select_records"]) &&
      equal(observation.errorSummary?.reasonHints, ["expected", "list"]), "scalar expected-list hint missing");
    return { select_records, shape: observation.shape, status: observation.status, httpStatus: observation.httpStatus,
      semanticVerified: observation.semanticVerified, ...(scalar ? { reasonHints: ["expected", "list"], knownFieldsMentioned: ["select_records"] } : {}) };
  });
  if (target.object === "zone_rp") requireThat(equal(result.plan.destinationRepresentation,
    { dest_view: "current-view-name", dest_zone: "owned-zone-fqdn", sameViewOnly: true }), "RPZ representation mismatch");
  return { status: result.status, cleanup: result.cleanup, tlsVerification: false, requests: 98, mutationRequests: 16,
    destinationRepresentation: target.object === "zone_rp" ? { dest_view: "current-view-name", dest_zone: "owned-zone-fqdn", sameViewOnly: true } : { destination_zone: "owned-zone-reference" },
    fixedOptions: { clear_destination_first: false, replace_existing_records: false }, cases,
    reconstruction: "Selector payloads reconstructed from versioned runner, plan.selectCases and outcomes; response HTTP and semantic readbacks only. Raw request/response bodies and headers were not persisted." };
}

// Pure builder. Explicit lock records allow small offline fixtures; the CLI never accepts alternate locks.
export function buildProposal({ version, sourceBytes, source, rows, live, cleanup, evidence }, locks = { sourceSha256: SOURCE_SHA256, itemsSha256: ITEMS_SHA256, targets: TARGETS }) {
  requireThat(version === "2.14" && source.info?.version === "2.14", "version mismatch");
  verifyBytes(sourceBytes, locks.sourceSha256);
  requireThat(equal(JSON.parse(sourceBytes), source), "source bytes/document mismatch");
  requireThat(locks.targets.length === 2 && rows.length === 2 && live.length === 2, "exactly two targets required");
  const entries = locks.targets.map((target, i) => {
    requireThat(equal({ ...target, beforeNodeSha256: TARGETS[i].beforeNodeSha256 }, TARGETS[i]), "selector/category/function inventory mismatch");
    const before = resolvePointer(source, target.pointer), row = rows[i];
    requireThat(hash(before) === target.beforeNodeSha256 && hash(before.items) === locks.itemsSha256, "node/items digest mismatch");
    requireThat(before.type === "array" && before.writeOnly === true && before.items.type === "string" &&
      !Object.hasOwn(before.items, "enum") && before.enum?.length === target.enumCount, "raw shape mismatch");
    requireThat(row.category === target.category && row.rawPointer === target.pointer &&
      row.beforeNodeSha256 === target.beforeNodeSha256 && row.sourceSha256 === locks.sourceSha256 &&
      equal(row.current, { type: before.type, enum: before.enum, items: before.items }), "row identity mismatch");
    const contexts = row.operationContexts, html = row.functionHtml;
    requireThat(contexts?.length === 1 && contexts[0].object === target.object && contexts[0].kind === "function" &&
      contexts[0].method === "post" && contexts[0].route === `/${target.object}/{reference}/${target.functionName}` &&
      contexts[0].schemaPointer === target.pointer && contexts[0].traversal[0] === "requestBody" &&
      contexts[0].operationPointer === `#/paths/~1${target.object}~1{reference}~1${target.functionName}/post` &&
      equal(contexts[0].traversal, ["requestBody", "content", "application/json", "schema",
        { ref: target.pointer.slice(0, target.pointer.indexOf("/properties/")) }, "properties", "select_records"]), "operation context mismatch");
    requireThat(html?.status === "available" && html.matches.length === 1 && html.unmatchedContexts.length === 0, "ambiguous/missing HTML chain");
    const match = html.matches[0], chain = match.chain;
    requireThat(match.object === target.object && match.functionName === target.functionName && match.direction === "Input fields" &&
      equal(match.fieldPath, ["select_records"]) && equal(match.contextIndices, [0]) && match.enumStatus === "explicit" &&
      match.documentationTypingHint === "string" && match.typeConflict === true &&
      match.sourceEnumSetEquality === true && equal(match.explicitTypeEnumLists, [before.enum]) &&
      chain.length === 1 && chain[0].functionName === target.functionName && chain[0].direction === "Input fields" &&
      chain[0].field === "select_records" && chain[0].file === `objects/${target.object}.html` &&
      chain[0].type.startsWith("String."), "HTML identity/type/enum order mismatch");
    const proposedAfter = structuredClone(before);
    delete proposedAfter.enum;
    proposedAfter.items.enum = structuredClone(before.enum);
    return { ...target, selector: "select_records", direction: "request", sourceSha256: locks.sourceSha256,
      itemsSha256: locks.itemsSha256, before: structuredClone(before), proposedAfter, proposedAfterNodeSha256: hash(proposedAfter),
      operationContext: structuredClone(contexts[0]),
      documentation: { file: chain[0].file, sha256: chain[0].sha256, functionAnchor: chain[0].functionAnchor,
        type: chain[0].type, enumValues: structuredClone(before.enum), conflict: "HTML String typing conflicts with raw array and observed list acceptance; retained explicitly." },
      live: { ...evidence.live[i], ...summarizeLive(live[i], target) } };
  });
  requireThat(cleanup.status === "passed" && cleanup.runs === 13 && cleanup.identitiesChecked === 66 && cleanup.retained === 0 && cleanup.tlsVerification === false, "independent cleanup mismatch");
  return { version: "2.14", status: "awaiting-exact-approval", implementationBaseline: "1d62954e",
    action: "Proposal only: move root enum to items.enum; no overlay/application authorization.",
    runner: { ...evidence.runner, provenance: "Baseline commit postdates live execution; runner was uncommitted then and results contain no contemporaneous runner digest." },
    entries, independentCleanup: { ...evidence.cleanup, status: "passed", runs: 13, identitiesChecked: 66, retained: 0, tlsVerification: false },
    prediction: { relinted: false, diagnostics: { before: 44, predictedAfter: 5 }, invalidEnumNodes: { before: 3, predictedAfter: 1 }, unresolvedShapeNodes: { before: 58, predictedAfter: 58 } },
    limitations: [
      "Only listed scalar/singleton/two-value cases were live tested; full original 16/23-value enums are preserved, not fully live verified.",
      "No cardinality, minItems, uniqueItems, null, omitted-selector or default behavior claims.",
      "The proposal preserves the absence of minItems and therefore permits an empty array at schema level; WAPI acceptance of empty arrays is unverified.",
      "RPZ same-view only; no cross-view behavior established. TLS verification was disabled in both live runs and independent cleanup.",
      "No change to active 2.13.7 Input nodes, restartservices, contracts, overlays or apply engine.",
    ] };
}

export function readHistoricalRunner(spawn = spawnSync) {
  // Read an immutable local object, never execute it or fetch a missing promisor object.
  const env = { GIT_OPTIONAL_LOCKS: "0", GIT_NO_LAZY_FETCH: "1" };
  for (const name of ["PATH", "HOME", "SystemRoot"]) {
    if (process.env[name] !== undefined) env[name] = process.env[name];
  }
  let result;
  try {
    result = spawn("git", ["--no-pager", "--no-lazy-fetch", "show",
      "1d62954e314e8b967ae60665a5650bc9fc4583fe:new/scripts/live-validate-lab.mjs"], {
      cwd: fileURLToPath(new URL("../../", import.meta.url)), env,
      timeout: 5000, maxBuffer: 1024 * 1024, encoding: null,
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch {
    throw new Error("historical runner local Git read failed (no fetch or source fallback)");
  }
  requireThat(result && !result.error && result.status === 0 && !result.signal &&
    Buffer.isBuffer(result.stdout), "historical runner local Git read failed (no fetch or source fallback)");
  return result.stdout;
}

export async function readLocked([path, sha256], parse = true, suppliedBytes) {
  const bytes = suppliedBytes === undefined ? await fs.readFile(new URL(path, root)) : suppliedBytes;
  verifyBytes(bytes, sha256);
  return { value: parse ? JSON.parse(bytes) : null, record: { path, sha256 } };
}
export async function main(args = process.argv.slice(2)) {
  requireThat((args.length === 1 || (args.length === 2 && args[1] === "--baseline-snapshot")) &&
    ["--write", "--check"].includes(args[0]), "usage: (--write | --check) [--baseline-snapshot]");
  const { sources } = await loadSources();
  const dns = sources.find(s => s.lock.category === "dns");
  requireThat(dns.lock.sha256 === SOURCE_SHA256, "DNS source lock mismatch");
  const reportBytes = await fs.readFile(new URL(args[1] === "--baseline-snapshot" ?
    "test-results/wapi214-preview/before-copy-selector-approval/reconciliation/reconciliation.json" :
    "test-results/wapi214-preview/reconciliation/reconciliation.json", root));
  if (args[1] === "--baseline-snapshot") verifyBytes(reportBytes, "8451dd09efeca357152e8b0d1bf4b54495fcd13a68d7694cc76dcdad12cd6582");
  const report = JSON.parse(reportBytes);
  requireThat(report.counts.nodes === 3 && report.counts.diagnostics === 44 && report.contractBlockers.unresolvedShapeNodes === 58, "reconciliation baseline mismatch");
  const rows = TARGETS.map(t => {
    const matches = report.rows.filter(r => r.category === t.category && r.rawPointer === t.pointer);
    requireThat(matches.length === 1, "missing/ambiguous reconciliation row");
    return structuredClone(matches[0]);
  });
  // Re-read the actual appliance HTML, establishing fresh file hashes and exact bounded function chains.
  await attachFunctionHtml({ rows });
  const live = await Promise.all(liveLocks.map(lock => readLocked(lock)));
  const cleanup = await readLocked(cleanupLock), runner = await readLocked(runnerLock, false,
    args[1] === "--baseline-snapshot" ? readHistoricalRunner() : undefined);
  const proposal = buildProposal({ version: "2.14", sourceBytes: dns.bytes, source: dns.document, rows,
    live: live.map(l => l.value), cleanup: cleanup.value,
    evidence: { live: live.map(l => l.record), cleanup: cleanup.record, runner: runner.record } });
  const canonical = serializeBundle(proposal);
  if (args[0] === "--write") await fs.writeFile(OUTPUT, canonical);
  else requireThat(await fs.readFile(OUTPUT, "utf8") === canonical, "pending proposal differs from canonical evidence");
  console.log(`${args[0]} copy selector proposal ${hash(canonical)}`);
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
