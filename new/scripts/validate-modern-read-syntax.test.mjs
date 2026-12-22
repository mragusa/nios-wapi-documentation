import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { serialize } from "./inventory-documentation-examples.mjs";
import { generate as generateReview } from "./review-modern-read-examples.mjs";
import {
  assertArtifact, assertReviewBinding, bindSelection, cleanEnvironment, collectResults,
  limits, parserArgs, probeTool, runParser, withIsolation,
} from "./validate-modern-read-syntax.mjs";

const metadata = status => ({ status, errorCount: status === "accepted" ? 0 : 1,
  errors: status === "accepted" ? [] : [{ line: 1, column: 1 }],
  errorType: status === "accepted" ? null : "SyntaxError" });
const tools = Object.fromEntries(["bash", "python", "powershell"].map(name =>
  [name, { name, status: "available", version: "1.2.3", executable: "/trusted/parser" }]));
const spawned = (stdout = "", status = 0, stderr = "") => ({ stdout, status, stderr, signal: null });
let boundPromise;
const binding = () => boundPromise ??= bindSelection();

test("exact 96 source-bound IDs retain independent stages, 64 supported and 32 explicitly deferred", async () => {
  const bound = await binding();
  let calls = 0;
  const result = collectResults(bound.records, tools, "/unused", () => { calls++; return metadata("accepted"); });
  assert.equal(calls, 64);
  assert.deepEqual(result.stats.outcomes, { accepted: 64, rejected: 0, unavailable: 0, deferred: 32 });
  assert.equal(new Set(result.records.map(r => r.id)).size, 96);
  for (const r of result.records) {
    assert.equal("body" in r, false);
    assert.deepEqual(r.independentStages, { completeness: "unknown", mockEligibility: "unknown", runnable: "not-established",
      runtime: "unknown", wireMethod: "unknown", wireEffects: "unknown", security: "unknown", humanApproval: "unknown" });
    if (["go", "rust"].includes(r.language)) {
      assert.equal(r.syntax.reason, "isolated-validator-not-established");
      assert.equal(r.syntax.tool, null);
    }
    if (r.language === "curl") assert.equal(r.syntax.reason, "shell-grammar-only-not-curl-cli-validation");
  }
  for (const language of ["curl", "bash", "python", "powershell"])
    assert.equal(result.stats.byLanguage[language].accepted, 16);
  for (const language of ["go", "rust"]) assert.equal(result.stats.byLanguage[language].deferred, 16);
});
test("missing tools produce unavailable per ID, never manufactured passes or Go/Rust unavailability", async () => {
  const unavailable = Object.fromEntries(Object.keys(tools).map(name => [name,
    { name, status: "unavailable", version: null, reason: "executable-not-found-in-fixed-trusted-locations" }]));
  const result = collectResults((await binding()).records, unavailable, "/unused", () => assert.fail("Parser must not run"));
  assert.deepEqual(result.stats.outcomes, { accepted: 0, rejected: 0, unavailable: 64, deferred: 32 });
  assert.throws(() => collectResults(([]), unavailable, "/unused"), /population drift/);
  const duplicate = [...(await binding()).records];
  duplicate[1] = duplicate[0];
  assert.throws(() => collectResults(duplicate, unavailable, "/unused"), /population drift/);
  const bound = (await binding()).records;
  assert.throws(() => collectResults(bound, {}, "/unused"), /Missing supported parser/);
});
test("ledger/source/body/locator binding changes and missing/duplicate IDs fail closed without parsing", async () => {
  const review = await generateReview();
  const bytes = Buffer.from(serialize(review));
  assert.doesNotThrow(() => assertReviewBinding(review, bytes));
  for (const mutate of [
    r => r.records.pop(),
    r => { r.records[1] = r.records[0]; },
    r => { r.records[0].id = "f".repeat(64); },
    r => { r.records[0].sourcePath = "outside.md"; },
    r => { r.records[0].bodySha256 = "f".repeat(64); },
    r => { r.records[0].fileSha256 = "f".repeat(64); },
    r => { r.records[0].locators.bodyStartByte++; },
    r => { r.stats.sourceFiles = 15; },
  ]) {
    const changed = structuredClone(review);
    mutate(changed);
    assert.throws(() => assertReviewBinding(changed, bytes), /ledger drift/);
  }
});
test("fixed parser argv, absolute executable, stdin bounds and replacement environment", () => {
  assert.deepEqual(parserArgs("bash"), ["--noprofile", "--norc", "-n"]);
  assert.deepEqual(parserArgs("python").slice(0, 3), ["-I", "-S", "-c"]);
  assert.deepEqual(parserArgs("powershell").slice(0, 4), ["-NoLogo", "-NoProfile", "-NonInteractive", "-Command"]);
  const env = cleanEnvironment("/isolated");
  for (const key of ["BASH_ENV", "ENV", "SHELLOPTS", "BASHOPTS", "HTTP_PROXY", "HTTPS_PROXY", "WAPI_PASSWORD"])
    assert.equal(key in env, false);
  assert.equal(env.HOME, "/isolated");
  assert.equal(env.POWERSHELL_TELEMETRY_OPTOUT, "1");
  let seen;
  runParser(tools.python, "value = 1\n", "/isolated", (executable, args, options) => {
    seen = { executable, args, options };
    return spawned(JSON.stringify(metadata("accepted")));
  });
  assert.equal(seen.options.input, "value = 1\n");
  assert.equal(seen.options.shell, false);
  assert.equal(seen.options.timeout, 15000);
  assert.equal(seen.options.maxBuffer, limits.outputBytes);
  assert.equal(seen.args.includes(seen.options.input), false);
  assert.throws(() => runParser({ ...tools.python, executable: "python3" }, "", "/isolated"), /bounds/);
  assert.throws(() => runParser(tools.python, "x".repeat(limits.inputBytes + 1), "/isolated"), /bounds/);
});
test("operational failures, malformed/unbounded JSON, unexpected statuses and signals never leak diagnostics", () => {
  const privateText = "SENTINEL_DO_NOT_DISCLOSE_PARSER_INPUT";
  for (const result of [
    { error: { code: "ETIMEDOUT", message: privateText }, stdout: privateText, stderr: privateText },
    { error: { code: "EACCES", message: privateText }, stdout: "", stderr: privateText },
    { ...spawned(), signal: "SIGTERM" },
    spawned(privateText),
    spawned(JSON.stringify({ ...metadata("accepted"), raw: privateText })),
    spawned(JSON.stringify({ ...metadata("rejected"), errors: [{ line: 1, column: 1, text: privateText }] })),
    spawned(JSON.stringify(metadata("accepted")), 3, privateText),
    spawned(JSON.stringify(metadata("accepted")), 0, privateText),
    spawned("x".repeat(limits.outputBytes + 1)),
  ]) {
    assert.throws(() => runParser(tools.python, "value=1", "/isolated", () => result),
      error => !error.message.includes(privateText) && error.message.startsWith("Parser operational failure"));
  }
  assert.throws(() => runParser(tools.python, "", "/isolated", () => { throw new Error(privateText); }),
    error => !error.message.includes(privateText));
  assert.throws(() => runParser(tools.bash, "", "/isolated", () => spawned("", 3, privateText)), /operational failure/);
  assert.throws(() => runParser(tools.bash, "", "/isolated", () => spawned("", 2, "")), /operational failure/);
  assert.equal(runParser(tools.bash, "", "/isolated", () => spawned("", 2, privateText)).status, "rejected");
  assert.throws(() => runParser(tools.python, "", "/isolated", () => ({ error: { code: "ENOENT" } })), /disappeared/);
});
test("probes account ENOENT only as unavailable and version/availability drift is explicit", () => {
  const absent = probeTool("python", "/isolated", () => ({ error: { code: "ENOENT" } }), ["/missing/python"]);
  assert.equal(absent.status, "unavailable");
  assert.throws(() => probeTool("python", "/isolated", () => ({ error: { code: "ETIMEDOUT" } }), ["/trusted/python"]), /operational failure/);
  assert.throws(() => probeTool("python", "/isolated", () => spawned("malformed version"), ["/trusted/python"]), /version shape/);
  const available = probeTool("python", "/isolated", () => spawned("Python 3.15.3\n"), ["/trusted/python"]);
  assert.equal(available.version, "3.15.3");
  const artifact = { tools: { python: { name: "python", status: "available", version: "3.15.3" } }, records: [] };
  assert.doesNotThrow(() => assertArtifact(artifact, structuredClone(artifact)));
  const drift = structuredClone(artifact);
  drift.tools.python.version = "3.15.4";
  assert.throws(() => assertArtifact(artifact, drift), /tool\/version\/availability drift/);
  drift.tools.python = absent;
  assert.throws(() => assertArtifact(artifact, drift), /tool\/version\/availability drift/);
  assert.throws(() => assertArtifact(artifact, { ...artifact, records: [1] }), /artifact drift/);
});
for (const name of ["bash", "python", "powershell"]) {
  test(`real ${name} valid/invalid syntax and non-execution sentinel (skip only if absent)`, async t => {
    await withIsolation(async cwd => {
      const tool = probeTool(name, cwd);
      if (tool.status === "unavailable") { t.skip("Parser executable absent from fixed trusted locations"); return; }
      const sentinel = `${cwd}/must-not-exist`;
      const source = name === "bash"
        ? `touch ${JSON.stringify(sentinel)}\nvalue=$(touch ${JSON.stringify(sentinel)})\n`
        : name === "python" ? `import nonexistent_pass45_module\nopen(${JSON.stringify(sentinel)}, "w").write("not executed")\n`
          : `[System.IO.File]::WriteAllText('${sentinel.replaceAll("'", "''")}', 'not executed')\n`;
      assert.equal(runParser(tool, source, cwd).status, "accepted");
      assert.equal(runParser(tool, { bash: "if then\n", python: "if:\n", powershell: "function {\n" }[name], cwd).status, "rejected");
      await assert.rejects(fs.stat(sentinel), { code: "ENOENT" });
    });
  });
}
