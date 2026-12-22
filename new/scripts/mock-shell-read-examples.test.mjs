import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { EventEmitter } from "node:events";
import {
  assertArtifact, assertFreshCase, collectResults, createCase, generate, loadInputs, prepareInputs,
  probeTools, replacementEnvironment, runOwnedProcess, runPreparedCase, scenarios, validateShimConfig, withMockWorkspace,
} from "./mock-shell-read-examples.mjs";

let inputsPromise;
const inputs = () => inputsPromise ??= loadInputs();
const prepared = async () => prepareInputs(await inputs());

test("full 96/32 preflight gates every probe/case; altered IDs, bodies, hashes, locators, language, URL/catalog spawn zero", async () => {
  const base = await inputs();
  for (const mutate of [
    v => { v.bound.records.pop(); },
    v => { v.bound.records[1] = v.bound.records[0]; },
    v => { v.bound.records[0].id = "f".repeat(64); },
    v => { v.bound.records[0].body += "unreviewed command\n"; },
    v => { v.bound.records[0].bodySha256 = "f".repeat(64); },
    v => { v.bound.records[0].fileSha256 = "f".repeat(64); },
    v => { v.bound.records[0].locators.bodyStartByte++; },
    v => { v.bound.records[0].panelLanguage = "python"; },
    v => { v.bound.records[4].body += "changed nonselected Go source\n"; },
    v => { v.generated.records[0].contract.url.literalUrl += "&extra=1"; },
    v => { v.generated.records.pop(); },
    v => { v.scriptBytes = Buffer.from("changed script"); },
    v => { v.contractBytes = Buffer.concat([v.contractBytes, Buffer.from("\n")]); },
    v => { v.reviewBytes = Buffer.concat([v.reviewBytes, Buffer.from("\n")]); },
  ]) {
    const altered = structuredClone(base); // Restore Buffer identity without modifying source files.
    for (const key of ["scriptBytes", "contractBytes", "reviewBytes"]) altered[key] = Buffer.from(altered[key]);
    mutate(altered);
    let probes = 0, executions = 0;
    await assert.rejects(generate(undefined, { loader: async () => altered,
      probe: async () => { probes++; throw new Error("must not probe"); },
      executeCase: async () => { executions++; throw new Error("must not execute"); } }));
    assert.equal(probes, 0);
    assert.equal(executions, 0);
  }
});
test("injected 192-case collection preserves six scenarios, 32 identities and mock-only independent stages", async () => {
  const cohort = await prepared();
  let calls = 0;
  const result = await collectResults(cohort, { bash: { status: "available" } }, "/unused",
    async (_, record, scenario) => {
      calls++;
      return { scenario, status: "passed", shimCalls: scenario.startsWith("missing") ? 0 : 1 };
    });
  assert.equal(calls, 192);
  assert.equal(result.stats.selected, 32);
  assert.equal(result.stats.passed, 32);
  assert.equal(result.stats.scenarioExecutions, 192);
  assert.equal(result.stats.fixtureShimCalls, 96);
  assert.deepEqual(result.stats.byScenario, Object.fromEntries(scenarios.map(s => [s, 32])));
  for (const record of result.records) {
    assert.equal("body" in record, false);
    assert.equal(record.eligibleForThisTrustedCliShimFixture, true);
    assert.equal(record.liveEligibility, "unknown");
    assert.equal(record.independentStages.runnable, "not-established");
    assert.ok(Object.values(record.independentStages).filter(v => v !== "not-established").every(v => v === "unknown"));
  }
  const unavailable = await collectResults(cohort, { bash: { status: "unavailable", reason: "trusted-tool-absent" } },
    "/unused", () => assert.fail("Must not execute"));
  assert.equal(unavailable.stats.unavailable, 32);
  assert.equal(unavailable.stats.scenarioExecutions, 0);
  assert.equal(unavailable.records.every(r => r.cases.length === 6), true);
  await assert.rejects(collectResults({}, { bash: { status: "available" } }, "/unused"), /preflight/);
});
test("replacement environment has only private PATH and no ambient startup/loader/proxy/credential values", () => {
  const env = replacementEnvironment("/owned-case");
  assert.equal(env.PATH, "/owned-case/bin");
  assert.equal(env.HOME, "/owned-case");
  assert.deepEqual(Object.keys(env).sort(), ["HOME", "LANG", "LC_ALL", "PATH", "TEMP", "TMP", "TMPDIR"]);
  for (const key of ["BASH_ENV", "ENV", "SHELLOPTS", "BASHOPTS", "NODE_OPTIONS", "NODE_PATH",
    "LD_PRELOAD", "DYLD_INSERT_LIBRARIES", "HTTP_PROXY", "HTTPS_PROXY", "WAPI_PASSWORD"])
    assert.equal(key in env, false);
});
test("closed shim config, exclusive fresh records, exact interpreter and one-entry private PATH reject fallback", async () => {
  await prepared(); // All source preflight completed before any trusted-control preparation.
  for (const config of [null, [], {}, { scenario: "network" }, { scenario: "success", path: "/other" }])
    assert.throws(() => validateShimConfig(config), /Invalid closed/);
  assert.equal(validateShimConfig({ scenario: "success" }), "success");
  await withMockWorkspace(async dir => {
    await assert.rejects(createCase(dir, "success", "/definitely/missing/node"), /no fallback/);
    const trial = await createCase(dir, "success");
    await assertFreshCase(trial);
    const shim = await fs.readFile(path.join(trial.dir, "bin/curl"), "utf8");
    assert.equal(shim.startsWith(`#!${process.execPath}\n`), true);
    assert.deepEqual([...shim.matchAll(/require\("node:([^"]+)"\)/g)].map(m => m[1]), ["fs", "path", "process"]);
    assert.equal(shim.includes('flag: "wx"'), true);
    await fs.writeFile(path.join(trial.dir, "record.json"), '{"argv":[]}', { mode: 0o600 });
    await assert.rejects(assertFreshCase(trial), /Stale shim record/);
    const missing = await createCase(dir, "success");
    await fs.unlink(path.join(missing.dir, "bin/curl"));
    await assert.rejects(assertFreshCase(missing), /PATH contains unexpected/);
    const configDrift = await createCase(dir, "success");
    await fs.writeFile(path.join(configDrift.dir, "config.json"), '{"scenario":"network"}');
    await assert.rejects(assertFreshCase(configDrift), /Invalid closed/);
  });
});
function fakeChild(pid = 43210) {
  const child = new EventEmitter();
  child.pid = pid;
  child.stdout = new EventEmitter(); child.stderr = new EventEmitter(); child.stdin = new EventEmitter();
  child.stdin.end = () => {};
  return child;
}
test("owned detached group cleanup awaits close/stdio and kills only its negative PID on timeout/output/signal/error", async () => {
  await prepared(); // Even trusted lifecycle controls are gated by the full cohort preflight.
  for (const kind of ["success", "timeout", "output", "signal", "error"]) {
    const child = fakeChild();
    const kills = [];
    let captured;
    const run = runOwnedProcess("/trusted/bash", ["--noprofile", "--norc"],
      { input: "trusted control input", cwd: "/unused", env: replacementEnvironment("/unused") }, {
        timeoutMs: 5, closeTimeoutMs: 1000,
        spawnImpl: (exe, args, options) => {
          captured = options;
          if (kind !== "timeout") queueMicrotask(() => {
            if (kind === "output") child.stdout.emit("data", Buffer.alloc(32769));
            else if (kind === "signal") child.emit("close", null, "SIGTERM");
            else if (kind === "error") child.emit("error", new Error("private diagnostic"));
            else child.emit("close", 0, null);
          });
          return child;
        },
        killImpl: (pid, signal) => { kills.push({ pid, signal }); queueMicrotask(() => child.emit("close", 0, null)); },
      });
    if (kind === "success") assert.equal((await run).stdioClosed, true);
    else await assert.rejects(run, error => /Mock operational failure/.test(error.message) && !error.message.includes("private diagnostic"));
    assert.equal(captured.detached, true);
    assert.equal(captured.shell, false);
    assert.deepEqual(captured.stdio, ["pipe", "pipe", "pipe"]);
    assert.ok(kills.length >= 1);
    assert.ok(kills.every(k => k.pid === -43210 && k.pid !== -1 && k.signal === "SIGKILL"));
  }
  let spawned = false;
  assert.throws(() => runOwnedProcess("/trusted/bash", [], { input: "x".repeat(131073) }, {
    spawnImpl: () => { spawned = true; },
  }), /bounds/);
  assert.equal(spawned, false);
});
test("source/tool/version/outcome drift is explicit and never refreshed", () => {
  const artifact = { tools: { bash: { version: "5.3.20", status: "available" }, node: { version: "v26.15.1" } }, records: [] };
  assert.doesNotThrow(() => assertArtifact(artifact, structuredClone(artifact)));
  const drift = structuredClone(artifact); drift.tools.bash.version = "5.3.21";
  assert.throws(() => assertArtifact(artifact, drift), /tool\/version\/availability drift/);
  assert.throws(() => assertArtifact(artifact, { ...artifact, records: [1] }), /source\/outcome artifact drift/);
});
test("real preflight-gated pair executes only 12 fixed CLI-shim cases, preserves argv data/newlines and never creates sentinel", async t => {
  const cohort = await prepared(); // No subprocess above this line.
  await withMockWorkspace(async dir => {
    const tools = await probeTools(cohort, dir);
    if (tools.bash.status === "unavailable") { t.skip("POSIX group isolation/trusted Bash unavailable"); return; }
    const results = [];
    for (const record of cohort.records.slice(0, 2))
      for (const scenario of scenarios) results.push(await runPreparedCase(cohort, record, scenario, tools.bash, dir));
    assert.equal(results.length, 12);
    assert.equal(results.every(r => r.status === "passed" && r.interpolationSentinelAbsent &&
      r.ownedGroupCleanup && r.stdioClosed), true);
    assert.equal(results.reduce((n, r) => n + r.shimCalls, 0), 6);
    assert.notEqual(results[0].stdoutFixtureSha256, results[6].stdoutFixtureSha256);
    assert.notEqual(results[4].stdoutFixtureSha256, results[10].stdoutFixtureSha256);
    assert.equal(results[5].exitCode, 7);
    assert.equal(results[10].exitCode, 22);
  });
});
