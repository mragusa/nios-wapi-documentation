// Unit adapter tests only: all Go invocations below are injected.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import {
  generate, validateEvidence, bindSelection, authoredIntent, sourcePin,
  moduleSum, sdk, testName, limits,
} from "./go-sdk-batch2-request-capture.mjs";
import { childEnvironment } from "./go-sdk-request-capture.mjs";
import { serialize } from "./inventory-documentation-examples.mjs";

const excluded = "UNIT_EXCLUDED_DIAGNOSTIC";
const evidence = () => ({
  capture: { method: "GET", scheme: "https", path: "/wapi/v2.13.7/ad_auth_service",
    rawQuery: "_max_results=25&_return_fields=name",
    query: { _max_results: ["25"], _return_fields: ["name"] },
    headerNames: ["Content-Type"], bodyPresent: true, contentLength: 0, bodyBytes: 0, userinfoPresent: false },
  requestorInitCalls: 1, constructorRequestorCalls: 0, requestorSendCalls: 1,
  decodedFixtureElements: 1, decodedFixtureMatches: true, HTTPRequestsSent: 0,
  mode: "GetObject/in-memory-requestor/batch2",
});
async function execute({ change = () => {}, moduleChange = () => {}, read = fs.readFile,
  outputChange = s => s, fail, onRun = () => {} } = {}) {
  const calls = [], value = evidence(); change(value);
  const metadata = { Path: sdk, Version: "v2.12.0", Sum: moduleSum }; moduleChange(metadata);
  const result = await generate(undefined, {
    read, environment: { PATH: "/bin", HOME: "/unit", GOFLAGS: excluded, WAPI_PASSWORD: excluded, HTTPS_PROXY: excluded },
    runner(command, args, options) {
      calls.push({ command, args, options }); onRun(args);
      if (fail) return typeof fail === "function" ? fail() : fail;
      const stdout = args[0] === "mod" ? "all modules verified\n" : args[0] === "list"
        ? JSON.stringify(metadata)
        : outputChange(`=== RUN   ${testName}\nSDK_BATCH2_CAPTURE ${JSON.stringify(value)}\n--- PASS: ${testName} (0.00s)\nPASS\nok  requestcapture  0.001s\n`);
      return { status: 0, stdout, stderr: "", signal: null };
    },
  });
  return { result, calls };
}

test("exact case binds literal underscore object, separate source versions and closed dependency hashes", async () => {
  const { result, calls } = await execute();
  assert.equal(result.source.id, sourcePin.id);
  assert.equal(result.source.sourceVersion.status, "unknown");
  assert.deepEqual(result.source.explicitRequestVersions, []);
  assert.equal(result.source.sdkVersionConfiguration.authoredDefault, "2.13.7");
  assert.equal(result.source.sdkVersionConfiguration.effectiveWireVersion, "unknown");
  assert.equal(result.authoredIntent.objectType, "ad_auth_service");
  assert.equal(result.authoredIntent.documentationSlug, "ad-auth-service");
  assert.equal(result.capture.path, authoredIntent.path);
  assert.equal(result.methodEvidence.HTTPRequestsSent, 0);
  assert(result.harness.some(p => p.sourcePath.endsWith("get_object_batch2_test.go")));
  assert(result.harness.some(p => p.sourcePath.endsWith("get_object_test.go")));
  assert(result.harness.every(p => /^[a-f0-9]{64}$/.test(p.sha256)));
  assert.deepEqual(calls.map(c => c.args), [["mod", "verify"], ["list", "-mod=readonly", "-m", "-json", sdk],
    ["test", "-mod=readonly", "-count=1", "-run", `^${testName}$`, "-v", "."]]);
  assert(calls.every(c => c.command === "go" && c.options.timeout === 120000 &&
    c.options.maxBuffer === limits.outputBytes && c.options.shell === false));
  assert.deepEqual(calls[0].options.env, childEnvironment({ PATH: "/bin", HOME: "/unit" }));
  assert.equal(JSON.stringify(result).includes(excluded), false);
  assert.equal(JSON.stringify(result).includes("/unit"), false);
  assert.equal("body" in result, false);
});

