import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { hash } from "./inventory-active-search.mjs";
import { bindSelection, withIsolation } from "./validate-modern-read-syntax.mjs";
import {
  assertArtifact, collectResults, environment, parseGo, priorPath, priorSha256,
  probeGofmt, rustReason, verifyPrior, verifyPriorBytes,
} from "./validate-modern-go-syntax.mjs";

const tool = { name: "gofmt", status: "available", binarySha256: "a".repeat(64),
  embeddedBuildGoVersion: "go1.27.5", executable: "/trusted/gofmt" };
const success = () => ({ status: "accepted", errorCount: 0, errors: [], errorType: null });
const spawned = (stdout = "", status = 0, stderr = "") => ({ stdout, status, stderr, signal: null });
let fixturePromise;
function fixture() {
  return fixturePromise ??= (async () => {
    const bound = await bindSelection();
    const bytes = await fs.readFile(new URL("../../" + priorPath, import.meta.url));
    const prior = verifyPriorBytes(bytes);
    return { bound, prior, bytes, selected: verifyPrior(bound, prior) };
  })();
}
test("32 exact Go/Rust IDs join historical 64 without rerun or double counting; stages remain independent", async () => {
  const { selected, prior } = await fixture();
  let calls = 0;
  const result = collectResults(selected, prior, tool, "/unused", () => { calls++; return success(); });
  assert.equal(calls, 16);
  assert.equal(result.records.length, 32);
  assert.equal(new Set(result.records.map(r => r.id)).size, 32);
  assert.deepEqual(result.stats.outcomes, { accepted: 16, rejected: 0, unavailable: 0, deferred: 16 });
  assert.deepEqual(result.combinedParserStagesNotExecution.outcomes, { accepted: 80, rejected: 0, unavailable: 0, deferred: 16 });
  assert.equal(result.combinedParserStagesNotExecution.cohortIDs, 96);
  assert.equal(result.combinedParserStagesNotExecution.prior64NotRerun, true);
  for (const r of result.records) {
    assert.equal("body" in r, false);
    assert.equal(r.priorSyntaxStatus, "deferred");
    assert.deepEqual(r.independentStages, { completeness: "unknown", mockEligibility: "unknown", runnable: "not-established",
      runtime: "unknown", wireMethod: "unknown", wireEffects: "unknown", security: "unknown", humanApproval: "unknown" });
    if (r.language === "rust") assert.equal(r.syntax.reason, rustReason);
  }
});
test("unavailable and legitimate rejection are actual Go outcomes, never Rust tool-unavailable", async () => {
  const { selected, prior } = await fixture();
  const unavailable = collectResults(selected, prior,
    { ...tool, status: "unavailable", reason: "formatter-executable-not-found-in-fixed-trusted-locations" },
    "/unused", () => assert.fail("Parser must not run"));
  assert.deepEqual(unavailable.stats.outcomes, { accepted: 0, rejected: 0, unavailable: 16, deferred: 16 });
  assert.deepEqual(unavailable.combinedParserStagesNotExecution.outcomes, { accepted: 64, rejected: 0, unavailable: 16, deferred: 16 });
  const rejected = collectResults(selected, prior, tool, "/unused",
    () => ({ status: "rejected", errorCount: 1, errors: [{ line: 1, column: 1 }], errorType: "GoParseError" }));
  assert.equal(rejected.stats.byLanguage.go.rejected, 16);
  assert.equal(rejected.stats.byLanguage.rust.deferred, 16);
  assert.equal(rejected.combinedParserStagesNotExecution.outcomes.rejected, 16);
});
test("prior immutable bytes and all per-ID source/body/locator/language/disposition bindings fail closed", async () => {
  const { bytes, bound, prior } = await fixture();
  assert.equal(hash(bytes), priorSha256);
  assert.throws(() => verifyPriorBytes(Buffer.concat([bytes, Buffer.from("\n")])), /immutable baseline artifact hash drift/);
  for (const mutate of [
    p => p.records.pop(),
    p => { p.records[1] = p.records[0]; },
    p => { p.records[0].id = "f".repeat(64); },
    p => { p.records[0].sourcePath = "outside.md"; },
    p => { p.records[0].fileSha256 = "f".repeat(64); },
    p => { p.records[0].bodySha256 = "f".repeat(64); },
    p => { p.records[0].locators.bodyStartByte++; },
    p => { p.records[0].language = "go"; },
    p => { p.records[0].syntax.status = "deferred"; },
    p => { p.records.find(r => r.language === "go").syntax.status = "accepted"; },
    p => { p.inputs.sourceFormReview.sha256 = "f".repeat(64); },
    p => { p.stats.outcomes.accepted = 80; },
  ]) {
    const changed = structuredClone(prior);
    mutate(changed);
    assert.throws(() => verifyPrior(bound, changed));
  }
  const changedSource = structuredClone(bound);
  changedSource.records[0].bodySha256 = "f".repeat(64);
  assert.throws(() => verifyPrior(changedSource, prior), /binding drift/);
});
test("selected population rejects missing/duplicate/outside IDs and wrong language counts", async () => {
  const { selected, prior } = await fixture();
  assert.throws(() => collectResults(selected.slice(1), prior, tool, "/unused"), /population drift/);
  const duplicate = [...selected];
  duplicate[1] = duplicate[0];
  assert.throws(() => collectResults(duplicate, prior, tool, "/unused"), /population drift/);
  const outside = structuredClone(selected);
  outside[0].id = "f".repeat(64);
  assert.throws(() => collectResults(outside, prior, tool, "/unused"), /missing prior deferred/);
  const language = structuredClone(selected);
  language[0].panelLanguage = "python";
  assert.throws(() => collectResults(language, prior, tool, "/unused"), /population drift/);
});
test("gofmt uses no args, stdin only, bounded isolated environment and discards formatted body", () => {
  const body = "package main\nfunc main() {}\n";
  let captured;
  const outcome = parseGo(tool, body, "/isolated", (exe, args, options) => {
    captured = { exe, args, options };
    return spawned("FORMATTED_BODY_NOT_FOR_ARTIFACT");
  });
  assert.deepEqual(outcome, success());
  assert.deepEqual(captured.args, []);
  assert.equal(captured.exe, "/trusted/gofmt");
  assert.equal(captured.options.input, body);
  assert.equal(captured.options.shell, false);
  assert.equal(captured.options.timeout, 15000);
  assert.equal(captured.options.maxBuffer, 32768);
  const env = environment("/isolated");
  for (const [name, value] of Object.entries({ GOENV: "off", GOWORK: "off", GOTOOLCHAIN: "local", GOPROXY: "off", GOSUMDB: "off" }))
    assert.equal(env[name], value);
  for (const key of ["BASH_ENV", "ENV", "HTTP_PROXY", "HTTPS_PROXY", "WAPI_PASSWORD"]) assert.equal(key in env, false);
  assert.throws(() => parseGo({ ...tool, executable: "gofmt" }, "", "/isolated"), /bounds/);
  assert.throws(() => parseGo(tool, "x".repeat(131073), "/isolated"), /bounds/);
});
test("syntax exit2 yields numeric locations only; operational errors/timeouts/signals never leak streams", () => {
  const secret = "SENTINEL_DIAGNOSTIC_NOT_FOR_PERSISTENCE";
  assert.deepEqual(parseGo(tool, "", "/isolated", () => spawned("", 2, `<standard input>:2:6: ${secret}\n`)),
    { status: "rejected", errorCount: 1, errors: [{ line: 2, column: 6 }], errorType: "GoParseError" });
  for (const result of [
    { error: { code: "ETIMEDOUT", message: secret } },
    { error: { code: "EACCES", message: secret } },
    { error: { code: "ENOENT", message: secret } },
    { ...spawned(), signal: "SIGTERM" },
    spawned("", 1, secret),
    spawned("", 2, secret),
    spawned("", 2, ""),
    spawned("unexpected stdout", 2, `<standard input>:1:1: ${secret}`),
    spawned("", 0, secret),
    spawned("x".repeat(32769)),
  ]) assert.throws(() => parseGo(tool, "", "/isolated", () => result),
    error => error.message.startsWith("Go parser operational failure") && !error.message.includes(secret));
  assert.throws(() => parseGo(tool, "", "/isolated", () => { throw new Error(secret); }),
    error => !error.message.includes(secret));
});
test("embedded gofmt build version and binary hash are probed without executing binary or using go build/run", async () => {
  const bytes = Buffer.from("binary fixture");
  const metadata = await probeGofmt("/isolated", {
    formatterPaths: ["/trusted/gofmt"], metadataPaths: ["/trusted/go"], readBinary: async () => bytes,
    spawn: (exe, args, options) => {
      assert.equal(exe, "/trusted/go");
      assert.deepEqual(args, ["version", "/trusted/gofmt"]);
      assert.equal(options.input, "");
      assert.equal(options.env.GOTOOLCHAIN, "local");
      return spawned("/trusted/gofmt: go1.27.5\n");
    },
  });
  assert.equal(metadata.binarySha256, hash(bytes));
  assert.equal(metadata.embeddedBuildGoVersion, "go1.27.5");
  const missing = await probeGofmt("/isolated", {
    formatterPaths: ["/missing/gofmt"], readBinary: async () => { throw Object.assign(new Error(), { code: "ENOENT" }); },
  });
  assert.equal(missing.status, "unavailable");
  const missingMetadata = await probeGofmt("/isolated", {
    formatterPaths: ["/trusted/gofmt"], metadataPaths: ["/missing/go"], readBinary: async () => bytes,
    spawn: () => ({ error: { code: "ENOENT" } }),
  });
  assert.equal(missingMetadata.status, "unavailable");
  assert.equal(missingMetadata.reason, "embedded-version-metadata-probe-executable-not-found");
  for (const result of [spawned("malformed metadata"), { error: { code: "ETIMEDOUT" } }])
    await assert.rejects(probeGofmt("/isolated", { formatterPaths: ["/trusted/gofmt"], metadataPaths: ["/trusted/go"],
      readBinary: async () => bytes, spawn: () => result }), /operational failure/);
});
test("embedded version/binary hash/availability drift fails check explicitly without refresh", () => {
  const { executable, ...metadata } = tool;
  const artifact = { tool: metadata, records: [] };
  assert.doesNotThrow(() => assertArtifact(artifact, structuredClone(artifact)));
  for (const mutate of [
    t => { t.embeddedBuildGoVersion = "go1.27.6"; },
    t => { t.binarySha256 = "b".repeat(64); },
    t => { t.status = "unavailable"; },
  ]) {
    const changed = structuredClone(artifact);
    mutate(changed.tool);
    assert.throws(() => assertArtifact(artifact, changed), /embedded-version\/binary-hash\/availability drift/);
  }
  assert.throws(() => assertArtifact(artifact, { ...artifact, records: [1] }), /artifact drift/);
});
test("real trusted metadata plus four synthetic controls: syntax, rejection, unresolved import, init/main never execute", async t => {
  await withIsolation(async cwd => {
    const actual = await probeGofmt(cwd);
    if (actual.status === "unavailable") { t.skip("Formatter or embedded-version metadata probe unavailable"); return; }
    const sentinel = `${cwd}/must-not-exist`;
    assert.equal(parseGo(actual, "package main\nfunc main() {}\n", cwd).status, "accepted");
    assert.equal(parseGo(actual, "package main\nfunc {\n", cwd).status, "rejected");
    assert.equal(parseGo(actual, 'package main\nimport _ "does.not.exist/pass46"\nfunc main() {}\n', cwd).status, "accepted");
    const body = `package main\nimport "os"\nfunc init() { _ = os.WriteFile(${JSON.stringify(sentinel)}, []byte("not executed"), 0600) }\nfunc main() { panic("not executed") }\n`;
    assert.equal(parseGo(actual, body, cwd).status, "accepted");
    await assert.rejects(fs.stat(sentinel), { code: "ENOENT" });
  });
});
