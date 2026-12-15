import test from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { main, runLab, context, HOST } from "./live-validate-lab.mjs";

const env = { WAPI_HOST: HOST, WAPI_LAB_MUTATION: "1" };
const syntheticCredentialFixture = `noncredential-fixture-${process.pid}`;
const credentials = { ...env, WAPI_USERNAME: "offline-fixture", WAPI_PASSWORD: syntheticCredentialFixture };
const manifest = canaryCase => ({ ...context("fixture123"), view: "recovered-view", profile: "canary", canaryCase });
async function rootFor(t) {
  const root = await fs.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "curl-srv-selection-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  return root;
}

test("Curl/Bash SRV and CAA CLI run/recover selection stays exact and locked", async t => {
  const root = await rootFor(t);
  const originalLog = console.log;
  console.log = () => {};
  t.after(() => { console.log = originalLog; });
  for (const transportKind of ["curl", "bash"]) for (const canaryCase of ["srv", "caa"]) {
    const plan = await runLab({ env, profile: "canary", canaryCase, transportKind });
    assert.equal(plan.transport, transportKind);
    assert.equal(plan.canaryCase, canaryCase);
    for (const mode of ["run", "recover"]) {
      let calls = 0;
      await main(mode === "run" ?
        ["--run", "--profile=canary", `--canary-case=${canaryCase}`, `--transport=${transportKind}`] :
        ["--recover", "fixture123", `--transport=${transportKind}`], credentials, {
        outputRoot: root, readManifest: async () => JSON.stringify(manifest(canaryCase)),
        runner: async options => {
          calls++;
          await fs.lstat(path.join(root, ".writer.lock"));
          assert.equal(options.mode, mode);
          assert.equal(options.transportKind, transportKind);
          if (mode === "recover") {
            assert.equal(Object.hasOwn(options, "canaryCase"), false);
            assert.deepEqual(options.manifest, manifest(canaryCase));
          } else {
            assert.equal(options.profile, "canary");
            assert.equal(options.canaryCase, canaryCase);
          }
          return { status: "passed" };
        }
      });
      assert.equal(calls, 1);
      await assert.rejects(fs.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
    }
    const never = () => assert.fail("mismatch reached runner");
    await assert.rejects(main(["--recover", "fixture123", `--transport=${transportKind}`,
      `--canary-case=${canaryCase === "srv" ? "caa" : "srv"}`], credentials,
    { outputRoot: root, runner: never, readManifest: async () => JSON.stringify(manifest(canaryCase)) }),
    { code: "CANARY_CASE_MISMATCH" });
    await assert.rejects(main(["--recover", "fixture123", "--profile=standard", `--transport=${transportKind}`],
      credentials, { outputRoot: root, runner: never }), { code: "INVALID_TRANSPORT" });
    for (const args of [["--run"], ["--run", "--profile=standard"], ["--run", "--profile=canary"],
      ["--copy-run"], ["--rpz-copy-run"]])
      await assert.rejects(main([...args, `--transport=${transportKind}`], credentials,
        { outputRoot: root, runner: never }), { code: "INVALID_TRANSPORT" });
  }
  for (const transportKind of ["powershell", "sdk", "historicalGo", "unknown", null])
    await assert.rejects(runLab({ env, profile: "canary", canaryCase: "srv", transportKind }),
      { code: "INVALID_TRANSPORT" });
});

test("Curl/Bash factory receives only effective SRV case and unchanged language", async t => {
  const root = await rootFor(t);
  const stubURL = pathToFileURL(path.join(root, "curl-stub.mjs"));
  await fs.writeFile(stubURL,
    "export function createCurlTransport(options) { globalThis.__curlSrvSelection(options); throw new Error('OFFLINE_FACTORY_STOP'); }\n");
  const sourceURL = new URL("./live-validate-lab.mjs", import.meta.url);
  let source = await fs.readFile(sourceURL, "utf8");
  for (const name of ["lab-artifact-store.mjs", "lab-writer-lock.mjs"])
    source = source.replaceAll(`"./${name}"`, JSON.stringify(new URL(name, sourceURL).href));
  source = source.replace('"./live-lab-curl-transport.mjs"', JSON.stringify(stubURL.href));
  const copyURL = pathToFileURL(path.join(root, "runner.mjs"));
  await fs.writeFile(copyURL, source);
  const copied = await import(copyURL.href);
  t.after(() => { delete globalThis.__curlSrvSelection; });
  for (const transportKind of ["curl", "bash"]) for (const mode of ["run", "recover"])
    for (const canaryCase of ["srv", "caa"]) {
      let calls = 0;
      globalThis.__curlSrvSelection = options => {
        calls++;
        assert.equal(options.language, transportKind);
        assert.equal(options.runId, "fixture123");
        assert.equal(options.view, mode === "recover" ? "recovered-view" : "default");
        assert.equal(Object.hasOwn(options, "canaryCase"), canaryCase === "srv");
        if (canaryCase === "srv") assert.equal(options.canaryCase, "srv");
      };
      await assert.rejects(copied.runLab({ env: credentials, mode, transportKind, runId: "fixture123",
        ...(mode === "recover" ? { manifest: manifest(canaryCase) } : { profile: "canary", canaryCase }) }),
      /OFFLINE_FACTORY_STOP/);
      assert.equal(calls, 1);
      calls = 0;
      await assert.rejects(copied.runLab({ env: credentials, mode: "recover", transportKind,
        manifest: manifest(canaryCase), canaryCase: canaryCase === "srv" ? "caa" : "srv" }),
      { code: "CANARY_CASE_MISMATCH" });
      assert.equal(calls, 0);
    }
});