test("page, body and serialized review/locator metadata drift fails before any Go child", async () => {
  for (const [suffix, edit] of [
    ["ad-auth-service.md", b => Buffer.concat([b, Buffer.from("\n")])],
    ["ad-auth-service.md", b => { b[sourcePin.locators.bodyStartByte] = 255; return b; }],
    ["modern-read-example-review-batch2.json", b => Buffer.concat([b, Buffer.from("\n")])],
    ...[
      r => { r.locators.bodyStartByte++; },
      r => { r.locators.bodyEndLine++; },
      r => { r.id = "0".repeat(64); },
      r => { r.bodySha256 = "0".repeat(64); },
    ].map(change => ["modern-read-example-review-batch2.json", b => {
      const j = JSON.parse(b); change(j.records.find(r => r.id === sourcePin.id)); return Buffer.from(serialize(j));
    }]),
  ]) {
    let runs = 0;
    await assert.rejects(execute({ onRun: () => runs++, read: async p => {
      const b = await fs.readFile(p); return String(p).endsWith(suffix) ? edit(Buffer.from(b)) : b;
    } }));
    assert.equal(runs, 0);
  }
  assert.equal((await bindSelection()).record.id, sourcePin.id);
});

test("closed module pins and sums reject before Go, and selected module replacement/version reject", async () => {
  for (const [suffix, text] of [["go.mod", `replace ${sdk} => ./elsewhere\n`], ["go.sum", `${sdk} v2.12.0 h1:wrong=\n`]]) {
    let calls = 0;
    await assert.rejects(execute({ onRun: () => calls++, read: async p =>
      String(p).endsWith(suffix) ? Buffer.from(text) : fs.readFile(p) }));
    assert.equal(calls, 0);
  }
  for (const change of [m => { m.Version = "v2.11.0"; }, m => { m.Sum = "h1:wrong"; }, m => { m.Replace = {}; }])
    await assert.rejects(execute({ moduleChange: change }));
});

test("exact capture fields, query, names, byte counts and decode counters reject mismatches and extra sensitive data", () => {
  for (const change of [
    e => { e.extra = excluded; }, e => { e.requestorInitCalls = 2; },
    e => { e.constructorRequestorCalls = 1; }, e => { e.requestorSendCalls = 2; },
    e => { e.decodedFixtureElements = 0; }, e => { e.decodedFixtureMatches = false; },
    e => { e.HTTPRequestsSent = 1; }, e => { e.mode = "other"; },
    e => { e.capture.path = "/wapi/v2.13.7/ad-auth-service"; },
    e => { e.capture.method = "POST"; }, e => { e.capture.scheme = "http"; },
    e => { e.capture.query.extra = ["1"]; }, e => { e.capture.query._return_fields = ["name", "name"]; },
    e => { e.capture.rawQuery += "&_max_results=25"; },
    e => { e.capture.headerNames = [excluded]; }, e => { e.capture.headers = { Authorization: excluded }; },
    e => { e.capture.body = excluded; }, e => { e.capture.bodyBytes = 1; },
    e => { e.capture.contentLength = null; }, e => { e.capture.userinfoPresent = true; },
    e => { e.requestorSendCalls = "1"; },
  ]) {
    const v = evidence(); change(v);
    assert.throws(() => validateEvidence(v), error => !error.message.includes(excluded));
  }
});

test("offline/cache/tool errors and oversized or malformed outputs fail sanitized without partial artifact", async () => {
  for (const fail of [
    { status: 1, stdout: excluded, stderr: excluded },
    { status: null, stdout: "", stderr: "", error: { message: excluded } },
    { status: 0, stdout: "x".repeat(limits.outputBytes + 1), stderr: "" },
    { status: 0, stdout: "", stderr: excluded },
    () => { throw new Error(excluded); },
  ]) await assert.rejects(execute({ fail }), error => !error.message.includes(excluded));
  for (const outputChange of [
    s => s + excluded, s => s + s, s => s.replace("SDK_BATCH2_CAPTURE ", ""),
    s => s.replace(/SDK_BATCH2_CAPTURE .*/, `SDK_BATCH2_CAPTURE ${excluded}`),
    s => s.replace(`--- PASS: ${testName}`, "--- PASS: Other"),
  ]) await assert.rejects(execute({ outputChange }), error => !error.message.includes(excluded));
});

test("every fixture and reusable dependency is frozen across child execution", async () => {
  for (const suffix of ["main.go", "get_object_test.go", "get_object_batch2_test.go", "go.mod", "go.sum",
    "go-sdk-request-capture.mjs", "review-modern-read-examples-batch2.mjs"]) {
    let ran = false;
    await assert.rejects(execute({ onRun: () => { ran = true; }, read: async p => {
      const b = await fs.readFile(p);
      return ran && String(p).endsWith(suffix) ? Buffer.concat([b, Buffer.from("\n")]) : b;
    } }), /changed during execution/);
  }
});
