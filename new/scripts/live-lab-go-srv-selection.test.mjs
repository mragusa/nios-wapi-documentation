import test from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { main, runLab, context, HOST } from "./live-validate-lab.mjs";

const env = { WAPI_HOST: HOST, WAPI_LAB_MUTATION: "1" };
const credentials = { ...env, WAPI_USERNAME: "offline-fixture",
  WAPI_PASSWORD: `noncredential-fixture-${process.pid}` };
const manifest = canaryCase => ({ ...context("fixture123"), view: "default", profile: "canary", canaryCase });
async function rootFor(t) {
  const root = await fs.mkdtemp(path.join("/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "go-srv-selection-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  return root;
}

test("Go SRV and legacy CAA CLI selectors reach the runner only under lock", async t => {
  const root = await rootFor(t);
  const originalLog = console.log;
  console.log = () => {};
  t.after(() => { console.log = originalLog; });
  for (const canaryCase of ["srv", "caa"]) for (const mode of ["run", "recover"]) {
    let calls = 0;
    await main(mode === "run" ?
      ["--run", "--profile=canary", `--canary-case=${canaryCase}`, "--transport=go"] :
      ["--recover", "fixture123", "--transport=go"], credentials, {
      outputRoot: root, readManifest: async () => JSON.stringify(manifest(canaryCase)),
      runner: async options => {
        calls++;
        await fs.lstat(path.join(root, ".writer.lock"));
        assert.equal(options.transportKind, "go");
        assert.equal(options.mode, mode);
        if (mode === "recover") {
          assert.equal(Object.hasOwn(options, "canaryCase"), false);
          assert.equal(options.manifest.canaryCase, canaryCase);
        } else assert.equal(options.canaryCase, canaryCase);
        return { status: "passed" };
      },
    });
    assert.equal(calls, 1);
    await assert.rejects(main(["--recover", "fixture123", "--transport=go",
      `--canary-case=${canaryCase === "srv" ? "caa" : "srv"}`], credentials, {
      outputRoot: root, readManifest: async () => JSON.stringify(manifest(canaryCase)),
      runner: () => assert.fail("mismatch reached runner"),
    }), { code: "CANARY_CASE_MISMATCH" });
  }
});

test("Go selection preserves unsupported transports, profiles and recovery gates", async t => {
  const root = await rootFor(t);
  for (const transportKind of ["rust", "curl", "bash", "powershell", "native", "standard", "historicalGo"])
    await assert.rejects(runLab({ env, profile: "canary", canaryCase: "srv", transportKind }),
      { code: "INVALID_TRANSPORT" });
  const never = () => assert.fail("unsupported selection reached runner");
  for (const args of [["--run"], ["--run", "--profile=standard"], ["--run", "--profile=canary"],
    ["--copy-run"], ["--rpz-copy-run"]])
    await assert.rejects(main([...args, "--transport=go"], credentials,
      { outputRoot: root, runner: never }), { code: "INVALID_TRANSPORT" });
  for (const values of [{ profile: "standard", canaryCase: undefined }, { canaryCase: undefined },
    { profile: "standard", canaryCase: undefined, scenario: "authoritative-copy" },
    { profile: "standard", canaryCase: undefined, scenario: "rpz-copy" }])
    await assert.rejects(main(["--recover", "fixture123", "--transport=go"], credentials, {
      outputRoot: root, runner: never,
      readManifest: async () => JSON.stringify({ ...manifest("srv"), ...values }),
    }), { code: "INVALID_TRANSPORT" });
});

test("Go factory receives SRV only from effective run or recovery manifest context", async t => {
  const root = await rootFor(t);
  const stubURL = pathToFileURL(path.join(root, "go-stub.mjs"));
  await fs.writeFile(stubURL, "export function createGoTransport(options) { globalThis.__goSrvSelection(options); throw new Error('OFFLINE_FACTORY_STOP'); }\n");
  const sourceURL = new URL("./live-validate-lab.mjs", import.meta.url);
  let source = await fs.readFile(sourceURL, "utf8");
  for (const name of ["lab-artifact-store.mjs", "lab-writer-lock.mjs"])
    source = source.replaceAll(`"./${name}"`, JSON.stringify(new URL(name, sourceURL).href));
  source = source.replace('"./live-lab-go-transport.mjs"', JSON.stringify(stubURL.href));
  const copyURL = pathToFileURL(path.join(root, "runner.mjs"));
  await fs.writeFile(copyURL, source);
  const copied = await import(copyURL.href);
  t.after(() => { delete globalThis.__goSrvSelection; });
  for (const mode of ["run", "recover"]) for (const canaryCase of ["srv", "caa"]) {
    let calls = 0;
    globalThis.__goSrvSelection = options => {
      calls++;
      assert.equal(options.runId, "fixture123");
      assert.equal(options.view, "default");
      assert.equal(Object.hasOwn(options, "canaryCase"), canaryCase === "srv");
      if (canaryCase === "srv") assert.equal(options.canaryCase, "srv");
    };
    await assert.rejects(copied.runLab({ env: credentials, mode, transportKind: "go", runId: "fixture123",
      ...(mode === "recover" ? { manifest: manifest(canaryCase) } : { profile: "canary", canaryCase }) }),
    /OFFLINE_FACTORY_STOP/);
    assert.equal(calls, 1);
    if (mode === "recover") {
      await assert.rejects(copied.runLab({ env: credentials, mode, transportKind: "go",
        manifest: manifest(canaryCase), canaryCase: canaryCase === "srv" ? "caa" : "srv" }),
      { code: "CANARY_CASE_MISMATCH" });
      assert.equal(calls, 1);
    }
  }
});
