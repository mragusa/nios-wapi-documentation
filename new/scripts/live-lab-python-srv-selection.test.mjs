import test from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { main, runLab, context, HOST } from "./live-validate-lab.mjs";

const env = { WAPI_HOST: HOST, WAPI_LAB_MUTATION: "1" };
const syntheticCredentialFixture = `noncredential-fixture-${process.pid}`;
const credentials = { ...env, WAPI_USERNAME: "offline-fixture", WAPI_PASSWORD: syntheticCredentialFixture };
const kinds = ["python", "go", "rust", "curl", "bash"];
const temporary = "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode";
const manifest = canaryCase => ({ ...context("fixture123"), view: "default", profile: "canary", canaryCase });
async function rootFor(t) {
  const root = await fs.mkdtemp(path.join(temporary, "python-srv-selection-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  return root;
}

test("runLab admits Python, Go and Rust SRV only and preserves every CAA selector", async () => {
  for (const transportKind of kinds) {
    assert.equal((await runLab({ env, profile: "canary", canaryCase: "caa", transportKind })).transport, transportKind);
    if (["python", "go", "rust"].includes(transportKind)) {
      const result = await runLab({ env, profile: "canary", canaryCase: "srv", transportKind });
      assert.equal(result.canaryCase, "srv");
      assert.deepEqual(result.plan.map(p => p.object), ["zone_auth", "record:a", "record:srv"]);
    } else await assert.rejects(runLab({ env, profile: "canary", canaryCase: "srv", transportKind }),
      { code: "INVALID_TRANSPORT" });
    for (const options of [{}, { profile: "standard" }, { profile: "canary" },
      { scenario: "authoritative-copy" }, { scenario: "rpz-copy" }])
      await assert.rejects(runLab({ env, transportKind, ...options }), { code: "INVALID_TRANSPORT" });
  }
  for (const transportKind of ["powershell", "native", "standard", "historicalGo"])
    await assert.rejects(runLab({ env, profile: "canary", canaryCase: "srv", transportKind }),
      { code: "INVALID_TRANSPORT" });
});

test("runLab recovery takes case authority from manifest and rejects explicit mismatch", async () => {
  for (const transportKind of ["python", "go", "rust"]) for (const canaryCase of ["srv", "caa"]) {
    // Credentials gate proves selection succeeded without starting any helper.
    await assert.rejects(runLab({ env, mode: "recover", transportKind, manifest: manifest(canaryCase) }),
      { code: "CREDENTIALS_REQUIRED" });
    await assert.rejects(runLab({ env, mode: "recover", transportKind, manifest: manifest(canaryCase),
      canaryCase: canaryCase === "srv" ? "caa" : "srv" }), { code: "CANARY_CASE_MISMATCH" });
  }
  for (const transportKind of kinds.slice(3))
    await assert.rejects(runLab({ env, mode: "recover", transportKind, manifest: manifest("srv") }),
      { code: "INVALID_TRANSPORT" });
  for (const values of [{ profile: "standard", canaryCase: undefined }, { canaryCase: undefined },
    { profile: "standard", canaryCase: undefined, scenario: "authoritative-copy" },
    { profile: "standard", canaryCase: undefined, scenario: "rpz-copy" }])
    await assert.rejects(runLab({ env, mode: "recover", transportKind: "python",
      manifest: { ...manifest("srv"), ...values } }), { code: "INVALID_TRANSPORT" });
});

test("CLI run/recover selectors remain exact and recovery authority is checked under lock", async t => {
  const root = await rootFor(t);
  const originalLog = console.log;
  console.log = () => {};
  t.after(() => { console.log = originalLog; });
  for (const transportKind of kinds) for (const canaryCase of ["caa", "srv"]) {
    const allowed = canaryCase === "caa" || ["python", "go", "rust"].includes(transportKind);
    const runner = async options => {
      assert.equal(allowed, true);
      assert.equal(options.transportKind, transportKind);
      await fs.lstat(path.join(root, ".writer.lock"));
      if (options.mode === "recover") {
        assert.equal(Object.hasOwn(options, "canaryCase"), false);
        assert.equal(options.manifest.canaryCase, canaryCase);
      } else assert.equal(options.canaryCase, canaryCase);
      return { status: "passed" };
    };
    const dependencies = { outputRoot: root, runner, readManifest: async () => JSON.stringify(manifest(canaryCase)) };
    for (const args of [
      ["--run", "--profile=canary", `--canary-case=${canaryCase}`, `--transport=${transportKind}`],
      ["--recover", "fixture123", `--transport=${transportKind}`]
    ]) {
      if (allowed) await main(args, credentials, dependencies);
      else await assert.rejects(main(args, credentials, dependencies), { code: "INVALID_TRANSPORT" });
    }
  }
  const never = () => assert.fail("incompatible selector reached runner");
  for (const args of [
    ["--run"], ["--run", "--profile=standard"], ["--run", "--profile=canary"],
    ["--copy-run"], ["--rpz-copy-run"]
  ]) await assert.rejects(main([...args, "--transport=python"], credentials,
    { outputRoot: root, runner: never }), { code: "INVALID_TRANSPORT" });
  for (const canaryCase of ["srv", "caa"])
    await assert.rejects(main(["--recover", "fixture123", "--transport=python",
      `--canary-case=${canaryCase === "srv" ? "caa" : "srv"}`], credentials,
    { outputRoot: root, runner: never, readManifest: async () => JSON.stringify(manifest(canaryCase)) }),
    { code: "CANARY_CASE_MISMATCH" });
  for (const values of [{ profile: "standard", canaryCase: undefined }, { canaryCase: undefined },
    { profile: "standard", canaryCase: undefined, scenario: "authoritative-copy" },
    { profile: "standard", canaryCase: undefined, scenario: "rpz-copy" }])
    await assert.rejects(main(["--recover", "fixture123", "--transport=python"], credentials,
      { outputRoot: root, runner: never,
        readManifest: async () => JSON.stringify({ ...manifest("srv"), ...values }) }),
    { code: "INVALID_TRANSPORT" });
});

test("actual Python factory receives SRV from effective manifest context only", async t => {
  const root = await rootFor(t);
  const stubURL = pathToFileURL(path.join(root, "python-stub.mjs"));
  await fs.writeFile(stubURL, "export function createPythonTransport(options) { globalThis.__pythonSrvSelection(options); throw new Error('OFFLINE_FACTORY_STOP'); }\n");
  const sourceURL = new URL("./live-validate-lab.mjs", import.meta.url);
  let source = await fs.readFile(sourceURL, "utf8");
  for (const name of ["lab-artifact-store.mjs", "lab-writer-lock.mjs"])
    source = source.replaceAll(`"./${name}"`, JSON.stringify(new URL(name, sourceURL).href));
  source = source.replace('"./live-lab-python-transport.mjs"', JSON.stringify(stubURL.href));
  const copyURL = pathToFileURL(path.join(root, "runner.mjs"));
  await fs.writeFile(copyURL, source);
  const copied = await import(copyURL.href);
  t.after(() => { delete globalThis.__pythonSrvSelection; });
  for (const mode of ["run", "recover"]) for (const canaryCase of ["srv", "caa"]) {
    let calls = 0;
    globalThis.__pythonSrvSelection = options => {
      calls++;
      assert.equal(options.runId, "fixture123");
      assert.equal(Object.hasOwn(options, "canaryCase"), canaryCase === "srv");
      if (canaryCase === "srv") assert.equal(options.canaryCase, "srv");
    };
    await assert.rejects(copied.runLab({ env: credentials, mode, transportKind: "python", runId: "fixture123",
      ...(mode === "recover" ? { manifest: manifest(canaryCase) } : { profile: "canary", canaryCase }) }),
    /OFFLINE_FACTORY_STOP/);
    assert.equal(calls, 1);
  }
});
