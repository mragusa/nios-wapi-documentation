import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import * as artifactFS from "node:fs/promises";
import path from "node:path";
import { createArtifactStore } from "./lab-artifact-store.mjs";
import { main, runLab, context, validateManifest, HOST, VERSION, OUTPUT, createTransport, assertSafeOutput } from "./live-validate-lab.mjs";

const env = { WAPI_HOST: HOST, WAPI_LAB_MUTATION: "1" };
// Public, runtime-generated noncredential marker; used only by mock CLI runners.
const syntheticCredentialFixture = `noncredential-fixture-${process.pid}`;

// Explicit opt-in; standard/copy fixture behavior remains unchanged.
function canaryFixture(options = {}) {
  return fixture({ ...options, canary: true });
}

test("aaaa-ttl exact two-fixture payload, journal, projection and order", async () => {
  const f = canaryFixture();
  const snapshots = [];
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "aaaa-ttl",
    runId: "fixture123", transport: f.transport, persist: async m => snapshots.push(structuredClone(m)) });
  assert.equal(result.status, "passed");
  assert.equal(result.cleanup, "passed");
  assert.equal(result.canaryCase, "aaaa-ttl");
  assert.ok(snapshots.every(m => m.canaryCase === "aaaa-ttl"));
  assert.deepEqual(f.calls.filter(c => c.method === "POST").map(c => c.data), [
    { fqdn: "wapi-qa-fixture123.invalid", view: "default", comment: "wapi-lab-owner:fixture123", disable: true },
    { name: "beta.wapi-qa-fixture123.invalid", view: "default", comment: "wapi-lab-owner:fixture123", ipv6addr: "2001:db8::10" }
  ]);
  assert.deepEqual(f.calls.filter(c => c.method === "PUT").map(c => c.data), [{ ttl: 300, use_ttl: true }]);
  for (const c of f.calls.filter(c => c.method === "GET" && c.endpoint.startsWith("record:aaaa")))
    assert.equal(c.params._return_fields, "name,view,comment,ipv6addr,ttl,use_ttl");
  assert.deepEqual(f.calls.filter(c => c.method === "DELETE").map(c => c.endpoint.split("/")[0]), ["record:aaaa", "zone_auth"]);
  assert.deepEqual(result.plan.map(p => p.object), ["zone_auth", "record:aaaa"]);
  for (const length of [0, 1, 2]) {
    const manifest = { ...snapshots.at(-1), entries: snapshots.at(-1).entries.slice(0, length) };
    validateManifest(manifest);
    const g = canaryFixture();
    await runLab({ env, mode: "recover", manifest, transport: g.transport });
    assert.equal(g.calls.filter(c => ["POST", "PUT"].includes(c.method)).length, 0);
  }
});

test("aaaa-ttl closed manifest and exact programmatic/CLI admission before HTTP", async () => {
  const base = { ...context("fixture123"), profile: "canary", canaryCase: "aaaa-ttl", view: "default" };
  const child = { type: "record:aaaa", name: "beta.wapi-qa-fixture123.invalid" };
  for (const entries of [[child, child], [{ ...child, name: "alpha.wapi-qa-fixture123.invalid" }],
    [{ type: "record:a", name: "alpha.wapi-qa-fixture123.invalid" }], [child, { type: "record:txt", name: "epsilon.wapi-qa-fixture123.invalid" }]]) {
    await assert.rejects(runLab({ env, mode: "recover", manifest: { ...base, entries },
      transport: () => assert.fail("HTTP") }), { code: "INVALID_MANIFEST" });
  }
  for (const options of [{ canaryCase: "unknown" }, { canaryCase: "aaaa-ttl" },
    { mode: "recover", canaryCase: "srv", manifest: base }])
    await assert.rejects(runLab({ env, ...options, transport: () => assert.fail("HTTP") }));
  for (const transportKind of ["python", "go", "rust", "curl", "bash"]) {
    await assert.rejects(runLab({ env, profile: "canary", canaryCase: "aaaa-ttl", transportKind }), { code: "INVALID_TRANSPORT" });
    await assert.rejects(main(["--dry-run", "--profile=canary", "--canary-case=aaaa-ttl", `--transport=${transportKind}`], env),
      { code: "INVALID_TRANSPORT" });
  }
  await assert.rejects(main(["--dry-run", "--canary-case=aaaa-ttl"], env), { code: "INVALID_CANARY_CASE" });
  assert.equal((await runLab({ env, profile: "canary", canaryCase: "aaaa-ttl" })).canaryCase, "aaaa-ttl");
});

for (const fault of ["missing-ttl", "wrong-ttl", "missing-flag", "wrong-flag", "reject", "lost", "malformed", "changed-ref", "persist", "child-delete", "schema"]) {
  test(`aaaa-ttl fail closed ${fault}`, async () => {
    const f = canaryFixture({ omitCanaryType: fault === "schema" ? "record:aaaa" : undefined });
    let updated = false, manifest, failed = false, puts = 0;
    const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "aaaa-ttl",
      runId: "fixture123", persist: async m => {
        manifest = structuredClone(m);
        if (fault === "persist" && !failed && m.entries.some(e => e.type === "record:aaaa" && e.ref && e.unresolved)) {
          failed = true;
          throw new Error("persistence");
        }
      }, transport: async (route, method, data) => {
        if (method === "PUT") {
          puts++;
          if (fault === "reject") return { statusCode: 400, body: "{}" };
        }
        if (fault === "child-delete" && method === "DELETE" && route.includes("/record:aaaa/"))
          return { statusCode: 400, body: "{}" };
        const r = await f.transport(route, method, data);
        if (method === "PUT") {
          updated = true;
          if (fault === "lost") throw Object.assign(new Error(), { code: "TIMEOUT" });
          if (fault === "malformed") return { statusCode: 200, body: "{}" };
          if (fault === "changed-ref") return { statusCode: 200, body: JSON.stringify("record:aaaa/unknown") };
        }
        if (updated && method === "GET" && route.includes("/record:aaaa/") && ["missing-ttl", "wrong-ttl", "missing-flag", "wrong-flag"].includes(fault)) {
          const value = JSON.parse(r.body);
          if (fault === "missing-ttl") delete value.ttl;
          if (fault === "wrong-ttl") value.ttl = "300";
          if (fault === "missing-flag") delete value.use_ttl;
          if (fault === "wrong-flag") value.use_ttl = "true";
          r.body = JSON.stringify(value);
        }
        return r;
      } });
    assert.equal(result.status, "failed");
    assert.equal(puts, ["persist", "schema"].includes(fault) ? 0 : 1);
    if (["lost", "malformed", "changed-ref", "child-delete"].includes(fault))
      assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
    if (["lost", "malformed", "changed-ref"].includes(fault)) {
      const before = f.calls.length;
      const recovery = await runLab({ env, mode: "recover", manifest, transport: f.transport });
      assert.equal(recovery.status, "failed");
      assert.equal(f.calls.slice(before).filter(c => ["POST", "PUT"].includes(c.method)).length, 0);
      assert.equal(f.calls.slice(before).filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
    }
  });
}

test("aaaa-ttl verified changed ref and CLI exact case recovery gates", async () => {
  const f = canaryFixture({ moveRefs: true });
  let manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "aaaa-ttl",
    runId: "fixture123", transport: f.transport, persist: async m => { manifest = structuredClone(m); } });
  assert.equal(result.status, "passed");
  const put = f.calls.findIndex(c => c.method === "PUT");
  assert.notEqual(f.calls[put + 1].endpoint, f.calls[put].endpoint);
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "aaaa-ttl-cli-"));
  const log = console.log;
  console.log = () => {};
  try {
    await main(["--dry-run", "--profile=canary", "--canary-case=aaaa-ttl"], env, {
      outputRoot: root, runner: async options => {
        assert.equal(options.canaryCase, "aaaa-ttl");
        return { status: "dry-run" };
      }
    });
    for (const selected of [undefined, "aaaa-ttl", "srv"]) {
      const action = main(["--recover", "fixture123", ...(selected ? [`--canary-case=${selected}`] : [])],
        { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture }, {
          outputRoot: root, readManifest: async () => JSON.stringify(manifest),
          runner: async options => {
            assert.notEqual(selected, "srv");
            assert.equal(options.manifest.canaryCase, "aaaa-ttl");
            return { status: "passed" };
          }
        });
      if (selected === "srv") await assert.rejects(action, { code: "CANARY_CASE_MISMATCH" });
      else await action;
    }
  } finally {
    console.log = log;
    await artifactFS.rm(root, { recursive: true, force: true });
  }
});

test("mx-exchanger exact four-fixture payload, journal, projection and order", async () => {
  const f = canaryFixture();
  const snapshots = [];
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "mx-exchanger",
    runId: "fixture123", transport: f.transport, persist: async m => snapshots.push(structuredClone(m)) });
  assert.equal(result.status, "passed");
  assert.equal(result.cleanup, "passed");
  assert.equal(result.canaryCase, "mx-exchanger");
  assert.ok(snapshots.every(m => m.canaryCase === "mx-exchanger"));
  assert.deepEqual(f.calls.filter(c => c.method === "POST").map(c => c.data), [
    { fqdn: "wapi-qa-fixture123.invalid", view: "default", comment: "wapi-lab-owner:fixture123", disable: true },
    { name: "alpha.wapi-qa-fixture123.invalid", view: "default", comment: "wapi-lab-owner:fixture123", ipv4addr: "192.0.2.10" },
    { name: "beta.wapi-qa-fixture123.invalid", view: "default", comment: "wapi-lab-owner:fixture123", ipv4addr: "192.0.2.11" },
    { name: "delta.wapi-qa-fixture123.invalid", view: "default", comment: "wapi-lab-owner:fixture123", mail_exchanger: "alpha.wapi-qa-fixture123.invalid", preference: 10 }
  ]);
  assert.deepEqual(f.calls.filter(c => c.method === "PUT").map(c => c.data), [{ mail_exchanger: "beta.wapi-qa-fixture123.invalid" }]);
  for (const c of f.calls.filter(c => c.method === "GET" && c.endpoint.startsWith("record:mx")))
    assert.equal(c.params._return_fields, "name,view,comment,mail_exchanger,preference");
  assert.deepEqual(f.calls.filter(c => c.method === "DELETE").map(c => c.endpoint.split("/")[0]), ["record:mx", "record:a", "record:a", "zone_auth"]);
  assert.deepEqual(result.plan.map(p => p.object), ["zone_auth", "record:a", "record:mx"]);
  for (const length of [0, 1, 2, 3, 4]) {
    const manifest = { ...snapshots.at(-1), entries: snapshots.at(-1).entries.slice(0, length) };
    validateManifest(manifest);
    const g = canaryFixture();
    await runLab({ env, mode: "recover", manifest, transport: g.transport });
    assert.equal(g.calls.filter(c => ["POST", "PUT"].includes(c.method)).length, 0);
  }
});

test("mx-exchanger closed manifest and exact programmatic/CLI admission before HTTP", async () => {
  const base = { ...context("fixture123"), profile: "canary", canaryCase: "mx-exchanger", view: "default" };
  const child = { type: "record:mx", name: "delta.wapi-qa-fixture123.invalid" };
  for (const entries of [[child, child], [{ ...child, name: "alpha.wapi-qa-fixture123.invalid" }],
    [{ type: "record:a", name: "gamma.wapi-qa-fixture123.invalid" }], [child, { type: "record:txt", name: "epsilon.wapi-qa-fixture123.invalid" }]]) {
    await assert.rejects(runLab({ env, mode: "recover", manifest: { ...base, entries },
      transport: () => assert.fail("HTTP") }), { code: "INVALID_MANIFEST" });
  }
  for (const options of [{ canaryCase: "unknown" }, { canaryCase: "mx-exchanger" },
    { mode: "recover", canaryCase: "srv", manifest: base }])
    await assert.rejects(runLab({ env, ...options, transport: () => assert.fail("HTTP") }));
  for (const transportKind of ["python", "go", "rust", "curl", "bash"]) {
    await assert.rejects(runLab({ env, profile: "canary", canaryCase: "mx-exchanger", transportKind }), { code: "INVALID_TRANSPORT" });
    await assert.rejects(main(["--dry-run", "--profile=canary", "--canary-case=mx-exchanger", `--transport=${transportKind}`], env),
      { code: "INVALID_TRANSPORT" });
  }
  await assert.rejects(main(["--dry-run", "--canary-case=mx-exchanger"], env), { code: "INVALID_CANARY_CASE" });
  assert.equal((await runLab({ env, profile: "canary", canaryCase: "mx-exchanger" })).canaryCase, "mx-exchanger");
});

for (const fault of ["missing-exchanger", "wrong-exchanger", "missing-preference", "wrong-preference", "reject", "lost", "malformed", "changed-ref", "persist", "child-delete", "schema"]) {
  test(`mx-exchanger fail closed ${fault}`, async () => {
    const f = canaryFixture({ omitCanaryType: fault === "schema" ? "record:mx" : undefined });
    let updated = false, manifest, failed = false, puts = 0;
    const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "mx-exchanger",
      runId: "fixture123", persist: async m => {
        manifest = structuredClone(m);
        if (fault === "persist" && !failed && m.entries.some(e => e.type === "record:mx" && e.ref && e.unresolved)) {
          failed = true;
          throw new Error("persistence");
        }
      }, transport: async (route, method, data) => {
        if (method === "PUT") {
          puts++;
          if (fault === "reject") return { statusCode: 400, body: "{}" };
        }
        if (fault === "child-delete" && method === "DELETE" && route.includes("/record:mx/"))
          return { statusCode: 400, body: "{}" };
        const r = await f.transport(route, method, data);
        if (method === "PUT") {
          updated = true;
          if (fault === "lost") throw Object.assign(new Error(), { code: "TIMEOUT" });
          if (fault === "malformed") return { statusCode: 200, body: "{}" };
          if (fault === "changed-ref") return { statusCode: 200, body: JSON.stringify("record:mx/unknown") };
        }
        if (updated && method === "GET" && route.includes("/record:mx/") && ["missing-exchanger", "wrong-exchanger", "missing-preference", "wrong-preference"].includes(fault)) {
          const value = JSON.parse(r.body);
          if (fault === "missing-exchanger") delete value.mail_exchanger;
          if (fault === "wrong-exchanger") value.mail_exchanger = "alpha.wapi-qa-fixture123.invalid";
          if (fault === "missing-preference") delete value.preference;
          if (fault === "wrong-preference") value.preference = 20;
          r.body = JSON.stringify(value);
        }
        return r;
      } });
    assert.equal(result.status, "failed");
    assert.equal(puts, ["persist", "schema"].includes(fault) ? 0 : 1);
    if (["lost", "malformed", "changed-ref", "child-delete"].includes(fault))
      assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
    if (["lost", "malformed", "changed-ref"].includes(fault)) {
      const before = f.calls.length;
      const recovery = await runLab({ env, mode: "recover", manifest, transport: f.transport });
      assert.equal(recovery.status, "failed");
      assert.equal(f.calls.slice(before).filter(c => ["POST", "PUT"].includes(c.method)).length, 0);
      assert.equal(f.calls.slice(before).filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
    }
  });
}

test("mx-exchanger verified changed ref and CLI exact case recovery gates", async () => {
  const f = canaryFixture({ moveRefs: true });
  let manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "mx-exchanger",
    runId: "fixture123", transport: f.transport, persist: async m => { manifest = structuredClone(m); } });
  assert.equal(result.status, "passed");
  const put = f.calls.findIndex(c => c.method === "PUT");
  assert.notEqual(f.calls[put + 1].endpoint, f.calls[put].endpoint);
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "mx-exchanger-cli-"));
  const log = console.log;
  console.log = () => {};
  try {
    await main(["--dry-run", "--profile=canary", "--canary-case=mx-exchanger"], env, {
      outputRoot: root, runner: async options => {
        assert.equal(options.canaryCase, "mx-exchanger");
        return { status: "dry-run" };
      }
    });
    for (const selected of [undefined, "mx-exchanger", "srv"]) {
      const action = main(["--recover", "fixture123", ...(selected ? [`--canary-case=${selected}`] : [])],
        { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture }, {
          outputRoot: root, readManifest: async () => JSON.stringify(manifest),
          runner: async options => {
            assert.notEqual(selected, "srv");
            assert.equal(options.manifest.canaryCase, "mx-exchanger");
            return { status: "passed" };
          }
        });
      if (selected === "srv") await assert.rejects(action, { code: "CANARY_CASE_MISMATCH" });
      else await action;
    }
  } finally {
    console.log = log;
    await artifactFS.rm(root, { recursive: true, force: true });
  }
});

test("srv-selection-fields exact stored readbacks and partial recovery", async () => {
  const f = canaryFixture({ canaryCase: "srv" }), snapshots = [], reads = [];
  let stage = 0;
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "srv-selection-fields",
    runId: "fixture123", persist: async m => snapshots.push(structuredClone(m)),
    transport: async (route, method, data) => {
      if (method === "PUT") stage++;
      const response = await f.transport(route, method, data);
      if (method === "GET" && route.includes("/record:srv/") && stage)
        reads.push({ stage, body: JSON.parse(response.body) });
      return response;
    } });
  assert.equal(result.status, "passed");
  assert.equal(result.cleanup, "passed");
  assert.equal(snapshots[0].entries.length, 0);
  assert.ok(snapshots.every(m => m.canaryCase === "srv-selection-fields"));
  assert.deepEqual(f.calls.filter(c => c.method === "PUT").map(c => c.data), [{ priority: 30 }, { weight: 40 }]);
  assert.deepEqual(f.calls.filter(c => c.method === "POST").map(c => c.endpoint), ["zone_auth", "record:a", "record:srv"]);
  assert.deepEqual(f.calls.filter(c => c.method === "DELETE").map(c => c.endpoint.split("/")[0]), ["record:srv", "record:a", "zone_auth"]);
  for (const stage of [1, 2]) {
    const read = reads.find(r => r.stage === stage).body;
    assert.equal(read.priority, 30);
    assert.equal(read.weight, stage === 1 ? 20 : 40);
    assert.equal(read.port, 8443);
    assert.equal(read.target, "alpha.wapi-qa-fixture123.invalid");
    assert.equal(read.comment, snapshots[0].owner);
  }
  for (const length of [0, 1, 2, 3]) {
    const manifest = { ...snapshots.at(-1), entries: snapshots.at(-1).entries.slice(0, length) };
    validateManifest(manifest);
    const g = canaryFixture({ canaryCase: "srv" });
    await runLab({ env, mode: "recover", manifest, transport: g.transport });
    assert.equal(g.calls.filter(c => ["POST", "PUT"].includes(c.method)).length, 0);
  }
});

test("srv-selection-fields closed admission rejects extras and native selectors before HTTP", async () => {
  const base = { ...context("fixture123"), profile: "canary", canaryCase: "srv-selection-fields", view: "default" };
  const child = { type: "record:srv", name: "_wapi._tcp.service.wapi-qa-fixture123.invalid" };
  for (const entries of [[child, child], [{ ...child, name: "other.wapi-qa-fixture123.invalid" }],
    [{ type: "record:txt", name: "epsilon.wapi-qa-fixture123.invalid" }]]) {
    await assert.rejects(runLab({ env, mode: "recover", manifest: { ...base, entries },
      transport: () => assert.fail("HTTP") }), { code: "INVALID_MANIFEST" });
  }
  for (const transportKind of ["python", "go", "rust", "curl", "bash"]) {
    await assert.rejects(runLab({ env, profile: "canary", canaryCase: "srv-selection-fields", transportKind }), { code: "INVALID_TRANSPORT" });
    await assert.rejects(main(["--dry-run", "--profile=canary", "--canary-case=srv-selection-fields", `--transport=${transportKind}`], env),
      { code: "INVALID_TRANSPORT" });
  }
  await assert.rejects(main(["--dry-run", "--canary-case=srv-selection-fields"], env), { code: "INVALID_CANARY_CASE" });
  await assert.rejects(main(["--dry-run", "--profile=canary", "--canary-case=srv-selection-fields", "--canary-case=srv-selection-fields"], env),
    { code: "INVALID_CANARY_CASE" });
  await assert.rejects(runLab({ env, mode: "recover", canaryCase: "srv", manifest: base,
    transport: () => assert.fail("HTTP") }), { code: "CANARY_CASE_MISMATCH" });
});

for (const stage of [1, 2])
  for (const fault of ["reject", "lost", "malformed", "changed-ref", "persist", "missing-priority", "wrong-priority", "missing-weight", "wrong-weight"])
    test(`srv-selection-fields stage ${stage} fail closed ${fault}`, async () => {
      const f = canaryFixture({ canaryCase: "srv" });
      let puts = 0, intents = 0, failed = false, manifest;
      const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "srv-selection-fields",
        runId: "fixture123", persist: async m => {
          manifest = structuredClone(m);
          if (fault === "persist" && !failed && m.entries.some(e => e.type === "record:srv" && e.ref && e.unresolved)) {
            intents++;
            if (intents === stage) { failed = true; throw new Error("persistence"); }
          }
        }, transport: async (route, method, data) => {
          if (method === "PUT") {
            puts++;
            if (puts === stage && fault === "reject") return { statusCode: 400, body: "{}" };
          }
          const response = await f.transport(route, method, data);
          if (puts === stage && method === "PUT") {
            if (fault === "lost") throw Object.assign(new Error(), { code: "TIMEOUT" });
            if (fault === "malformed") return { statusCode: 200, body: "{}" };
            if (fault === "changed-ref") return { statusCode: 200, body: JSON.stringify("record:srv/unknown") };
          }
          if (puts === stage && method === "GET" && route.includes("/record:srv/") &&
              /^(missing|wrong)-/.test(fault)) {
            const body = JSON.parse(response.body), field = fault.split("-")[1];
            if (fault.startsWith("missing")) delete body[field];
            else body[field] = 999;
            return { ...response, body: JSON.stringify(body) };
          }
          return response;
        } });
      assert.equal(result.status, "failed");
      assert.equal(puts, fault === "persist" ? stage - 1 : stage);
      if (["lost", "malformed", "changed-ref"].includes(fault)) {
        const before = f.calls.length;
        assert.equal(manifest.entries.find(e => e.type === "record:srv").unresolved, true);
        const recovered = await runLab({ env, mode: "recover", manifest, transport: f.transport,
          persist: async m => { manifest = structuredClone(m); } });
        assert.equal(recovered.status, "failed");
        assert.equal(recovered.disposition, "human-reconciliation-required");
        assert.equal(manifest.entries.find(e => e.type === "record:srv").unresolved, true);
        assert.equal(f.calls.slice(before).filter(c => ["POST", "PUT"].includes(c.method)).length, 0);
        assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
      }
    });

test("srv-selection-fields CLI admits dry-run and exact recovery dispatch", async () => {
  const manifest = { ...context("fixture123"), profile: "canary", canaryCase: "srv-selection-fields", view: "default" };
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "srv-selection-fields-cli-"));
  const log = console.log;
  console.log = () => {};
  try {
    let dispatched = 0;
    await main(["--dry-run", "--profile=canary", "--canary-case=srv-selection-fields"], env, {
      outputRoot: root, runner: async options => {
        dispatched++;
        assert.equal(options.canaryCase, "srv-selection-fields");
        return { status: "dry-run" };
      }
    });
    for (const selected of ["srv-selection-fields", "srv"]) {
      const action = main(["--recover", "fixture123", `--canary-case=${selected}`],
        { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture }, {
          outputRoot: root, readManifest: async () => JSON.stringify(manifest),
          runner: async options => {
            dispatched++;
            assert.equal(selected, "srv-selection-fields");
            assert.equal(options.manifest.canaryCase, "srv-selection-fields");
            return { status: "passed" };
          }
        });
      if (selected === "srv") await assert.rejects(action, { code: "CANARY_CASE_MISMATCH" });
      else await action;
    }
    assert.equal(dispatched, 2);
  } finally {
    console.log = log;
    await artifactFS.rm(root, { recursive: true, force: true });
  }
});

for (const fault of ["delete", "unresolved", "cleanup-save"])
  test(`srv-selection-fields nested child protects parent on ${fault}`, async () => {
    const f = canaryFixture({ canaryCase: "srv" });
    let manifest, cleanupChild = false, injected = false;
    const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "srv-selection-fields",
      runId: "fixture123", persist: async m => {
        manifest = structuredClone(m);
        if (fault === "cleanup-save" && cleanupChild && !injected) {
          injected = true;
          throw new Error("publication");
        }
      }, transport: async (route, method, data) => {
        if (method === "DELETE" && route.includes("/record:srv/")) {
          cleanupChild = true;
          if (fault === "delete") return { statusCode: 400, body: "{}" };
        }
        const r = await f.transport(route, method, data);
        if (fault === "unresolved" && method === "PUT")
          throw Object.assign(new Error(), { code: "TIMEOUT" });
        return r;
      } });
    assert.equal(result.status, "failed");
    assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
    if (fault === "unresolved") {
      assert.equal(f.calls.filter(c => c.method === "PUT").length, 1);
      assert.equal(manifest.entries.find(e => e.type === "record:srv").unresolved, true);
      await runLab({ env, mode: "recover", manifest, transport: f.transport });
      assert.equal(f.calls.filter(c => c.method === "PUT").length, 1);
      assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
    }
  });

for (const stage of [1, 2])
  test(`srv-selection-fields stage ${stage} verified changed reference`, async () => {
    const f = canaryFixture({ canaryCase: "srv" });
    let puts = 0;
    const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "srv-selection-fields",
      runId: "fixture123", transport: async (route, method, data) => {
        const r = await f.transport(route, method, data);
        if (method === "PUT" && ++puts === stage) {
          const old = JSON.parse(r.body), ref = "record:srv/verified";
          f.objects.set(ref, { ...f.objects.get(old), _ref: ref });
          f.objects.delete(old);
          return { ...r, body: JSON.stringify(ref) };
        }
        return r;
      } });
    assert.equal(result.status, "passed");
    assert.equal(result.cleanup, "passed");
    assert.equal(puts, 2);
  });

test("canary profile is closed and dry-run exposes only six identities", async () => {
  const result = await runLab({ env, profile: "canary", transport: () => assert.fail() });
  assert.equal(result.profile, "canary");
  assert.deepEqual(result.plan[1].methods, ["POST", "GET", "PUT", "DELETE"]);
  assert.deepEqual(result.plan.map(p => [p.object, p.count]), [["zone_auth", 1], ["record:a", 1], ["record:aaaa", 1], ["record:cname", 1], ["record:mx", 1], ["record:txt", 1]]);
  await assert.rejects(runLab({ env, profile: "unknown" }), { code: "INVALID_PROFILE" });
  await assert.rejects(main(["--dry-run", "--profile=unknown"], env), { code: "INVALID_PROFILE" });
  await assert.rejects(runLab({ env, profile: "canary", scenario: "rpz-copy" }), { code: "INVALID_PROFILE" });
});

test("canary writes only disabled zone plus A, AAAA, CNAME, MX and TXT, with exact recovery authority", async () => {
  const f = canaryFixture();
  let manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: f.transport, persist: async m => { manifest = structuredClone(m); } });
  assert.equal(result.status, "passed");
  assert.equal(manifest.profile, "canary");
  assert.equal(Object.hasOwn(manifest, "canaryCase"), false);
  const posts = f.calls.filter(c => c.method === "POST");
  assert.deepEqual(posts.map(c => c.endpoint), ["zone_auth", "record:a", "record:aaaa", "record:cname", "record:mx", "record:txt"]);
  assert.equal(posts[0].data.disable, true);
  assert.match(posts[0].data.fqdn, /\.invalid$/);
  const puts = f.calls.filter(c => c.method === "PUT");
  assert.equal(puts.length, 6);
  assert.deepEqual(puts[0].data, { ipv4addr: "192.0.2.11" });
  assert.deepEqual(puts[1].data, { ttl: 300, use_ttl: true });
  assert.deepEqual(puts[2].data, { ipv6addr: "2001:db8::11" });
  assert.deepEqual(posts[3].data, { name: "gamma.wapi-qa-fixture123.invalid",
    canonical: "alpha.wapi-qa-fixture123.invalid", view: "default", comment: manifest.owner });
  assert.deepEqual(puts[3].data, { canonical: "beta.wapi-qa-fixture123.invalid" });
  assert.deepEqual(posts[4].data, { name: "delta.wapi-qa-fixture123.invalid",
    mail_exchanger: "alpha.wapi-qa-fixture123.invalid", preference: 10,
    view: "default", comment: manifest.owner });
  assert.deepEqual(puts[4].data, { preference: 20 });
  assert.deepEqual(posts[5].data, { name: "epsilon.wapi-qa-fixture123.invalid",
    text: "wapi-owned-canary-v1", view: "default", comment: manifest.owner });
  assert.deepEqual(puts[5].data, { text: "wapi-owned-canary-v2" });
  assert.ok(f.calls.indexOf(posts[5]) > f.calls.indexOf(puts[4]));
  assert.equal(f.calls[f.calls.indexOf(puts[5]) + 1].method, "GET");
  for (const call of f.calls.filter(c => c.endpoint.startsWith("record:txt") && c.method === "GET"))
    assert.equal(call.params._return_fields, "name,view,comment,text");
  assert.ok(f.calls.indexOf(posts[4]) > f.calls.indexOf(puts[3]));
  for (const call of f.calls.filter(c => c.endpoint.startsWith("record:mx") && c.method === "GET"))
    assert.equal(call.params._return_fields, "name,view,comment,mail_exchanger,preference");
  assert.equal(f.calls[f.calls.indexOf(puts[4]) + 1].method, "GET");
  assert.ok(f.calls.indexOf(posts[3]) > f.calls.indexOf(puts[2]));
  const gammaReadback = f.calls[f.calls.indexOf(puts[3]) + 1];
  assert.equal(gammaReadback.method, "GET");
  assert.equal(gammaReadback.params._return_fields, "name,view,comment,canonical");
  assert.deepEqual(f.calls.filter(c => c.method === "DELETE").map(c => c.endpoint.split("/")[0]),
    ["record:txt", "record:mx", "record:cname", "record:aaaa", "record:a", "zone_auth"]);
  assert.equal(posts[2].data.name, "beta.wapi-qa-fixture123.invalid");
  assert.equal(posts[2].data.ipv6addr, "2001:db8::10");
  assert.deepEqual(manifest.entries.map(e => `${e.type}|${e.name}`), [
    "zone_auth|wapi-qa-fixture123.invalid", "record:a|alpha.wapi-qa-fixture123.invalid",
    "record:aaaa|beta.wapi-qa-fixture123.invalid", "record:cname|gamma.wapi-qa-fixture123.invalid", "record:mx|delta.wapi-qa-fixture123.invalid", "record:txt|epsilon.wapi-qa-fixture123.invalid"
  ]);
  assert.ok(f.calls.indexOf(posts[2]) > f.calls.indexOf(puts[1]));
  const betaReadback = f.calls[f.calls.indexOf(puts[2]) + 1];
  assert.equal(betaReadback.method, "GET");
  assert.equal(betaReadback.params._return_fields, "name,view,comment,ipv6addr");
  assert.equal(posts[1].data.ipv4addr, "192.0.2.10");
  assert.equal(result.audit.length, 57);
  assert.equal(result.audit.filter(c => c.phase === "validation").length, 39);
  assert.equal(result.audit.filter(c => c.phase === "cleanup").length, 18);
  const ttlPutIndex = f.calls.indexOf(puts[1]);
  const ttlReadback = f.calls[ttlPutIndex + 1];
  assert.equal(ttlReadback.method, "GET");
  assert.equal(ttlReadback.params._return_fields, "name,view,comment,ipv4addr,ttl,use_ttl");
  assert.equal(result.cleanup, "passed");
  await assert.rejects(runLab({ env, mode: "recover", profile: "standard",
    manifest, transport: () => assert.fail() }), { code: "PROFILE_MISMATCH" });
  manifest.entries.push({ type: "record:host", name: "host.wapi-qa-fixture123.invalid" });
  await assert.rejects(runLab({ env, mode: "recover", manifest,
    transport: () => assert.fail() }), { code: "INVALID_MANIFEST" });
});

test("canary update verifies readback and final disabled zone", async () => {
  for (const fault of ["readback", "zone"]) {
    const f = canaryFixture();
    let updated = false;
    const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
      transport: async (route, method, data) => {
        const r = await f.transport(route, method, data);
        if (method === "PUT") updated = true;
        if (updated && method === "GET" && route.includes(fault === "zone" ? "/zone_auth/" : "/record:a/")) {
          const value = JSON.parse(r.body);
          r.body = JSON.stringify({ ...value, ...(fault === "zone" ?
            { disable: false } : { ipv4addr: "192.0.2.10" }) });
        }
        return r;
      } });
    assert.equal(result.status, "failed");
    assert.equal(result.reason, fault === "zone" ? "ZONE_NOT_DISABLED" : "UPDATE_MISMATCH");
  }
});

test("canary ownership check immediately before update prevents PUT", async () => {
  const f = canaryFixture();
  let reads = 0;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: async (route, method, data) => {
      const r = await f.transport(route, method, data);
      if (method === "GET" && route.includes("/record:a/") && ++reads === 2)
        r.body = JSON.stringify({ ...JSON.parse(r.body), comment: "not-owned" });
      return r;
    } });
  assert.equal(result.reason, "OWNERSHIP_MISMATCH");
  assert.equal(f.calls.filter(c => c.method === "PUT").length, 0);
});

for (const ttl of [false, true])
for (const fault of ["lost", "malformed", "moved-lost", "moved-malformed", "delayed", "foreign-ref", "missing-ref"]) {
  test(`canary ${ttl ? "TTL" : "IPv4"} ${fault} PUT preserves uncertainty and parent through recovery`, async () => {
    const f = canaryFixture({ moveRefs: fault.startsWith("moved") });
    let manifest, pending, puts = 0, knownRef;
    const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
      transport: async (route, method, data) => {
        if (method !== "PUT") return f.transport(route, method, data);
        if (ttl && !Object.hasOwn(data, "ttl")) return f.transport(route, method, data);
        puts++;
        knownRef = route.split(`/wapi/${VERSION}/`)[1].split("?")[0];
        if (fault === "delayed") {
          // Completion after the initial cleanup's absence check must not certify resolution.
          const original = structuredClone(f.objects.get(knownRef));
          pending = () => f.objects.set(knownRef, { ...original, ...data });
        } else {
          await f.transport(route, method, data);
        }
        if (fault === "missing-ref")
          return { statusCode: 200, body: JSON.stringify("record:a/missing") };
        if (fault === "foreign-ref") {
          f.objects.set("record:a/foreign", { _ref: "record:a/foreign",
            name: "other.invalid", view: "default", comment: "other-owner" });
          return { statusCode: 200, body: JSON.stringify("record:a/foreign") };
        }
        if (fault.includes("malformed")) return { statusCode: 200, body: "{}" };
        throw Object.assign(new Error(), { code: "TIMEOUT" });
      }, persist: async m => { manifest = structuredClone(m); } });
    const protectedParent = r => {
      assert.equal(r.status, "failed");
      assert.equal(r.cleanup, "failed");
      assert.equal(r.disposition, "human-reconciliation-required");
      assert.ok(r.checks.some(c => c.reason === "CHILD_MUTATION_UNRESOLVED"));
      assert.equal(f.calls.filter(c => c.method === "DELETE" &&
        c.endpoint.startsWith("zone_auth/")).length, 0);
      assert.equal(manifest.entries[1].unresolved, true);
    };
    assert.equal(puts, 1);
    protectedParent(result);
    if (fault === "foreign-ref") {
      assert.equal(manifest.entries[1].ref, knownRef);
      assert.ok(f.objects.has("record:a/foreign"));
      assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint === "record:a/foreign").length, 0);
    }
    if (pending) pending();
    const start = f.calls.length;
    protectedParent(await runLab({ env, mode: "recover", manifest, transport: f.transport,
      persist: async m => { manifest = structuredClone(m); } }));
    assert.equal(f.calls.slice(start).filter(c => c.method === "PUT").length, 0);
  });
}

for (const ttl of [false, true])
test(`canary ${ttl ? "TTL" : "IPv4"} definite PUT rejection fails validation without unresolved mutation`, async () => {
  const f = canaryFixture();
  let manifest, puts = 0;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: async (route, method, data) => {
      if (method === "PUT" && (!ttl || Object.hasOwn(data, "ttl"))) {
        puts++; return { statusCode: 400, body: "{}" };
      }
      return f.transport(route, method, data);
    }, persist: async m => { manifest = structuredClone(m); } });
  assert.equal(puts, 1);
  assert.equal(result.status, "failed");
  assert.equal(result.reason, "HTTP_ERROR");
  assert.equal(result.cleanup, "passed");
  assert.ok(manifest.entries.every(e => !e.unresolved));
});

test("canary verified changed PUT reference becomes cleanup authority", async () => {
  const f = canaryFixture({ moveRefs: true });
  let manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: f.transport, persist: async m => { manifest = structuredClone(m); } });
  assert.equal(result.status, "passed");
  assert.equal(f.calls.filter(c => c.method === "PUT").length, 6);
  assert.equal(manifest.entries[1].ref, "record:a/ref4");
  assert.equal(manifest.entries[2].ref, "record:aaaa/ref6");
  assert.equal(manifest.entries[3].ref, "record:cname/ref8");
  assert.equal(manifest.entries[4].ref, "record:mx/ref10");
  assert.equal(manifest.entries[5].ref, "record:txt/ref12");
  for (const call of f.calls.filter(c => c.endpoint.startsWith("record:txt") && c.method === "GET"))
    assert.equal(call.params._return_fields, "name,view,comment,text");
  for (const call of f.calls.filter(c => c.endpoint.startsWith("record:mx") && c.method === "GET"))
    assert.equal(call.params._return_fields, "name,view,comment,mail_exchanger,preference");
  assert.equal(f.objects.size, 0);
});

for (const ttl of [false, true])
for (const point of ["before", "after"]) {
  test(`canary ${point} ${ttl ? "TTL" : "IPv4"} PUT publication failure is fail closed`, async () => {
    const f = canaryFixture();
    let manifest, failed = false;
    const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
      transport: f.transport, persist: async (m, r) => {
        const child = m.entries[1];
        const puts = f.calls.filter(c => c.method === "PUT").length;
        if (!failed && child?.ref && r.cleanup === "not-needed" &&
            (point === "before" ? child.unresolved && puts === Number(ttl) :
              !child.unresolved && puts === Number(ttl) + 1)) {
          failed = true;
          throw new Error("publication fault");
        }
        manifest = structuredClone(m);
      } });
    assert.equal(failed, true);
    assert.equal(f.calls.filter(c => c.method === "PUT").length, Number(ttl) + (point === "before" ? 0 : 1));
    if (ttl && point === "before")
      assert.equal(f.calls.filter(c => c.method === "PUT" && Object.hasOwn(c.data, "ttl")).length, 0);
    assert.equal(result.status, "failed");
    assert.equal(manifest.entries[1].unresolved, true);
    assert.equal(result.disposition, "human-reconciliation-required");
  });
}

test("canary PUT validation success cannot override cleanup failure", async () => {
  const f = canaryFixture({ cleanupFailure: true });
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: f.transport });
  assert.equal(f.calls.filter(c => c.method === "PUT").length, 6);
  assert.equal(result.status, "failed");
  assert.equal(result.cleanup, "failed");
});

test("canary historical and updated manifests recover without PUT", async () => {
  for (const count of [2, 3, 4, 5, 6]) {
    const updated = count > 2;
    const f = canaryFixture();
    const manifest = { ...context("fixture123"), profile: "canary", view: "default",
      entries: [
        { type: "zone_auth", name: "wapi-qa-fixture123.invalid", ref: "zone_auth/historical" },
        { type: "record:a", name: "alpha.wapi-qa-fixture123.invalid", ref: "record:a/historical" }
      ] };
    if (updated) manifest.entries.push({ type: "record:aaaa",
      name: "beta.wapi-qa-fixture123.invalid", ref: "record:aaaa/historical" });
    if (count >= 4) manifest.entries.push({ type: "record:cname",
      name: "gamma.wapi-qa-fixture123.invalid", ref: "record:cname/historical" });
    if (count >= 5) manifest.entries.push({ type: "record:mx",
      name: "delta.wapi-qa-fixture123.invalid", ref: "record:mx/historical" });
    if (count === 6) manifest.entries.push({ type: "record:txt",
      name: "epsilon.wapi-qa-fixture123.invalid", ref: "record:txt/historical" });
    for (const e of manifest.entries)
      f.objects.set(e.ref, { _ref: e.ref, view: manifest.view, comment: manifest.owner,
        ...(e.type === "zone_auth" ? { fqdn: e.name, disable: true } :
          { name: e.name, ...(e.type === "record:txt" ? { text: "wapi-owned-canary-v2" } : e.type === "record:mx" ? { mail_exchanger: "alpha.wapi-qa-fixture123.invalid", preference: 20 } : e.type === "record:cname" ? { canonical: "beta.wapi-qa-fixture123.invalid" } : e.type === "record:aaaa" ? { ipv6addr: "2001:db8::11" } :
            { ipv4addr: updated ? "192.0.2.11" : "192.0.2.10" }) }) });
    const result = await runLab({ env, mode: "recover", manifest, transport: f.transport });
    assert.equal(result.status, "passed");
    assert.equal(f.calls.filter(c => c.method === "PUT").length, 0);
    for (const entry of manifest.entries)
      assert.ok(f.calls.some(c => c.method === "DELETE" && c.endpoint === entry.ref));
    if (count >= 5) {
      const deleted = f.calls.filter(c => c.method === "DELETE").map(c => c.endpoint);
      assert.ok(deleted.includes("record:cname/historical"));
      assert.ok(deleted.includes("record:mx/historical"));
      if (count === 6) assert.ok(deleted.includes("record:txt/historical"));
    }
    assert.equal(f.objects.size, 0);
  }
});

for (const type of ["record:mx", "record:txt"])
for (const lostPut of [false, true])
test(`canary native ${type} fixture isolates same-suffix TXT/MX/CNAME through read/update/delete and lost PUT=${lostPut}`, async () => {
  const f = fixture({ canary: true, lostPut });
  const cname = { _ref: "record:cname/shared", name: "gamma.fixture.invalid",
    canonical: "beta.fixture.invalid", view: "default", comment: "cname-owner" };
  const mx = { _ref: "record:mx/shared", name: "delta.fixture.invalid",
    mail_exchanger: "alpha.fixture.invalid", preference: 10, view: "default", comment: "mx-owner" };
  const txt = { _ref: "record:txt/shared", name: "epsilon.fixture.invalid",
    text: "wapi-owned-canary-v1", view: "default", comment: "txt-owner" };
  const records = [cname, mx, txt];
  for (const value of records) f.objects.set(value._ref, structuredClone(value));
  const target = type === "record:mx" ? mx : txt;
  const changes = type === "record:mx" ? { preference: 20 } : { text: "wapi-owned-canary-v2" };
  const untouched = () => {
    for (const value of records.filter(v => v !== target))
      assert.deepEqual(f.objects.get(value._ref), value);
  };
  const route = `/wapi/${VERSION}/${target._ref}`;
  assert.deepEqual(JSON.parse((await f.transport(route, "GET")).body), target);
  untouched();
  if (lostPut) await assert.rejects(f.transport(route, "PUT", changes), { code: "TIMEOUT" });
  else await f.transport(route, "PUT", changes);
  const updated = { ...target, ...changes };
  untouched();
  assert.deepEqual(f.objects.get(target._ref), updated);
  assert.deepEqual(JSON.parse((await f.transport(route, "GET")).body), updated);
  assert.equal((await f.transport(route, "DELETE")).statusCode, 200);
  assert.equal(f.objects.has(target._ref), false);
  untouched();
  assert.deepEqual(JSON.parse((await f.transport(`/wapi/${VERSION}/${cname._ref}`, "GET")).body), cname);
});

test("canary fixture opt-in leaves default and copy schemas and MX admission unchanged", async () => {
  for (const copy of [false, true]) {
    const f = fixture({ copy });
    const schema = JSON.parse((await f.transport(`/wapi/${VERSION}/`, "GET")).body);
    assert.deepEqual(schema.supported_objects, copy ? copyTypes : types);
    for (const type of ["record:mx", "record:txt"])
    for (const endpoint of [type, `${type}/shared`])
      await assert.rejects(f.transport(`/wapi/${VERSION}/${endpoint}`, "GET"),
        new RegExp(`forbidden route ${type}`));
    assert.equal(f.objects.size, 0);
  }
});

test("canary raw fixture records native MX payload, route and reference without translation", async () => {
  const f = fixture({ canary: true });
  const schema = JSON.parse((await f.transport(`/wapi/${VERSION}/`, "GET")).body);
  assert.deepEqual(schema.supported_objects, [...types, "record:aaaa", "record:cname", "record:mx", "record:txt"]);
  const data = { name: "delta.fixture.invalid", mail_exchanger: "alpha.fixture.invalid",
    preference: 10, view: "default", comment: "mx-owner" };
  const route = `/wapi/${VERSION}/record:mx`;
  const ref = JSON.parse((await f.transport(route, "POST", data)).body);
  assert.equal(ref, "record:mx/ref1");
  assert.deepEqual(f.calls[1], { endpoint: "record:mx", method: "POST", data, params: {} });
  assert.deepEqual(f.objects.get(ref), { ...data, _ref: ref, uuid: "fixture" });
  await f.transport(`/wapi/${VERSION}/${ref}`, "PUT", { preference: 20 });
  assert.equal(f.objects.get(ref).preference, 20);
  assert.equal(typeof f.objects.get(ref).preference, "number");
  assert.equal(f.objects.get(ref).mail_exchanger, data.mail_exchanger);
  assert.ok(f.calls.slice(1).every(c => c.endpoint.startsWith("record:mx")));
});

for (const outcome of ["lost", "malformed", "absent"]) {
  test(`canary ${outcome} mutation stays unresolved through cleanup and recovery`, async () => {
    const f = canaryFixture();
    let manifest, posts = 0;
    const transport = async (route, method, data) => {
      if (method === "POST") {
        posts++;
        if (outcome !== "absent") await f.transport(route, method, data);
        if (outcome === "malformed") return { statusCode: 201, body: "{}" };
        throw Object.assign(new Error(), { code: "TIMEOUT" });
      }
      return f.transport(route, method, data);
    };
    const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
      transport, persist: async m => { manifest = structuredClone(m); } });
    assert.equal(posts, 1);
    assert.equal(result.status, "failed");
    assert.equal(result.disposition, "human-reconciliation-required");
    assert.equal(manifest.entries[0].unresolved, true);
    const recovery = await runLab({ env, mode: "recover", manifest, transport: f.transport });
    assert.equal(recovery.status, "failed");
    assert.equal(recovery.disposition, "human-reconciliation-required");
  });
}

test("canary delayed completion is not certified absent and later recovery owns cleanup", async () => {
  const f = canaryFixture();
  let pending, manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: async (route, method, data) => {
      if (method === "POST") {
        pending = () => f.transport(route, method, data);
        throw Object.assign(new Error(), { code: "TIMEOUT" });
      }
      return f.transport(route, method, data);
    }, persist: async m => { manifest = structuredClone(m); } });
  assert.equal(result.cleanup, "unresolved");
  await pending();
  const recovered = await runLab({ env, mode: "recover", manifest, transport: f.transport });
  assert.equal(recovered.cleanup, "unresolved");
  assert.ok(f.calls.some(c => c.method === "DELETE"));
  assert.equal(manifest.entries[0].unresolved, true);
});

test("canary response publication failure stops writes, preserves unresolved authority", async () => {
  const f = canaryFixture();
  let failed = false, manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: f.transport, persist: async m => {
      if (!failed && m.entries[0]?.ref && !m.entries[0].unresolved) {
        failed = true;
        throw new Error("publication failed");
      }
      manifest = structuredClone(m);
    } });
  assert.equal(f.calls.filter(c => c.method === "POST").length, 1);
  assert.equal(result.cleanup, "unresolved");
  assert.equal(manifest.entries[0].unresolved, true);
  assert.ok(f.calls.some(c => c.method === "DELETE"));
});

test("canary unpublished create intent never grants partial cleanup authority", async () => {
  const f = canaryFixture();
  let failed = false;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: f.transport, persist: async m => {
      if (!failed && m.entries.length) { failed = true; throw new Error("intent failed"); }
    } });
  assert.equal(result.status, "failed");
  assert.equal(result.cleanup, "failed");
  assert.equal(f.calls.filter(c => ["POST", "DELETE"].includes(c.method)).length, 0);
});

test("canary cleanup journal failure does not suppress already-authorized owned DELETE", async () => {
  const f = canaryFixture();
  let failed = false;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: f.transport, persist: async (m, r) => {
      if (!failed && r.cleanup === "passed" && m.entries.some(e => e.unresolved)) {
        failed = true;
        throw new Error("cleanup journal failed");
      }
    } });
  assert.equal(result.cleanup, "failed");
  assert.equal(result.status, "failed");
  assert.equal(result.disposition, "human-reconciliation-required");
  assert.equal(f.calls.filter(c => c.method === "DELETE").length, 6);
});

for (const outcome of ["late-child-create", "lost-child-delete"]) {
  test(`canary ${outcome} preserves parent through absence and recovery`, async () => {
    const f = canaryFixture();
    let pending, manifest, resultSnapshot;
    const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
      transport: async (route, method, data) => {
        const child = route.includes("/record:a");
        if (child && method === "POST" && outcome === "late-child-create") {
          pending = () => f.transport(route, method, data);
          throw Object.assign(new Error(), { code: "TIMEOUT" });
        }
        const response = await f.transport(route, method, data);
        if (child && method === "DELETE" && outcome === "lost-child-delete")
          throw Object.assign(new Error(), { code: "TIMEOUT" });
        return response;
      },
      persist: async (m, r) => {
        manifest = structuredClone(m);
        resultSnapshot = structuredClone(r);
      } });
    const assertProtected = value => {
      assert.equal(value.status, "failed");
      assert.equal(value.cleanup, "failed");
      assert.equal(value.disposition, "human-reconciliation-required");
      assert.ok(value.checks.some(c => c.type === "zone_auth" &&
        c.reason === "CHILD_MUTATION_UNRESOLVED"));
      assert.equal(f.calls.filter(c => c.method === "DELETE" &&
        c.endpoint.startsWith("zone_auth/")).length, 0);
    };
    assertProtected(result);
    assertProtected(resultSnapshot);
    assert.equal(manifest.entries.find(e => e.type === "record:a").unresolved, true);
    // Initial absence must preserve the zone even before the delayed POST commits.
    const absentRecovery = await runLab({ env, mode: "recover", manifest, transport: f.transport });
    assertProtected(absentRecovery);
    if (pending) await pending();
    const recovery = await runLab({ env, mode: "recover", manifest, transport: f.transport,
      persist: async m => { manifest = structuredClone(m); } });
    assertProtected(recovery);
    assert.equal(manifest.entries.find(e => e.type === "record:a").unresolved, true);
  });
}

for (const fault of ["missing-ttl", "wrong-ttl", "false-flag", "missing-flag"]) {
  test(`canary paired TTL API readback rejects ${fault}`, async () => {
    const f = canaryFixture();
    let paired = false, readbacks = 0;
    const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
      transport: async (route, method, data) => {
        const r = await f.transport(route, method, data);
        if (method === "PUT" && Object.hasOwn(data, "ttl")) paired = true;
        if (paired && method === "GET" && route.includes("/record:a/")) {
          readbacks++;
          const value = JSON.parse(r.body);
          if (fault === "missing-ttl") delete value.ttl;
          if (fault === "wrong-ttl") value.ttl = 301;
          if (fault === "false-flag") value.use_ttl = false;
          if (fault === "missing-flag") delete value.use_ttl;
          r.body = JSON.stringify(value);
        }
        return r;
      } });
    assert.ok(readbacks > 0);
    assert.equal(result.status, "failed");
    assert.equal(result.reason, "UPDATE_MISMATCH");
    assert.equal(f.calls.filter(c => c.method === "PUT").length, 2);
  });
}

test("canary ownership check before paired TTL prevents second PUT", async () => {
  const f = canaryFixture();
  let reads = 0;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: async (route, method, data) => {
      const r = await f.transport(route, method, data);
      if (method === "GET" && route.includes("/record:a/") && ++reads === 4)
        r.body = JSON.stringify({ ...JSON.parse(r.body), comment: "not-owned" });
      return r;
    } });
  assert.equal(result.reason, "OWNERSHIP_MISMATCH");
  assert.deepEqual(f.calls.filter(c => c.method === "PUT").map(c => c.data),
    [{ ipv4addr: "192.0.2.11" }]);
});

test("canary missing AAAA root capability performs zero writes", async () => {
  const f = fixture();
  const result = await runLab({ env, mode: "run", profile: "canary",
    runId: "fixture123", transport: f.transport });
  assert.equal(result.reason, "UNSUPPORTED_PREREQUISITE");
  assert.equal(f.calls.filter(c => c.method !== "GET").length, 0);
});

for (const type of ["record:cname", "record:mx", "record:txt"])
test(`canary missing ${type} root capability performs zero writes`, async () => {
  const f = canaryFixture({ omitCanaryType: type });
  const result = await runLab({ env, mode: "run", profile: "canary",
    runId: "fixture123", transport: f.transport });
  assert.equal(result.reason, "UNSUPPORTED_PREREQUISITE");
  assert.equal(f.calls.filter(c => c.method !== "GET").length, 0);
});

for (const type of ["record:cname", "record:mx", "record:txt"])
test(`canary ${type} ownership immediately before update prevents PUT`, async () => {
  const f = canaryFixture();
  let reads = 0;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: async (route, method, data) => {
      const r = await f.transport(route, method, data);
      if (method === "GET" && route.includes(`/${type}/`) && ++reads === 2)
        r.body = JSON.stringify({ ...JSON.parse(r.body), comment: "foreign" });
      return r;
    } });
  assert.equal(result.reason, "OWNERSHIP_MISMATCH");
  assert.equal(f.calls.filter(c => c.method === "PUT" && c.endpoint.startsWith(type)).length, 0);
});

for (const type of ["record:aaaa", "record:cname", "record:mx", "record:txt", "record:srv"])
for (const operation of ["create", "update", "delete"])
for (const fault of ["lost", "malformed", "delayed"]) {
  test(`canary ${type === "record:aaaa" ? "AAAA" : type === "record:cname" ? "CNAME" : type === "record:mx" ? "MX" : type === "record:txt" ? "TXT" : "SRV"} ${operation} ${fault} doubt protects parent through recovery`, async () => {
    const f = canaryFixture({ canaryCase: type === "record:srv" ? "srv" : undefined });
    let manifest, pending, triggered = false;
    const targetMethod = { create: "POST", update: "PUT", delete: "DELETE" }[operation];
    const result = await runLab({ env, mode: "run", profile: "canary", ...(type === "record:srv" ? { canaryCase: "srv" } : {}), runId: "fixture123",
      transport: async (route, method, data) => {
        if (!triggered && route.includes(`/${type}`) && method === targetMethod) {
          triggered = true;
          if (fault === "delayed") {
            const ref = route.split(`/wapi/${VERSION}/`)[1].split("?")[0];
            const original = structuredClone(f.objects.get(ref));
            pending = operation === "update" ? async () =>
              f.objects.set(ref, { ...original, ...data }) : () => f.transport(route, method, data);
            throw Object.assign(new Error(), { code: "TIMEOUT" });
          }
          const r = await f.transport(route, method, data);
          if (fault === "malformed") return { statusCode: r.statusCode, body: "{" };
          throw Object.assign(new Error(), { code: "TIMEOUT" });
        }
        return f.transport(route, method, data);
      }, persist: async m => { manifest = structuredClone(m); } });
    assert.equal(triggered, true);
    const protectedParent = value => {
      assert.equal(value.status, "failed");
      assert.equal(value.disposition, "human-reconciliation-required");
      assert.equal(manifest.entries.find(e => e.type === type).unresolved, true);
      assert.equal(f.calls.filter(c => c.method === "DELETE" &&
        c.endpoint.startsWith("zone_auth/")).length, 0);
    };
    protectedParent(result);
    if (pending) await pending();
    const start = f.calls.length;
    protectedParent(await runLab({ env, mode: "recover", manifest, transport: f.transport,
      persist: async m => { manifest = structuredClone(m); } }));
    assert.equal(f.calls.slice(start).filter(c => c.method === "PUT").length, 0);
  });
}

for (const type of ["record:aaaa", "record:cname", "record:mx", "record:txt", "record:srv"])
for (const operation of ["create", "update"])
for (const fault of ["mismatch", "foreign-owner", "foreign-ref"]) {
  test(`canary ${type === "record:aaaa" ? "AAAA" : type === "record:cname" ? "CNAME" : type === "record:mx" ? "MX" : type === "record:txt" ? "TXT" : "SRV"} ${operation} rejects ${fault}`, async () => {
    const f = canaryFixture({ canaryCase: type === "record:srv" ? "srv" : undefined });
    let active = false;
    const result = await runLab({ env, mode: "run", profile: "canary", ...(type === "record:srv" ? { canaryCase: "srv" } : {}), runId: "fixture123",
      transport: async (route, method, data) => {
        const r = await f.transport(route, method, data);
        if (route.includes(`/${type}`) && method === (operation === "create" ? "POST" : "PUT")) {
          active = true;
          if (fault === "foreign-ref") {
            f.objects.set(`${type}/foreign`, { _ref: `${type}/foreign`,
              name: "foreign.invalid", view: "default", comment: "foreign" });
            return { statusCode: r.statusCode, body: JSON.stringify(`${type}/foreign`) };
          }
        }
        if (active && route.includes(`/${type}/`) && method === "GET" && fault !== "foreign-ref")
          r.body = JSON.stringify({ ...JSON.parse(r.body), ...(fault === "mismatch" ?
            (type === "record:aaaa" ? { ipv6addr: "2001:db8::99" } : type === "record:cname" ? { canonical: "wrong.invalid" } : type === "record:mx" ? { preference: 99 } : type === "record:txt" ? { text: "wrong" } : { port: 99 }) : { comment: "foreign" }) });
        return r;
      } });
    assert.equal(result.status, "failed");
    assert.equal(result.reason, fault === "mismatch" ?
      (operation === "create" ? "CREATE_MISMATCH" : "UPDATE_MISMATCH") : "OWNERSHIP_MISMATCH");
    assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint === `${type}/foreign`).length, 0);
  });
}

for (const type of ["record:aaaa", "record:cname", "record:mx", "record:txt", "record:srv"])
for (const operation of ["create", "update"])
for (const point of ["before", "after"]) {
  test(`canary ${type === "record:aaaa" ? "AAAA" : type === "record:cname" ? "CNAME" : type === "record:mx" ? "MX" : type === "record:txt" ? "TXT" : "SRV"} ${operation} ${point} publication failure is fail closed`, async () => {
    const f = canaryFixture({ canaryCase: type === "record:srv" ? "srv" : undefined });
    let failed = false, manifest;
    const method = operation === "create" ? "POST" : "PUT";
    const result = await runLab({ env, mode: "run", profile: "canary", ...(type === "record:srv" ? { canaryCase: "srv" } : {}), runId: "fixture123",
      transport: f.transport, persist: async m => {
        const child = m.entries.find(e => e.type === type);
        const sent = f.calls.filter(c => c.endpoint.startsWith(type) && c.method === method).length;
        if (!failed && child && (operation === "create" || child.ref) &&
            (point === "before" ? child.unresolved && sent === 0 : !child.unresolved && sent === 1)) {
          failed = true;
          throw new Error("publication fault");
        }
        manifest = structuredClone(m);
      } });
    assert.equal(failed, true);
    assert.equal(result.status, "failed");
    assert.equal(f.calls.filter(c => c.endpoint.startsWith(type) &&
      c.method === method).length, point === "before" ? 0 : 1);
    if (operation === "update" || point === "after") {
      assert.equal(manifest.entries.find(e => e.type === type).unresolved, true);
      assert.equal(f.calls.filter(c => c.method === "DELETE" &&
        c.endpoint.startsWith("zone_auth/")).length, 0);
      const start = f.calls.length;
      const recovered = await runLab({ env, mode: "recover", manifest, transport: f.transport });
      assert.equal(recovered.status, "failed");
      assert.equal(recovered.disposition, "human-reconciliation-required");
      assert.equal(f.calls.slice(start).filter(c => c.method === "PUT").length, 0);
      assert.equal(f.calls.filter(c => c.method === "DELETE" &&
        c.endpoint.startsWith("zone_auth/")).length, 0);
    }
  });
}

for (const type of ["record:mx", "record:txt"])
test(`canary ${type} missing returned update reference protects parent through recovery`, async () => {
  const f = canaryFixture();
  let manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", runId: "fixture123",
    transport: async (route, method, data) => {
      const r = await f.transport(route, method, data);
      return method === "PUT" && route.includes(`/${type}/`) ?
        { statusCode: 200, body: JSON.stringify(`${type}/missing`) } : r;
    }, persist: async m => { manifest = structuredClone(m); } });
  assert.equal(result.reason, "AMBIGUOUS_UPDATE");
  assert.equal(manifest.entries.find(e => e.type === type).unresolved, true);
  const start = f.calls.length;
  const recovered = await runLab({ env, mode: "recover", manifest, transport: f.transport });
  assert.equal(recovered.disposition, "human-reconciliation-required");
  assert.equal(f.calls.slice(start).filter(c => c.method === "PUT").length, 0);
  assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
});

for (const type of ["record:mx", "record:txt"])
test(`canary ${type} recovery reconciliation uses exact projection without PUT`, async () => {
  const f = canaryFixture();
  const manifest = { ...context("fixture123"), profile: "canary", view: "default",
    entries: [{ type, name: `${type === "record:mx" ? "delta" : "epsilon"}.wapi-qa-fixture123.invalid`, ref: `${type}/stale` }] };
  f.objects.set(`${type}/current`, { _ref: `${type}/current`,
    name: manifest.entries[0].name, view: "default", comment: manifest.owner,
    ...(type === "record:mx" ? { mail_exchanger: "alpha.wapi-qa-fixture123.invalid", preference: 20 } :
      { text: "wapi-owned-canary-v2" }) });
  const result = await runLab({ env, mode: "recover", manifest, transport: f.transport });
  assert.equal(result.status, "passed");
  assert.ok(f.calls.some(c => c.endpoint === `${type}/stale`));
  assert.ok(f.calls.some(c => c.endpoint === `${type}/current` && c.method === "GET"));
  for (const call of f.calls.filter(c => c.endpoint.startsWith(type) && c.method === "GET"))
    assert.equal(call.params._return_fields, type === "record:mx" ?
      "name,view,comment,mail_exchanger,preference" : "name,view,comment,text");
  assert.equal(f.calls.filter(c => c.method === "PUT").length, 0);
});

for (const type of ["record:mx", "record:txt"])
for (const scenario of ["standard", "authoritative-copy", "rpz-copy"])
test(`canary ${type} authority is not admitted to ${scenario}`, async () => {
  const manifest = { ...context("fixture123"), view: "default", scenario,
    entries: [{ type, name: `${type === "record:mx" ? "delta" : "epsilon"}.wapi-qa-fixture123.invalid`, ref: `${type}/foreign` }] };
  await assert.rejects(runLab({ env, mode: "recover", manifest,
    transport: () => assert.fail("MX must never reach non-canary transport") }),
  { code: "INVALID_MANIFEST" });
});

test("canary SRV exact lifecycle publishes case from empty intent and preserves payloads", async () => {
  const f = canaryFixture({ canaryCase: "srv" });
  const snapshots = [];
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "srv",
    runId: "fixture123", transport: f.transport, persist: async m => snapshots.push(structuredClone(m)) });
  assert.equal(result.status, "passed");
  assert.equal(result.audit.length, 25);
  assert.equal(result.audit.filter(c => c.phase === "validation").length, 16);
  assert.equal(result.audit.filter(c => c.phase === "cleanup").length, 9);
  assert.equal(snapshots[0].entries.length, 0);
  assert.ok(snapshots.every(m => m.canaryCase === "srv"));
  const auth = "wapi-qa-fixture123.invalid";
  assert.deepEqual(snapshots.at(-1).entries.map(e => `${e.type}|${e.name}`),
    [`zone_auth|${auth}`, `record:a|alpha.${auth}`, `record:srv|_wapi._tcp.service.${auth}`]);
  const posts = f.calls.filter(c => c.method === "POST");
  assert.deepEqual(posts.map(c => c.endpoint), ["zone_auth", "record:a", "record:srv"]);
  assert.equal(posts[0].data.disable, true);
  assert.deepEqual(posts[2].data, { name: `_wapi._tcp.service.${auth}`, view: "default",
    comment: snapshots[0].owner, target: `alpha.${auth}`, port: 8443, priority: 10, weight: 20 });
  assert.deepEqual(f.calls.filter(c => c.method === "PUT").map(c => c.data), [{ port: 9443 }]);
  assert.deepEqual(f.calls.filter(c => c.method === "DELETE").map(c => c.endpoint.split("/")[0]),
    ["record:srv", "record:a", "zone_auth"]);
  for (const call of f.calls.filter(c => c.endpoint.startsWith("record:srv") && c.method === "GET"))
    assert.equal(call.params._return_fields, "name,view,comment,target,port,priority,weight");
  const plan = await runLab({ env, profile: "canary", canaryCase: "srv" });
  assert.deepEqual(plan.plan[1].methods, ["POST", "GET", "DELETE"]);
});

test("canary SRV pure case gates reject null, unknown and cross-case authority", async () => {
  for (const canaryCase of [null, "unknown"])
    await assert.rejects(runLab({ env, profile: "canary", canaryCase,
      transport: () => assert.fail() }), { code: "INVALID_CANARY_CASE" });
  for (const options of [{}, { profile: "standard" }, { profile: "canary", scenario: "rpz-copy" }])
    await assert.rejects(runLab({ env, ...options, canaryCase: "srv",
      transport: () => assert.fail() }));
  const base = { ...context("fixture123"), profile: "canary", view: "default", entries: [] };
  await assert.rejects(runLab({ env, mode: "recover", canaryCase: "srv", manifest: base,
    transport: () => assert.fail() }), { code: "CANARY_CASE_MISMATCH" });
  for (const entries of [
    [{ type: "record:txt", name: "epsilon.wapi-qa-fixture123.invalid" }],
    [{ type: "record:srv", name: "_other._tcp.service.wapi-qa-fixture123.invalid" }],
    Array(2).fill({ type: "record:srv", name: "_wapi._tcp.service.wapi-qa-fixture123.invalid" })
  ]) await assert.rejects(runLab({ env, mode: "recover", manifest: { ...base, canaryCase: "srv", entries },
    transport: () => assert.fail() }), { code: "INVALID_MANIFEST" });
});

test("canary SRV CLI invalid case gates precede filesystem and runner", async () => {
  const seam = { get outputRoot() { assert.fail("filesystem accessed"); } };
  for (const args of [
    ["--run", "--canary-case=srv"], ["--run", "--profile=standard", "--canary-case=srv"],
    ["--copy-run", "--profile=canary", "--canary-case=srv"],
    ["--run", "--profile=canary", "--canary-case=null"],
    ["--run", "--profile=canary", "--canary-case=srv", "--canary-case=srv"]
  ]) await assert.rejects(main(args, env, seam), { code: "INVALID_CANARY_CASE" });
});

test("canary SRV missing root capability performs zero writes", async () => {
  const f = canaryFixture({ canaryCase: "srv", omitCanaryType: "record:srv" });
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "srv",
    runId: "fixture123", transport: f.transport });
  assert.equal(result.reason, "UNSUPPORTED_PREREQUISITE");
  assert.equal(f.calls.filter(c => c.method !== "GET").length, 0);
  const g = canaryFixture();
  assert.equal(JSON.parse((await g.transport(`/wapi/${VERSION}/`, "GET")).body).supported_objects.includes("record:srv"), false);
  await assert.rejects(g.transport(`/wapi/${VERSION}/record:srv`, "GET"), /forbidden route/);
});

for (const fault of ["target", "priority", "weight", "zone", "foreign-before-put", "missing-ref", "foreign-ref", "delete-reject"])
test(`canary SRV rejects ${fault} and protects nested parent when cleanup fails`, async () => {
  const f = canaryFixture({ canaryCase: "srv" });
  let updated = false, reads = 0, manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "srv", runId: "fixture123",
    transport: async (route, method, data) => {
      if (fault === "delete-reject" && method === "DELETE" && route.includes("/record:srv/"))
        return { statusCode: 500, body: "{}" };
      const r = await f.transport(route, method, data);
      if (method === "PUT") {
        updated = true;
        if (fault === "missing-ref") return { statusCode: 200, body: JSON.stringify("record:srv/missing") };
        if (fault === "foreign-ref") {
          f.objects.set("record:srv/foreign", { _ref: "record:srv/foreign",
            name: "_foreign._tcp.foreign.invalid", view: "default", comment: "foreign" });
          return { statusCode: 200, body: JSON.stringify("record:srv/foreign") };
        }
      }
      if (method === "GET" && route.includes("/record:srv/")) {
        reads++;
        if (fault === "foreign-before-put" && reads === 2)
          r.body = JSON.stringify({ ...JSON.parse(r.body), comment: "foreign" });
        if (updated && ["target", "priority", "weight"].includes(fault))
          r.body = JSON.stringify({ ...JSON.parse(r.body), [fault]: fault === "target" ? "foreign.invalid" : 99 });
      }
      if (fault === "zone" && updated && method === "GET" && route.includes("/zone_auth/"))
        r.body = JSON.stringify({ ...JSON.parse(r.body), disable: false });
      return r;
    }, persist: async m => { manifest = structuredClone(m); } });
  assert.equal(result.status, "failed");
  if (fault === "foreign-before-put") assert.equal(f.calls.filter(c => c.method === "PUT").length, 0);
  if (["delete-reject", "missing-ref", "foreign-ref"].includes(fault)) {
    assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
    if (["delete-reject", "missing-ref", "foreign-ref"].includes(fault)) {
      const recovered = await runLab({ env, mode: "recover", manifest, transport: f.transport });
      assert.equal(recovered.disposition, "human-reconciliation-required");
      assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
      assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint === "record:srv/foreign").length, 0);
    }
  }
});

test("canary SRV verified changed reference and partial recovery never create or update", async () => {
  const f = canaryFixture({ canaryCase: "srv", moveRefs: true });
  let manifest;
  assert.equal((await runLab({ env, mode: "run", profile: "canary", canaryCase: "srv",
    runId: "fixture123", transport: f.transport, persist: async m => { manifest = structuredClone(m); } })).status, "passed");
  assert.equal(manifest.entries[2].ref, "record:srv/ref4");
  const putIndex = f.calls.findIndex(c => c.method === "PUT");
  assert.equal(f.calls[putIndex + 1].endpoint, "record:srv/ref4");
  assert.equal(f.calls[putIndex + 1].method, "GET");
  for (const count of [0, 1, 2, 3]) {
    const g = canaryFixture({ canaryCase: "srv" });
    const partial = { ...manifest, entries: structuredClone(manifest.entries.slice(0, count)) };
    for (const e of partial.entries) g.objects.set(e.ref, { _ref: e.ref, view: partial.view,
      comment: partial.owner, ...(e.type === "zone_auth" ? { fqdn: e.name, disable: true } : { name: e.name }) });
    const recovered = await runLab({ env, mode: "recover", manifest: partial, transport: g.transport });
    assert.equal(recovered.status, "passed");
    assert.equal(g.calls.filter(c => ["POST", "PUT"].includes(c.method)).length, 0);
    for (const e of partial.entries) assert.ok(g.calls.some(c => c.method === "DELETE" && c.endpoint === e.ref));
    assert.equal(partial.canaryCase, "srv");
  }
});

test("canary SRV CLI passes explicit case and rejects recovery mismatch before runner", async t => {
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "srv-cli-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const originalLog = console.log;
  console.log = () => {};
  try {
    await main(["--dry-run", "--profile=canary", "--canary-case=srv"], env,
      { outputRoot: root, runner: async options => {
        assert.equal(options.canaryCase, "srv");
        assert.equal(options.profile, "canary");
        return { status: "dry-run" };
      } });
    await assert.rejects(main(["--recover", "fixture123", "--profile=canary", "--canary-case=srv"],
      { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture },
      { outputRoot: root, readManifest: async () => JSON.stringify({
        ...context("fixture123"), profile: "canary", view: "default" }),
      runner: () => assert.fail("mismatched case must not reach runner") }), { code: "CANARY_CASE_MISMATCH" });
  } finally { console.log = originalLog; }
});

for (const operation of ["POST", "PUT"])
test(`canary SRV definite ${operation} rejection has no unresolved mutation`, async () => {
  const f = canaryFixture({ canaryCase: "srv" });
  let manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "srv",
    runId: "fixture123", transport: (route, method, data) =>
      route.includes("/record:srv") && method === operation ?
        { statusCode: 400, body: "{}" } : f.transport(route, method, data),
    persist: async m => { manifest = structuredClone(m); } });
  assert.equal(result.status, "failed");
  assert.equal(result.reason, "HTTP_ERROR");
  assert.equal(result.cleanup, "passed");
  assert.ok(manifest.entries.every(e => !e.unresolved));
  assert.ok(f.calls.some(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")));
});

test("canary CAA exact disabled create/read/delete lifecycle and publication discriminator", async () => {
  const f = canaryFixture({ canaryCase: "caa" }), snapshots = [];
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "caa",
    runId: "fixture123", transport: f.transport, persist: async m => snapshots.push(structuredClone(m)) });
  assert.equal(result.status, "passed");
  assert.ok(snapshots.every(m => m.canaryCase === "caa"));
  assert.equal(snapshots[0].entries.length, 0);
  const auth = "wapi-qa-fixture123.invalid", owner = snapshots[0].owner;
  assert.deepEqual(snapshots.at(-1).entries.map(e => `${e.type}|${e.name}`),
    [`zone_auth|${auth}`, `record:caa|owner-policy.${auth}`]);
  const posts = f.calls.filter(c => c.method === "POST");
  assert.deepEqual(posts.map(c => c.data), [
    { fqdn: auth, view: "default", comment: owner, disable: true },
    { name: `owner-policy.${auth}`, view: "default", comment: owner,
      ca_flag: 0, ca_tag: "issue", ca_value: ";", disable: true }
  ]);
  assert.ok(f.calls.slice(f.calls.indexOf(posts[0]) + 1, f.calls.indexOf(posts[1]))
    .some(c => c.method === "GET" && c.endpoint.startsWith("zone_auth/")));
  assert.equal(f.calls.filter(c => c.method === "PUT").length, 0);
  for (const call of f.calls.filter(c => c.method === "GET" && c.endpoint.startsWith("record:caa")))
    assert.equal(call.params._return_fields, "name,view,comment,disable,ca_flag,ca_tag,ca_value");
  assert.deepEqual(f.calls.filter(c => c.method === "DELETE").map(c => c.endpoint.split("/")[0]),
    ["record:caa", "zone_auth"]);
  const plan = await runLab({ env, profile: "canary", canaryCase: "caa" });
  assert.deepEqual(plan.plan.map(p => [p.object, p.methods]),
    [["zone_auth", ["POST", "GET", "DELETE"]], ["record:caa", ["POST", "GET", "DELETE"]]]);
  await assert.rejects(f.transport(`/wapi/${VERSION}/record:caa/ref2`, "PUT", { comment: "changed" }), /forbidden route/);
});

for (const type of ["zone_auth", "record:caa"])
for (const value of [false, "true", null, undefined])
test(`canary CAA rejects ${type} disable=${String(value)}`, async () => {
  const f = canaryFixture({ canaryCase: "caa" });
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "caa", runId: "fixture123",
    transport: async (route, method, data) => {
      const r = await f.transport(route, method, data);
      if (method === "GET" && route.includes(`/${type}/`)) {
        const actual = JSON.parse(r.body);
        if (value === undefined) delete actual.disable; else actual.disable = value;
        r.body = JSON.stringify(actual);
      }
      return r;
    } });
  assert.equal(result.status, "failed");
  assert.equal(result.reason, "CREATE_MISMATCH");
  if (type === "zone_auth") assert.equal(f.calls.filter(c => c.method === "POST" && c.endpoint === "record:caa").length, 0);
});

for (const [field, values] of [["ca_flag", [1, "0", null, undefined]],
  ["ca_tag", ["issuewild", null, undefined]], ["ca_value", ["other", null, undefined]]])
for (const value of values)
test(`canary CAA rejects ${field}=${String(value)} on extra owned read`, async () => {
  const f = canaryFixture({ canaryCase: "caa" });
  let reads = 0;
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "caa", runId: "fixture123",
    transport: async (route, method, data) => {
      const r = await f.transport(route, method, data);
      if (method === "GET" && route.includes("/record:caa/") && ++reads === 2) {
        const actual = JSON.parse(r.body);
        if (value === undefined) delete actual[field]; else actual[field] = value;
        r.body = JSON.stringify(actual);
      }
      return r;
    } });
  assert.equal(result.status, "failed");
  assert.equal(result.reason, "CREATE_MISMATCH");
  assert.equal(f.calls.filter(c => c.method === "PUT").length, 0);
});

test("canary CAA missing prerequisites and invalid case authority perform zero HTTP writes", async () => {
  for (const omitType of ["view", "zone_auth", "record:caa"]) {
    const f = canaryFixture({ canaryCase: "caa", omitType });
    const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "caa",
      runId: "fixture123", transport: f.transport });
    assert.equal(result.reason, "UNSUPPORTED_PREREQUISITE");
    assert.equal(f.calls.filter(c => c.method !== "GET").length, 0);
  }
  for (const options of [{}, { profile: "standard" }, { profile: "canary", scenario: "rpz-copy" },
    { profile: "canary", scenario: "authoritative-copy" }])
    await assert.rejects(runLab({ env, canaryCase: "caa", ...options, transport: () => assert.fail() }));
  for (const canaryCase of [null, "other"])
    await assert.rejects(runLab({ env, profile: "canary", canaryCase, transport: () => assert.fail() }),
      { code: "INVALID_CANARY_CASE" });
  const base = { ...context("fixture123"), profile: "canary", canaryCase: "caa", view: "default" };
  for (const entries of [
    [{ type: "record:a", name: "alpha.wapi-qa-fixture123.invalid" }],
    [{ type: "record:srv", name: "_wapi._tcp.service.wapi-qa-fixture123.invalid" }],
    [{ type: "record:caa", name: "foreign.invalid" }],
    [{ type: "record:caa", name: "owner-policy.wapi-qa-fixture123.invalid", ref: "record:a/foreign" }],
    Array(2).fill({ type: "record:caa", name: "owner-policy.wapi-qa-fixture123.invalid" })
  ]) await assert.rejects(runLab({ env, mode: "recover", manifest: { ...base, entries },
    transport: () => assert.fail() }), { code: "INVALID_MANIFEST" });
  for (const canaryCase of ["srv", "caa"]) await assert.rejects(runLab({ env, mode: "recover", canaryCase,
    manifest: { ...base, canaryCase: canaryCase === "srv" ? "caa" : "srv" },
    transport: () => assert.fail() }), { code: "CANARY_CASE_MISMATCH" });
});

for (const selection of [[], [0], [1], [0, 1]])
test(`canary CAA exact partial recovery ${selection.join(",")} only deletes actual owned fixtures`, async () => {
  const f = canaryFixture({ canaryCase: "caa" });
  const manifest = { ...context("fixture123"), profile: "canary", canaryCase: "caa", view: "default",
    entries: selection.map(i => i === 0 ?
      { type: "zone_auth", name: "wapi-qa-fixture123.invalid", ref: "zone_auth/historical" } :
      { type: "record:caa", name: "owner-policy.wapi-qa-fixture123.invalid", ref: "record:caa/historical" }) };
  for (const e of manifest.entries) f.objects.set(e.ref, { _ref: e.ref, view: manifest.view,
    comment: manifest.owner, disable: true, ...(e.type === "zone_auth" ? { fqdn: e.name } :
      { name: e.name, ca_flag: 0, ca_tag: "issue", ca_value: ";" }) });
  const result = await runLab({ env, mode: "recover", manifest, transport: f.transport });
  assert.equal(result.status, "passed");
  assert.equal(f.calls.filter(c => ["POST", "PUT"].includes(c.method)).length, 0);
  for (const e of manifest.entries) assert.ok(f.calls.some(c => c.method === "DELETE" && c.endpoint === e.ref));
  assert.equal(f.objects.size, 0);
});

for (const operation of ["POST", "DELETE"])
for (const fault of ["lost", "malformed", "delayed"])
test(`canary CAA ${operation} ${fault} sticky uncertainty protects actual parent through recovery`, async () => {
  const f = canaryFixture({ canaryCase: "caa" });
  let manifest, pending, triggered = false;
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "caa", runId: "fixture123",
    transport: async (route, method, data) => {
      if (!triggered && route.includes("/record:caa") && method === operation) {
        triggered = true;
        if (fault === "delayed") pending = () => f.transport(route, method, data);
        else await f.transport(route, method, data);
        if (fault === "malformed") return { statusCode: 200, body: "{" };
        throw Object.assign(new Error(), { code: "TIMEOUT" });
      }
      return f.transport(route, method, data);
    }, persist: async m => { manifest = structuredClone(m); } });
  const protectedParent = value => {
    assert.equal(value.status, "failed");
    assert.equal(value.disposition, "human-reconciliation-required");
    assert.equal(manifest.entries.find(e => e.type === "record:caa").unresolved, true);
    assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
  };
  protectedParent(result);
  protectedParent(await runLab({ env, mode: "recover", manifest, transport: f.transport }));
  if (pending) await pending();
  const start = f.calls.length;
  protectedParent(await runLab({ env, mode: "recover", manifest, transport: f.transport }));
  assert.equal(f.calls.slice(start).filter(c => ["POST", "PUT"].includes(c.method)).length, 0);
});

for (const point of ["intent", "before", "after", "cleanup"])
test(`canary CAA ${point} publication failure remains fail closed`, async () => {
  const f = canaryFixture({ canaryCase: "caa" });
  let failed = false, manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "caa", runId: "fixture123",
    transport: f.transport, persist: async (m, r) => {
      const child = m.entries.find(e => e.type === "record:caa");
      const sent = f.calls.filter(c => c.method === "POST" && c.endpoint === "record:caa").length;
      if (!failed && child && (point === "intent" ? !child.unresolved && !child.ref :
        point === "before" ? child.unresolved && sent === 0 :
        point === "after" ? child.ref && !child.unresolved && r.cleanup === "not-needed" :
        child.ref && !child.unresolved && r.cleanup === "passed" &&
          f.calls.some(c => c.method === "DELETE" && c.endpoint.startsWith("record:caa/")))) {
        failed = true;
        throw new Error("publication fault");
      }
      manifest = structuredClone(m);
    } });
  assert.equal(failed, true);
  assert.equal(result.status, "failed");
  assert.equal(f.calls.filter(c => c.method === "PUT").length, 0);
  if (["after", "cleanup"].includes(point)) {
    assert.equal(manifest.entries.find(e => e.type === "record:caa").unresolved, true);
    assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
    const recovered = await runLab({ env, mode: "recover", manifest, transport: f.transport });
    assert.equal(recovered.disposition, "human-reconciliation-required");
    assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
  }
});

test("canary CAA cleanup rejection and stale unresolved reference cannot delete parent", async () => {
  const f = canaryFixture({ canaryCase: "caa" });
  let manifest;
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "caa", runId: "fixture123",
    transport: (route, method, data) => method === "DELETE" && route.includes("/record:caa/") ?
      { statusCode: 500, body: "{}" } : f.transport(route, method, data),
    persist: async m => { manifest = structuredClone(m); } });
  assert.equal(result.status, "failed");
  assert.equal(result.cleanup, "failed");
  const child = manifest.entries.find(e => e.type === "record:caa");
  child.ref = "record:caa/stale";
  for (const absent of [false, true]) {
    if (absent) for (const ref of [...f.objects.keys()]) if (ref.startsWith("record:caa/")) f.objects.delete(ref);
    const start = f.calls.length;
    const recovered = await runLab({ env, mode: "recover", manifest, transport: f.transport });
    assert.equal(recovered.disposition, "human-reconciliation-required");
    assert.equal(f.calls.slice(start).filter(c => ["POST", "PUT"].includes(c.method)).length, 0);
    assert.equal(f.calls.filter(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")).length, 0);
    if (!absent) assert.ok(f.calls.slice(start).some(c => c.method === "DELETE" && c.endpoint === "record:caa/ref2"));
  }
});

test("canary CAA definite create rejection is not retried with another payload", async () => {
  const f = canaryFixture({ canaryCase: "caa" });
  const attempted = [];
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "caa", runId: "fixture123",
    transport: (route, method, data) => {
      if (route.includes("/record:caa") && method === "POST") {
        attempted.push(structuredClone(data));
        return { statusCode: 400, body: "{}" };
      }
      return f.transport(route, method, data);
    } });
  assert.equal(result.status, "failed");
  assert.equal(result.reason, "HTTP_ERROR");
  assert.equal(result.cleanup, "passed");
  assert.equal(attempted.length, 1);
  assert.equal(attempted[0].ca_value, ";");
  assert.equal(attempted[0].disable, true);
  assert.equal(f.calls.filter(c => c.method === "PUT").length, 0);
});

test("canary CAA foreign ownership during cleanup protects actual parent through recovery", async () => {
  const f = canaryFixture({ canaryCase: "caa" });
  let manifest, reads = 0;
  const transport = async (route, method, data) => {
    const r = await f.transport(route, method, data);
    if (method === "GET" && route.includes("/record:caa/") && ++reads >= 3)
      r.body = JSON.stringify({ ...JSON.parse(r.body), comment: "foreign" });
    return r;
  };
  const result = await runLab({ env, mode: "run", profile: "canary", canaryCase: "caa", runId: "fixture123",
    transport, persist: async m => { manifest = structuredClone(m); } });
  assert.equal(result.status, "failed");
  assert.equal(result.cleanup, "failed");
  assert.equal(f.calls.filter(c => c.method === "DELETE").length, 0);
  const recovered = await runLab({ env, mode: "recover", manifest, transport });
  assert.equal(recovered.status, "failed");
  assert.equal(f.calls.filter(c => c.method === "DELETE").length, 0);
});

test("canary CAA CLI closed gates are pure and valid explicit case reaches runner", async t => {
  const seam = { get outputRoot() { assert.fail("filesystem accessed"); } };
  for (const args of [
    ["--run", "--canary-case=caa"], ["--run", "--profile=standard", "--canary-case=caa"],
    ["--copy-run", "--profile=canary", "--canary-case=caa"],
    ["--rpz-copy-run", "--profile=canary", "--canary-case=caa"],
    ["--run", "--profile=canary", "--canary-case=caa", "--canary-case=caa"],
    ["--run", "--profile=canary", "--canary-case=caa", "--canary-case=srv"]
  ]) await assert.rejects(main(args, env, seam), { code: "INVALID_CANARY_CASE" });
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "caa-cli-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const originalLog = console.log;
  console.log = () => {};
  try {
    await main(["--dry-run", "--profile=canary", "--canary-case=caa"], env,
      { outputRoot: root, runner: async options => {
        assert.equal(options.canaryCase, "caa");
        return { status: "dry-run" };
      } });
    await assert.rejects(main(["--recover", "fixture123", "--canary-case=caa"],
      { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture },
      { outputRoot: root, readManifest: async () => JSON.stringify({
        ...context("fixture123"), profile: "canary", canaryCase: "srv", view: "default" }),
      runner: () => assert.fail("mismatched case reached runner") }), { code: "CANARY_CASE_MISMATCH" });
  } finally { console.log = originalLog; }
});

test("canary CAA Python dry-run is result-only and preserves native plan without credentials or child startup", async () => {
  const options = { env, profile: "canary", canaryCase: "caa", runId: "fixture123" };
  const native = await runLab(options);
  const selected = await runLab({ ...options, transportKind: "python" });
  assert.equal(selected.transport, "python");
  const { transport, ...rest } = selected;
  assert.deepEqual(rest, native);
  assert.equal(Object.hasOwn(native, "transport"), false);
  assert.deepEqual(selected.plan.map(p => p.methods),
    [["POST", "GET", "DELETE"], ["POST", "GET", "DELETE"]]);
});

test("canary CAA Python direct selector rejects null, unknown, injection and incompatible contexts before startup", async () => {
  for (const transportKind of [null, "native", "Python", ""])
    await assert.rejects(runLab({ env, profile: "canary", canaryCase: "caa", transportKind,
      transport: () => assert.fail("transport called") }), { code: "INVALID_TRANSPORT" });
  await assert.rejects(runLab({ env, profile: "canary", canaryCase: "caa", transportKind: "python",
    transport: () => assert.fail("transport called") }), { code: "TRANSPORT_CONFLICT" });
  for (const options of [{}, { profile: "canary" }, { profile: "standard" },
    { scenario: "authoritative-copy" }, { scenario: "rpz-copy" }])
    await assert.rejects(runLab({ env, ...options, transportKind: "python" }), { code: "INVALID_TRANSPORT" });
  await assert.rejects(runLab({ env, mode: "run", profile: "canary", canaryCase: "caa",
    transportKind: "python", runId: "fixture123" }), { code: "CREDENTIALS_REQUIRED" });
  await assert.rejects(runLab({ env, mode: "run", profile: "canary", canaryCase: "srv",
    transportKind: "python", runId: "fixture123" }), { code: "CREDENTIALS_REQUIRED" });
  const f = canaryFixture({ canaryCase: "caa" });
  assert.equal((await runLab({ env, mode: "run", profile: "canary", canaryCase: "caa",
    runId: "fixture123", transport: f.transport })).status, "passed");
});

test("canary CAA Python recovery gates use effective manifest case even for partial journals", async () => {
  for (const options of [
    { profile: "standard" }, { profile: "canary" },
    { scenario: "authoritative-copy" }, { scenario: "rpz-copy" }
  ]) {
    const manifest = { ...context("fixture123"), view: "default", ...options };
    await assert.rejects(runLab({ env, mode: "recover", manifest, transportKind: "python" }),
      { code: "INVALID_TRANSPORT" });
  }
  await assert.rejects(runLab({ env, mode: "recover", transportKind: "python",
    manifest: { ...context("fixture123"), view: "default", profile: "canary", canaryCase: "srv" } }),
    { code: "CREDENTIALS_REQUIRED" });
  const manifest = { ...context("fixture123"), view: "default", profile: "canary", canaryCase: "caa" };
  await assert.rejects(runLab({ env, mode: "recover", manifest, transportKind: "python",
    canaryCase: "srv" }), { code: "CANARY_CASE_MISMATCH" });
  await assert.rejects(runLab({ env, mode: "recover", manifest, transportKind: "python",
    profile: "standard" }), { code: "PROFILE_MISMATCH" });
  await assert.rejects(runLab({ env, mode: "recover", manifest, transportKind: "python" }),
    { code: "CREDENTIALS_REQUIRED" });
});

test("canary CAA Python CLI incompatible selectors are pure gates", async () => {
  const seam = { get outputRoot() { assert.fail("filesystem accessed"); } };
  for (const args of [
    ["--run", "--transport=other"], ["--run", "--transport=python", "--transport=python"],
    ["--run", "--transport=python"], ["--run", "--profile=canary", "--transport=python"],
    ["--run", "--profile=standard", "--transport=python"],
    ["--copy-run", "--transport=python"], ["--rpz-copy-run", "--transport=python"],
    ["--recover", "fixture123", "--profile=standard", "--transport=python"],
    ["--recover", "fixture123", "--transport=python", "--transport=go"]
  ]) await assert.rejects(main(args, env, seam), { code: "INVALID_TRANSPORT" });
});

test("canary CAA Python CLI selection reaches only mocked runner and derives recovery authority under lock", async t => {
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "python-cli-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const originalLog = console.log;
  const credentials = { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture };
  console.log = () => {};
  try {
    let calls = 0;
    await main(["--dry-run", "--profile=canary", "--canary-case=caa", "--transport=python"], env,
      { outputRoot: root, runner: async options => {
        calls++;
        assert.equal(options.transportKind, "python");
        assert.equal(options.canaryCase, "caa");
        return { status: "dry-run" };
      } });
    assert.equal(calls, 1);
    const base = { ...context("fixture123"), view: "default", profile: "canary", canaryCase: "caa" };
    await main(["--recover", "fixture123", "--transport=python"], credentials,
      { outputRoot: root, readManifest: async () => JSON.stringify(base), runner: async options => {
        calls++;
        assert.equal(options.transportKind, "python");
        assert.equal(Object.hasOwn(options, "canaryCase"), false);
        assert.equal(options.manifest.canaryCase, "caa");
        assert.equal(options.runId, "fixture123");
        await artifactFS.lstat(path.join(root, ".writer.lock"));
        return { status: "passed" };
      } });
    assert.equal(calls, 2);
    for (const values of [
      { profile: "standard", canaryCase: undefined },
      { profile: "canary", canaryCase: undefined },
      { profile: "standard", canaryCase: undefined, scenario: "authoritative-copy" },
      { profile: "standard", canaryCase: undefined, scenario: "rpz-copy" }
    ]) await assert.rejects(main(["--recover", "fixture123", "--transport=python"], credentials,
      { outputRoot: root, readManifest: async () => JSON.stringify({ ...base, ...values }),
      runner: () => assert.fail("incompatible manifest reached runner") }), { code: "INVALID_TRANSPORT" });
    await main(["--recover", "fixture123", "--transport=python"], credentials,
      { outputRoot: root, readManifest: async () => JSON.stringify({ ...base, canaryCase: "srv" }),
      runner: async options => {
        calls++;
        assert.equal(options.transportKind, "python");
        assert.equal(Object.hasOwn(options, "canaryCase"), false);
        assert.equal(options.manifest.canaryCase, "srv");
        await artifactFS.lstat(path.join(root, ".writer.lock"));
        return { status: "passed" };
      } });
    assert.equal(calls, 3);
    await assert.rejects(main(["--recover", "fixture123", "--profile=canary", "--canary-case=caa", "--transport=python"],
      credentials, { outputRoot: root, readManifest: async () => JSON.stringify({ ...base, canaryCase: "srv" }),
      runner: () => assert.fail("case mismatch reached runner") }), { code: "CANARY_CASE_MISMATCH" });
  } finally { console.log = originalLog; }
});

test("canary CAA Python CLI new run reaches locked action with no recovery manifest", async t => {
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "python-run-cli-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const credentials = { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture };
  const originalLog = console.log;
  console.log = () => {};
  let calls = 0;
  try {
    await main(["--run", "--profile=canary", "--canary-case=caa", "--transport=python"], credentials,
      { outputRoot: root, readManifest: () => assert.fail("new run must not read recovery manifest"),
      runner: async options => {
        calls++;
        assert.equal(options.mode, "run");
        assert.equal(options.profile, "canary");
        assert.equal(options.canaryCase, "caa");
        assert.equal(options.transportKind, "python");
        assert.equal(options.manifest, undefined);
        assert.equal(typeof options.persist, "function");
        await artifactFS.lstat(path.join(root, ".writer.lock"));
        return { status: "passed" };
      } });
    assert.equal(calls, 1);
    await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
  } finally { console.log = originalLog; }
});

test("canary CAA Go selector is closed and dry-run never requires Go or changes the plan", async () => {
  const options = { env: { ...env, PATH: "" }, profile: "canary", canaryCase: "caa" };
  const native = await runLab(options);
  const selected = await runLab({ ...options, transportKind: "go" });
  const { transport, ...rest } = selected;
  assert.equal(transport, "go");
  assert.deepEqual(rest, native);
  for (const transportKind of [null, "Go", "unknown", ""])
    await assert.rejects(runLab({ ...options, transportKind }), { code: "INVALID_TRANSPORT" });
  await assert.rejects(runLab({ ...options, transportKind: "go", transport: () => assert.fail() }),
    { code: "TRANSPORT_CONFLICT" });
  for (const extra of [{ profile: "standard", canaryCase: undefined }, { canaryCase: undefined },
    { profile: "standard", canaryCase: undefined, scenario: "authoritative-copy" },
    { profile: "standard", canaryCase: undefined, scenario: "rpz-copy" }])
    await assert.rejects(runLab({ ...options, ...extra, transportKind: "go" }), { code: "INVALID_TRANSPORT" });
  await assert.rejects(runLab({ ...options, mode: "run", transportKind: "go" }), { code: "CREDENTIALS_REQUIRED" });
  const seam = { get outputRoot() { assert.fail("filesystem accessed"); } };
  for (const args of [
    ["--run", "--transport=go", "--transport=go"], ["--run", "--transport=go", "--transport=python"],
    ["--run", "--transport=go"], ["--run", "--profile=canary", "--transport=go"],
    ["--copy-run", "--transport=go"], ["--rpz-copy-run", "--transport=go"],
    ["--recover", "fixture123", "--profile=standard", "--transport=go"]
  ]) await assert.rejects(main(args, env, seam), { code: "INVALID_TRANSPORT" });
});

test("canary CAA Go CLI new run and recovery pass only selected context under writer lock", async t => {
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "go-cli-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const credentials = { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture };
  const originalLog = console.log;
  console.log = () => {};
  try {
    const manifest = { ...context("fixture123"), view: "recovered-view", profile: "canary", canaryCase: "caa" };
    for (const recover of [false, true]) {
      let calls = 0;
      await main(recover ? ["--recover", "fixture123", "--transport=go"] :
        ["--run", "--profile=canary", "--canary-case=caa", "--transport=go"], credentials,
        { outputRoot: root, readManifest: async () => {
          assert.equal(recover, true);
          return JSON.stringify(manifest);
        }, runner: async options => {
          calls++;
          assert.equal(options.transportKind, "go");
          assert.equal(typeof options.persist, "function");
          assert.deepEqual(options.manifest, recover ? manifest : undefined);
          if (!recover) assert.equal(options.canaryCase, "caa");
          await artifactFS.lstat(path.join(root, ".writer.lock"));
          return { status: "passed" };
        } });
      assert.equal(calls, 1);
      await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
    }
    for (const canaryCase of [undefined]) await assert.rejects(
      main(["--recover", "fixture123", "--transport=go"], credentials,
        { outputRoot: root, readManifest: async () => JSON.stringify({ ...manifest, canaryCase }),
        runner: () => assert.fail("unsupported recovery reached runner") }), { code: "INVALID_TRANSPORT" });
  } finally { console.log = originalLog; }
});

test("canary CAA Go resource finally covers initialization, persistence, cleanup and lock release", async t => {
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "go-runner-resource-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  // Test-only copied module: no production factory injection or alternate endpoint.
  const stubURL = new URL(`file://${path.join(root, "go-stub.mjs")}`);
  await artifactFS.writeFile(stubURL,
    "let factory; export function configure(value) { factory = value; }\n" +
    "export async function createGoTransport(options) { return factory(options); }\n");
  const sourceURL = new URL("./live-validate-lab.mjs", import.meta.url);
  let source = await artifactFS.readFile(sourceURL, "utf8");
  for (const name of ["lab-artifact-store.mjs", "lab-writer-lock.mjs", "live-lab-python-transport.mjs"])
    source = source.replaceAll(`"./${name}"`, JSON.stringify(new URL(name, sourceURL).href));
  source = source.replace('"./live-lab-go-transport.mjs"', JSON.stringify(stubURL.href));
  const copyURL = new URL(`file://${path.join(root, "runner.mjs")}`);
  await artifactFS.writeFile(copyURL, source);
  const copied = await import(copyURL.href);
  const stub = await import(stubURL.href);
  const credentials = { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture };
  let starts = 0;
  stub.configure(() => { starts++; assert.fail("dry-run instantiated Go factory"); });
  await copied.runLab({ env: credentials, profile: "canary", canaryCase: "caa", transportKind: "go" });
  assert.equal(starts, 0);
  for (const fault of ["none", "initialization", "persistence", "cleanup", "final-save"]) {
    const f = canaryFixture({ canaryCase: "caa" }), events = [];
    const primary = new Error(fault);
    let closed = 0;
    stub.configure(options => {
      events.push("factory");
      assert.equal(options.runId, "fixture123");
      assert.equal(options.view, "default");
      return { close: async () => { closed++; events.push("close"); },
        get transport() {
          if (fault === "initialization") throw primary;
          return async (route, method, data) => {
            events.push(method);
            if (fault === "cleanup" && method === "DELETE")
              return { statusCode: 500, body: "{}" };
            return f.transport(route, method, data);
          };
        } };
    });
    const action = () => copied.runLab({ env: credentials, mode: "run", profile: "canary",
      canaryCase: "caa", transportKind: "go", runId: "fixture123",
      persist: async (m, r) => {
        events.push("save");
        assert.equal(Object.hasOwn(m, "transport"), false);
        if (fault === "persistence" || (fault === "final-save" && r.cleanup !== "not-needed")) throw primary;
      } });
    if (["initialization", "persistence", "final-save"].includes(fault)) await assert.rejects(action(), e => e === primary);
    else {
      const result = await action();
      assert.equal(result.status, fault === "none" ? "passed" : "failed");
    }
    assert.equal(closed, 1);
    assert.equal(events.at(-1), "close");
    if (fault !== "initialization") assert.equal(events.at(-2), "save");
    if (fault === "none") assert.equal(f.objects.size, 0);
  }
  const closeError = new Error("close failure"), events = [];
  const f = canaryFixture({ canaryCase: "caa" });
  stub.configure(async options => {
    await artifactFS.lstat(path.join(root, ".writer.lock"));
    assert.equal(options.mode, "recover");
    assert.equal(options.runId, "fixture123");
    assert.equal(options.view, "recovered-view");
    return { transport: f.transport, close: async () => {
      await artifactFS.lstat(path.join(root, ".writer.lock"));
      const savedManifest = JSON.parse(await artifactFS.readFile(path.join(root, "fixture123", "recovery.json"), "utf8"));
      const savedResult = JSON.parse(await artifactFS.readFile(path.join(root, "fixture123", "result.json"), "utf8"));
      assert.equal(savedManifest.view, "recovered-view");
      assert.equal(Object.hasOwn(savedManifest, "transportKind"), false);
      assert.equal(savedResult.transport, "go");
      events.push("close-start");
      await Promise.resolve();
      events.push("close-end");
      throw closeError;
    } };
  });
  const originalLog = console.log;
  console.log = () => {};
  try {
    await assert.rejects(copied.main(["--recover", "fixture123", "--transport=go"], credentials,
      { outputRoot: root, readManifest: async () => JSON.stringify({
        ...context("fixture123"), profile: "canary", canaryCase: "caa", view: "recovered-view" }),
      runner: options => copied.runLab({ ...options, runId: "different123" }) }), e => e === closeError);
    assert.deepEqual(events, ["close-start", "close-end"]);
    await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
  } finally { console.log = originalLog; }
});

test("canary CAA Rust selection is closed and dry-run requires neither Rust nor a factory", async () => {
  const base = { env: { ...env, PATH: "/no-rust-executables" }, profile: "canary", canaryCase: "caa" };
  const native = await runLab(base);
  const { transport, ...plan } = await runLab({ ...base, transportKind: "rust" });
  assert.equal(transport, "rust");
  assert.deepEqual(plan, native);
  assert.deepEqual(plan.plan.map(p => [p.object, p.methods]), [
    ["zone_auth", ["POST", "GET", "DELETE"]], ["record:caa", ["POST", "GET", "DELETE"]]
  ]);
  for (const transportKind of [null, "", "Rust", "cargo", "powershell", "unknown"])
    await assert.rejects(runLab({ ...base, transportKind }), { code: "INVALID_TRANSPORT" });
  await assert.rejects(runLab({ ...base, transportKind: "rust", transport: () => assert.fail("HTTP called") }),
    { code: "TRANSPORT_CONFLICT" });
  await assert.rejects(runLab({ ...base, mode: "run", transportKind: "rust" }), { code: "CREDENTIALS_REQUIRED" });
  const manifest = { ...context("fixture123"), profile: "canary", canaryCase: "caa", view: "recovered-view" };
  for (const extra of [{ profile: "standard", canaryCase: undefined }, { canaryCase: undefined },
    { profile: "standard", canaryCase: undefined, scenario: "authoritative-copy" },
    { profile: "standard", canaryCase: undefined, scenario: "rpz-copy" }]) {
    await assert.rejects(runLab({ ...base, ...extra, transportKind: "rust" }), { code: "INVALID_TRANSPORT" });
    await assert.rejects(runLab({ env, mode: "recover", transportKind: "rust", manifest: { ...manifest, ...extra } }),
      { code: "INVALID_TRANSPORT" });
  }
  await assert.rejects(runLab({ env, mode: "recover", transportKind: "rust", manifest }),
    { code: "CREDENTIALS_REQUIRED" });
  await assert.rejects(runLab({ env, mode: "recover", transportKind: "rust", manifest, canaryCase: "srv" }),
    { code: "CANARY_CASE_MISMATCH" });
  const seam = { get outputRoot() { assert.fail("filesystem accessed"); } };
  for (const args of [
    ["--run", "--transport=rust", "--transport=rust"], ["--run", "--transport=rust", "--transport=python"],
    ["--run", "--transport=go", "--transport=rust"], ["--run", "--transport=powershell"],
    ["--run", "--transport=rust"], ["--run", "--profile=canary", "--transport=rust"],
    ["--copy-run", "--transport=rust"], ["--rpz-copy-run", "--transport=rust"],
    ["--recover", "fixture123", "--profile=standard", "--transport=rust"]
  ]) await assert.rejects(main(args, env, seam), { code: "INVALID_TRANSPORT" });
});

test("canary CAA Rust CLI new-run action and recovery pass authority under writer lock", async t => {
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "rust-cli-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const credentials = { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture };
  const manifest = { ...context("fixture123"), profile: "canary", canaryCase: "caa", view: "recovered-view" };
  const originalLog = console.log;
  console.log = () => {};
  try {
    for (const mode of ["dry-run", "run", "recover"]) {
      let calls = 0;
      await main(mode === "recover" ? ["--recover", "fixture123", "--transport=rust"] :
        [`--${mode}`, "--profile=canary", "--canary-case=caa", "--transport=rust"],
      mode === "dry-run" ? env : credentials, { outputRoot: root,
        readManifest: async () => { assert.equal(mode, "recover"); return JSON.stringify(manifest); },
        runner: async options => {
          calls++;
          assert.equal(options.transportKind, "rust");
          assert.equal(options.mode, mode);
          assert.deepEqual(options.manifest, mode === "recover" ? manifest : undefined);
          if (mode === "recover") {
            assert.equal(Object.hasOwn(options, "canaryCase"), false);
            assert.equal(options.manifest.view, "recovered-view");
          } else {
            assert.equal(options.profile, "canary");
            assert.equal(options.canaryCase, "caa");
          }
          if (mode !== "dry-run") {
            assert.equal(typeof options.persist, "function");
            await artifactFS.lstat(path.join(root, ".writer.lock"));
          }
          return { status: mode === "dry-run" ? "dry-run" : "passed" };
        } });
      assert.equal(calls, 1);
      await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
    }
    for (const canaryCase of [undefined]) await assert.rejects(
      main(["--recover", "fixture123", "--transport=rust"], credentials,
        { outputRoot: root, readManifest: async () => JSON.stringify({ ...manifest, canaryCase }),
        runner: () => assert.fail("non-CAA authority reached runner") }), { code: "INVALID_TRANSPORT" });
  } finally { console.log = originalLog; }
});

test("canary CAA Rust resource is awaited through initialization, cleanup, persistence and lock release", async t => {
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "rust-runner-resource-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const stubURL = new URL(`file://${path.join(root, "rust-stub.mjs")}`);
  await artifactFS.writeFile(stubURL,
    "let factory; export function configure(value) { factory = value; }\n" +
    "export async function createRustTransport(options) { return factory(options); }\n");
  const sourceURL = new URL("./live-validate-lab.mjs", import.meta.url);
  let source = await artifactFS.readFile(sourceURL, "utf8");
  for (const name of ["lab-artifact-store.mjs", "lab-writer-lock.mjs",
    "live-lab-python-transport.mjs", "live-lab-go-transport.mjs"])
    source = source.replaceAll(`"./${name}"`, JSON.stringify(new URL(name, sourceURL).href));
  source = source.replace('"./live-lab-rust-transport.mjs"', JSON.stringify(stubURL.href));
  const copyURL = new URL(`file://${path.join(root, "runner.mjs")}`);
  await artifactFS.writeFile(copyURL, source);
  const copied = await import(copyURL.href), stub = await import(stubURL.href);
  const credentials = { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture };
  stub.configure(() => assert.fail("dry-run instantiated Rust factory"));
  await copied.runLab({ env: { ...env, PATH: "" }, profile: "canary", canaryCase: "caa", transportKind: "rust" });
  for (const fault of ["none", "initialization", "persistence", "cleanup", "final-save"]) {
    const f = canaryFixture({ canaryCase: "caa" }), events = [];
    const primary = new Error(fault);
    let closed = 0;
    stub.configure(options => {
      assert.equal(options.runId, "fixture123");
      assert.equal(options.view, "default");
      assert.equal(options.mode, "run");
      events.push("factory");
      return { close: async () => { closed++; await Promise.resolve(); events.push("close"); },
        get transport() {
          if (fault === "initialization") throw primary;
          return async (route, method, data) => {
            events.push(method);
            if (fault === "cleanup" && method === "DELETE") throw primary;
            return f.transport(route, method, data);
          };
        } };
    });
    const action = () => copied.runLab({ env: credentials, mode: "run", profile: "canary",
      canaryCase: "caa", transportKind: "rust", runId: "fixture123", persist: async (m, r) => {
        events.push("save");
        assert.equal(Object.hasOwn(m, "transport"), false);
        assert.equal(Object.hasOwn(m, "transportKind"), false);
        if (fault === "persistence" || (fault === "final-save" && r.cleanup !== "not-needed")) throw primary;
      } });
    if (["initialization", "persistence", "final-save"].includes(fault)) await assert.rejects(action(), e => e === primary);
    else assert.equal((await action()).status, fault === "none" ? "passed" : "failed");
    assert.equal(closed, 1);
    assert.equal(events.at(-1), "close");
    if (fault !== "initialization") assert.equal(events.at(-2), "save");
    if (fault === "none") assert.equal(f.objects.size, 0);
  }
  const closeError = new Error("Rust close failure"), events = [];
  const f = canaryFixture({ canaryCase: "caa" });
  stub.configure(async options => {
    await artifactFS.lstat(path.join(root, ".writer.lock"));
    assert.equal(options.mode, "recover");
    assert.equal(options.runId, "fixture123");
    assert.equal(options.view, "recovered-view");
    return { transport: f.transport, close: async () => {
      await artifactFS.lstat(path.join(root, ".writer.lock"));
      const savedManifest = JSON.parse(await artifactFS.readFile(path.join(root, "fixture123", "recovery.json"), "utf8"));
      const savedResult = JSON.parse(await artifactFS.readFile(path.join(root, "fixture123", "result.json"), "utf8"));
      assert.equal(savedManifest.view, "recovered-view");
      assert.equal(Object.hasOwn(savedManifest, "transport"), false);
      assert.equal(savedResult.transport, "rust");
      events.push("close-start");
      await Promise.resolve();
      events.push("close-end");
      throw closeError;
    } };
  });
  const originalLog = console.log;
  console.log = () => {};
  try {
    await assert.rejects(copied.main(["--recover", "fixture123", "--transport=rust"], credentials,
      { outputRoot: root, readManifest: async () => JSON.stringify({
        ...context("fixture123"), profile: "canary", canaryCase: "caa", view: "recovered-view" }),
      runner: options => copied.runLab({ ...options, runId: "different123" }) }), e => e === closeError);
    assert.deepEqual(events, ["close-start", "close-end"]);
    await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
  } finally { console.log = originalLog; }
});

for (const language of ["curl", "bash"])
test(`canary CAA ${language} closed selector and CLI gates need no helper for dry-run`, async t => {
  const base = { env: { ...env, PATH: "/no-curl-or-bash" }, profile: "canary", canaryCase: "caa" };
  const { transport, ...plan } = await runLab({ ...base, transportKind: language });
  assert.equal(transport, language);
  assert.deepEqual(plan, await runLab(base));
  assert.deepEqual(plan.plan.map(p => p.methods), [["POST", "GET", "DELETE"], ["POST", "GET", "DELETE"]]);
  for (const transportKind of [null, "", "CURL", "Bash", "powershell", "unknown"])
    await assert.rejects(runLab({ ...base, transportKind }), { code: "INVALID_TRANSPORT" });
  await assert.rejects(runLab({ ...base, transportKind: language, transport: () => assert.fail("HTTP called") }),
    { code: "TRANSPORT_CONFLICT" });
  await assert.rejects(runLab({ ...base, mode: "run", transportKind: language }), { code: "CREDENTIALS_REQUIRED" });
  const manifest = { ...context("fixture123"), profile: "canary", canaryCase: "caa", view: "recovered-view" };
  for (const extra of [{ profile: "standard", canaryCase: undefined }, { canaryCase: undefined },
    { profile: "standard", canaryCase: undefined, scenario: "authoritative-copy" },
    { profile: "standard", canaryCase: undefined, scenario: "rpz-copy" }]) {
    await assert.rejects(runLab({ ...base, ...extra, transportKind: language }), { code: "INVALID_TRANSPORT" });
    await assert.rejects(runLab({ env, mode: "recover", transportKind: language,
      manifest: { ...manifest, ...extra } }), { code: "INVALID_TRANSPORT" });
  }
  await assert.rejects(runLab({ env, mode: "recover", transportKind: language, manifest }),
    { code: "CREDENTIALS_REQUIRED" });
  await assert.rejects(runLab({ env, mode: "recover", transportKind: language, manifest, canaryCase: "srv" }),
    { code: "CANARY_CASE_MISMATCH" });
  const seam = { get outputRoot() { assert.fail("filesystem accessed"); } };
  for (const args of [
    ["--run", `--transport=${language}`, `--transport=${language}`],
    ["--run", "--transport=curl", "--transport=bash"],
    ["--run", `--transport=${language}`, "--transport=python"],
    ["--run", "--transport=unknown"], ["--run", `--transport=${language}`],
    ["--run", "--profile=canary", `--transport=${language}`],
    ["--copy-run", `--transport=${language}`], ["--rpz-copy-run", `--transport=${language}`],
    ["--recover", "fixture123", "--profile=standard", `--transport=${language}`]
  ]) await assert.rejects(main(args, env, seam), { code: "INVALID_TRANSPORT" });
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", `${language}-cli-`));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const credentials = { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture };
  const originalLog = console.log;
  console.log = () => {};
  try {
    for (const mode of ["dry-run", "run", "recover"]) {
      let calls = 0;
      await main(mode === "recover" ? ["--recover", "fixture123", `--transport=${language}`] :
        [`--${mode}`, "--profile=canary", "--canary-case=caa", `--transport=${language}`],
      mode === "dry-run" ? base.env : credentials, { outputRoot: root,
        readManifest: async () => { assert.equal(mode, "recover"); return JSON.stringify(manifest); },
        runner: async options => {
          calls++;
          assert.equal(options.mode, mode);
          assert.equal(options.transportKind, language);
          assert.deepEqual(options.manifest, mode === "recover" ? manifest : undefined);
          if (mode === "recover") {
            assert.equal(Object.hasOwn(options, "canaryCase"), false);
            assert.equal(options.manifest.view, "recovered-view");
          } else {
            assert.equal(options.profile, "canary");
            assert.equal(options.canaryCase, "caa");
          }
          if (mode !== "dry-run") {
            assert.equal(typeof options.persist, "function");
            await artifactFS.lstat(path.join(root, ".writer.lock"));
          }
          return { status: mode === "dry-run" ? "dry-run" : "passed" };
        } });
      assert.equal(calls, 1);
      await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
    }
    await assert.rejects(main(["--recover", "fixture123", "--canary-case=caa", `--transport=${language}`], credentials,
      { outputRoot: root, readManifest: async () => JSON.stringify({ ...manifest, canaryCase: "srv" }),
      runner: () => assert.fail("mismatched authority reached runner") }), { code: "CANARY_CASE_MISMATCH" });
  } finally { console.log = originalLog; }
});

test("canary CAA curl and bash factories are awaited and disposed after journal saves before unlock", async t => {
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "curl-runner-resource-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const stubURL = new URL(`file://${path.join(root, "curl-stub.mjs")}`);
  await artifactFS.writeFile(stubURL,
    "let factory; export function configure(value) { factory = value; }\n" +
    "export async function createCurlTransport(options) { return factory(options); }\n");
  const sourceURL = new URL("./live-validate-lab.mjs", import.meta.url);
  let source = await artifactFS.readFile(sourceURL, "utf8");
  for (const name of ["lab-artifact-store.mjs", "lab-writer-lock.mjs",
    "live-lab-python-transport.mjs", "live-lab-go-transport.mjs", "live-lab-rust-transport.mjs"])
    source = source.replaceAll(`"./${name}"`, JSON.stringify(new URL(name, sourceURL).href));
  source = source.replace('"./live-lab-curl-transport.mjs"', JSON.stringify(stubURL.href));
  const copyURL = new URL(`file://${path.join(root, "runner.mjs")}`);
  await artifactFS.writeFile(copyURL, source);
  const copied = await import(copyURL.href), stub = await import(stubURL.href);
  const credentials = { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture };
  for (const language of ["curl", "bash"]) {
    stub.configure(() => assert.fail("dry-run instantiated curl factory"));
    await copied.runLab({ env: { ...env, PATH: "" }, profile: "canary", canaryCase: "caa", transportKind: language });
    const readinessError = new Error("local readiness failure");
    let publications = 0;
    stub.configure(async options => {
      assert.equal(options.language, language);
      throw readinessError;
    });
    await assert.rejects(copied.runLab({ env: credentials, mode: "run", profile: "canary", canaryCase: "caa",
      transportKind: language, runId: "fixture123", persist: async () => { publications++; } }), e => e === readinessError);
    assert.equal(publications, 0, "readiness failure must precede any journal publication");
    for (const fault of ["none", "persistence", "cleanup", "final-save"]) {
      const f = canaryFixture({ canaryCase: "caa" }), events = [];
      const primary = new Error(fault);
      let closed = 0;
      stub.configure(async options => {
        assert.equal(options.language, language);
        assert.equal(options.mode, "run");
        assert.equal(options.runId, "fixture123");
        assert.equal(options.view, "default");
        await Promise.resolve();
        events.push("ready");
        return { transport: async (route, method, data) => {
          events.push(method);
          if (fault === "cleanup" && method === "DELETE") throw primary;
          return f.transport(route, method, data);
        }, close: async () => { closed++; await Promise.resolve(); events.push("close"); } };
      });
      const action = () => copied.runLab({ env: credentials, mode: "run", profile: "canary", canaryCase: "caa",
        transportKind: language, runId: "fixture123", persist: async (m, r) => {
          events.push("save");
          assert.equal(Object.hasOwn(m, "transport"), false);
          assert.equal(Object.hasOwn(m, "transportKind"), false);
          if (fault === "persistence" || (fault === "final-save" && r.cleanup !== "not-needed")) throw primary;
        } });
      if (["persistence", "final-save"].includes(fault)) await assert.rejects(action(), e => e === primary);
      else assert.equal((await action()).status, fault === "none" ? "passed" : "failed");
      assert.equal(events[0], "ready");
      assert.equal(closed, 1);
      assert.equal(events.at(-1), "close");
      assert.equal(events.at(-2), "save");
      if (fault === "none") assert.equal(f.objects.size, 0);
    }
    const closeError = new Error("close failed"), events = [];
    const f = canaryFixture({ canaryCase: "caa" });
    stub.configure(async options => {
      await artifactFS.lstat(path.join(root, ".writer.lock"));
      assert.equal(options.language, language);
      assert.equal(options.mode, "recover");
      assert.equal(options.runId, "fixture123");
      assert.equal(options.view, "recovered-view");
      return { transport: f.transport, close: async () => {
        await artifactFS.lstat(path.join(root, ".writer.lock"));
        const saved = JSON.parse(await artifactFS.readFile(path.join(root, "fixture123", "result.json"), "utf8"));
        assert.equal(saved.transport, language);
        events.push("close-start");
        await Promise.resolve();
        events.push("close-end");
        throw closeError;
      } };
    });
    const originalLog = console.log;
    console.log = () => {};
    try {
      await assert.rejects(copied.main(["--recover", "fixture123", `--transport=${language}`], credentials,
        { outputRoot: root, readManifest: async () => JSON.stringify({
          ...context("fixture123"), profile: "canary", canaryCase: "caa", view: "recovered-view" }),
        runner: options => copied.runLab({ ...options, runId: "different123" }) }), e => e === closeError);
      assert.deepEqual(events, ["close-start", "close-end"]);
      await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
    } finally { console.log = originalLog; }
  }
});

test("CLI pure gates precede filesystem and runner access", async () => {
  const seam = { get outputRoot() { assert.fail("filesystem seam accessed"); } };
  for (const [args, values, code] of [
    [["--run", "extra"], env, "INVALID_ARGUMENTS"],
    [["--run"], { ...env, WAPI_HOST: "other" }, "HOST_NOT_ALLOWLISTED"],
    [["--run"], { ...env, WAPI_VERSION: "other" }, "VERSION_NOT_ALLOWLISTED"],
    [["--run"], { WAPI_HOST: HOST }, "MUTATION_OPT_IN_REQUIRED"],
    [["--run"], env, "CREDENTIALS_REQUIRED"],
    [["--recover", "../bad"], env, "INVALID_RUN_ID"],
    [["--invalid"], env, "INVALID_MODE"]
  ]) await assert.rejects(main(args, values, seam), { code });
});

test("CLI dry run is lock-free; recovery is locked through final persistence", async t => {
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "cli-lock-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const credentials = { ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture };
  const marker = path.join(root, ".writer.lock");
  const seam = { outputRoot: root, runner: async options => {
    if (options.mode === "dry-run") {
      assert.equal(options.persist, undefined);
      return { status: "dry-run" };
    }
    assert.ok((await artifactFS.lstat(marker)).isFile());
    await options.persist(options.manifest, { status: "passed" });
    assert.ok((await artifactFS.lstat(marker)).isFile());
    return { status: "passed" };
  }, readManifest: async () => {
    assert.ok((await artifactFS.lstat(marker)).isFile());
    return JSON.stringify({ ...context("abcdefgh"), view: "synthetic" });
  } };
  await main(["--dry-run"], env, seam);
  assert.deepEqual(await artifactFS.readdir(root), []);
  await main(["--recover", "abcdefgh"], credentials, seam);
  await assert.rejects(artifactFS.lstat(marker), { code: "ENOENT" });
  await artifactFS.writeFile(marker, "");
  await assert.rejects(main(["--recover", "ijklmnop"], credentials, {
    ...seam, readManifest: () => assert.fail(), runner: () => assert.fail()
  }), { code: "WRITER_LOCK_HELD" });
  for (const command of ["--run", "--copy-run", "--rpz-copy-run"])
    await assert.rejects(main([command], credentials, {
      ...seam, readManifest: () => assert.fail(), runner: () => assert.fail()
    }), { code: "WRITER_LOCK_HELD" });
});

test("CLI malformed recovery and runner/final-save rejection release lock", async t => {
  const root = await artifactFS.mkdtemp(path.join(
    "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "cli-fault-"));
  t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
  const originalLog = console.log, output = [];
  console.log = (...values) => output.push(values);
  try {
  for (const malformed of [true, false]) {
    const primary = new Error("synthetic fault");
    await assert.rejects(main(["--recover", "abcdefgh"], {
      ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture
    }, { outputRoot: root, readManifest: async () => malformed ? "{" :
      JSON.stringify({ ...context("abcdefgh"), view: "synthetic" }),
    runner: async () => { throw primary; } }), e => malformed ? e instanceof SyntaxError : e === primary);
    await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
  }
  await assert.rejects(main(["--run"], {
    ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture
  }, { outputRoot: root, runner: async ({ persist }) => {
    const circular = {};
    circular.self = circular;
    await persist(circular, { status: "passed" });
    assert.fail("final persistence must reject");
  } }), TypeError);
  await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
  assert.deepEqual(output, [], "rejected actions must not print normal success");
  } finally { console.log = originalLog; }
});

for (const resultKind of ["conflicting", "missing", "malformed"]) {
  test(`CLI recovery uses only real recovery manifest with ${resultKind} result`, async t => {
    const root = await artifactFS.mkdtemp(path.join(
      "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "policy-recovery-"));
    t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
    const runId = "abcdefgh", directory = path.join(root, runId);
    await artifactFS.mkdir(directory);
    const manifest = { ...context(runId), view: "synthetic", entries: [
      { type: "zone_auth", name: `wapi-qa-${runId}.invalid`, ref: "zone_auth/owned" },
      { type: "record:a", name: `alpha.wapi-qa-${runId}.invalid`, ref: "record:a/owned" }
    ] };
    await artifactFS.writeFile(path.join(directory, "recovery.json"), JSON.stringify(manifest));
    const foreign = { type: "zone_auth", name: "foreign.invalid", ref: "zone_auth/foreign" };
    if (resultKind !== "missing")
      await artifactFS.writeFile(path.join(directory, "result.json"), resultKind === "malformed" ? "{" :
        JSON.stringify({ status: "passed", cleanup: "passed", runId: "foreign123",
          entries: [foreign] }));
    let calls = 0;
    await main(["--recover", runId], {
      ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture
    }, { outputRoot: root, runner: async options => {
      calls++;
      assert.deepEqual(options.manifest, manifest);
      assert.ok(options.manifest.entries.every(entry => entry.ref !== foreign.ref));
      assert.ok((await artifactFS.lstat(path.join(root, ".writer.lock"))).isFile());
      return { status: "passed" };
    } });
    assert.equal(calls, 1);
    await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
  });
}

for (const recoveryKind of ["missing", "malformed", "invalid"]) {
  test(`CLI refuses ${recoveryKind} recovery despite real passed result`, async t => {
    const root = await artifactFS.mkdtemp(path.join(
      "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "policy-refusal-"));
    t.after(() => artifactFS.rm(root, { recursive: true, force: true }));
    const runId = "abcdefgh", directory = path.join(root, runId);
    await artifactFS.mkdir(directory);
    await artifactFS.writeFile(path.join(directory, "result.json"),
      JSON.stringify({ status: "passed", cleanup: "passed" }));
    if (recoveryKind !== "missing")
      await artifactFS.writeFile(path.join(directory, "recovery.json"), recoveryKind === "malformed" ? "{" :
        JSON.stringify({ ...context(runId), view: "synthetic",
          entries: [{ type: "zone_auth", name: "foreign.invalid", ref: "zone_auth/foreign" }] }));
    let calls = 0;
    await assert.rejects(main(["--recover", runId], {
      ...env, WAPI_USERNAME: syntheticCredentialFixture, WAPI_PASSWORD: syntheticCredentialFixture
    }, { outputRoot: root, runner: () => { calls++; assert.fail("runner must not be reached"); } }),
    error => recoveryKind === "missing" ? error.code === "ENOENT" :
      recoveryKind === "malformed" ? error instanceof SyntaxError : error.code === "INVALID_MANIFEST");
    assert.equal(calls, 0);
    await assert.rejects(artifactFS.lstat(path.join(root, ".writer.lock")), { code: "ENOENT" });
  });
}

test("passed status and cleanup snapshots can precede completion of owned cleanup", async () => {
  const f = fixture(), snapshots = [];
  const result = await execute(f, { persist: async (manifest, current) => {
    snapshots.push(structuredClone({
      manifest, result: current, remainingObjects: [...f.objects.values()]
    }));
  } });
  const intermediate = snapshots.find(snapshot => snapshot.result.status === "passed" &&
    snapshot.result.cleanup === "passed" && snapshot.remainingObjects.length > 0);
  assert.ok(intermediate, "passed/passed is observable before all owned objects are removed");
  assert.ok(intermediate.remainingObjects.every(object => object.comment === intermediate.manifest.owner));
  assert.ok(intermediate.manifest.entries.length > 0);
  assert.equal(result.status, "passed");
  assert.equal(result.cleanup, "passed");
  assert.equal(f.objects.size, 0);
  assert.equal(snapshots.at(-1).remainingObjects.length, 0);
});

for (const point of ["recovery-intent", "result-intent", "result-copy", "final"]) {
  test(`artifact publication failure rejects at ${point} with mock transport only`, async t => {
    const directory = await artifactFS.mkdtemp(path.join(
      "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "lab-save-"));
    t.after(() => artifactFS.rm(directory, { recursive: true, force: true }));
    const f = fixture({ copy: true });
    const error = Object.assign(new Error("artifact fault"), { code: "ARTIFACT_FAULT" });
    let armed = false;
    const store = createArtifactStore(directory, async () => {}, {
      ...artifactFS, rename: async (src, dst) => {
        if (armed && dst.endsWith(point === "recovery-intent" ? "recovery.json" : "result.json"))
          throw error;
        await artifactFS.rename(src, dst);
      },
    });
    await assert.rejects(execute(f, {
      scenario: point === "result-copy" ? "authoritative-copy" : "standard",
      persist: async (m, r) => {
        if (point.endsWith("-intent") && m.entries.some(e => !e.ref)) armed = true;
        if (point === "result-copy" && m.entries.some(e => !e.ref &&
          e.name.startsWith("alpha.wapi-copy-dst-"))) armed = true;
        if (point === "final" && r.status === "passed") armed = true;
        await store(m, r);
      },
    }), e => e === error);
    if (point.endsWith("-intent"))
      assert.equal(f.calls.filter(c => c.method === "POST").length, 0);
    if (point === "result-copy")
      assert.equal(f.calls.filter(c => c.params._function).length, 0);
  });
}
const types = ["view", "zone_auth", "record:a", "record:host", "zone_rp", "record:rpz:cname", "allrpzrecords"];
const copyTypes = [...types, "record:aaaa", "record:cname", "record:rpz:a"];
function fixture(options = {}) {
  const objects = new Map(), calls = [];
  let serial = 0;
  const response = (data, statusCode = 200) => ({ statusCode, body: JSON.stringify(data) });
  const transport = async (route, method = "GET", data) => {
    const u = new URL(route, "https://fixture.invalid");
    const endpoint = u.pathname.replace(`/wapi/${VERSION}/`, "");
    const type = endpoint.split("/")[0];
    calls.push({ endpoint, method, data, params: Object.fromEntries(u.searchParams) });
    if (!endpoint) return response({ requested_version: options.version || "2.14",
      supported_objects: (options.canary ? [...new Set([...(options.copy ? copyTypes : types),
        "record:aaaa", "record:cname", "record:mx", "record:txt",
        ...(options.canaryCase === "srv" ? ["record:srv"] : options.canaryCase === "caa" ? ["record:caa"] : [])])] : options.copy ? copyTypes : types)
        .filter(t => t !== options.omitType && (!options.canary || t !== options.omitCanaryType)) });
    assert.ok(copyTypes.includes(type) || (options.canary && (["record:mx", "record:txt"].includes(type) ||
      (options.canaryCase === "srv" && type === "record:srv") ||
      (options.canaryCase === "caa" && type === "record:caa" && method !== "PUT"))), `forbidden route ${type}`);
    assert.ok(!["view", "allrpzrecords"].includes(type) || method === "GET");
    if (type === "view") return response([{ name: "default" }]);
    if (u.searchParams.has("_function")) {
      const rpz = options.rpzCopy;
      assert.equal(u.searchParams.get("_function"), rpz ? "copy_rpz_records" : "copyzonerecords");
      assert.equal(method, "POST");
      const source = objects.get(endpoint);
      assert.equal(source.disable, true);
      if (!rpz) assert.match(data.destination_zone, /^zone_auth\/ref[0-9]+$/);
      const destination = rpz ? [...objects.values()].find(v => v.fqdn === data.dest_zone) :
        objects.get(data.destination_zone);
      assert.ok(destination, "destination must be a current registered reference");
      if (rpz) {
        assert.equal(data.dest_view, "default");
        assert.equal(data.dest_zone, "wapi-rpz-copy-dst-fixture123.invalid");
        assert.equal(destination.rpz_type, "LOCAL");
        assert.equal(destination.rpz_policy, "GIVEN");
      } else assert.equal(destination._ref, data.destination_zone);
      assert.equal(destination.comment, source.comment);
      assert.equal(destination.view, source.view);
      assert.equal(destination.disable, true);
      assert.match(destination.fqdn, /^wapi-(?:rpz-)?copy-dst-fixture123\.invalid$/);
      assert.equal(data.clear_destination_first, false);
      assert.equal(data.replace_existing_records, false);
      const selected = options.copyExtraAAAA ? ["A", "AAAA"] :
        Array.isArray(data.select_records) ? data.select_records : [data.select_records];
      const rejected = options.rejectAll || (options.rejectScalar && !Array.isArray(data.select_records));
      if (!rejected || options.partialCopy) {
        for (const recordType of selected) {
          const t = rpz ? recordType === "SubstituteCName" ? "record:rpz:cname" : "record:rpz:a" :
            recordType === "A" ? "record:a" : "record:aaaa";
          const original = [...objects.values()].find(v => v._ref.startsWith(`${t}/`) &&
            v.name.endsWith(`.${source.fqdn}`));
          const ref = `${t}/ref${++serial}`;
          objects.set(ref, { ...original, _ref: ref,
            name: original.name.replace(source.fqdn, destination.fqdn),
            ...(rpz ? { rp_zone: options.wrongCopiedRPZone ? source.fqdn : destination.fqdn } : {}),
            ...(options.wrongCopiedData ? { canonical: "wrong.invalid", ipv4addr: "192.0.2.99" } : {}),
            ...(options.copyWithoutOwner ? { comment: "" } : {}) });
        }
      }
      if (options.lostCopy) throw Object.assign(new Error(), { code: "TIMEOUT" });
      if (options.changeSentinel)
        [...objects.values()].find(v => v.name === `keep.${destination.fqdn}`).canonical = "changed.invalid";
      if (options.enableZone) destination.disable = false;
      if (options.changePolicy) destination.rpz_policy = "PASSTHRU";
      if (options.changeRPZType) destination.rpz_type = "FEED";
      if (options.changeSourceRPZone)
        [...objects.values()].find(v => v.name === `alpha.${source.fqdn}`).rp_zone = destination.fqdn;
      if (options.changeSourceCNAME)
        [...objects.values()].find(v => v.name === `alpha.${source.fqdn}`).canonical = "changed.invalid";
      if (options.changeSourceA)
        [...objects.values()].find(v => v.name === `beta.${source.fqdn}`).ipv4addr = "192.0.2.99";
      if (options.changeSentinelRPZone)
        [...objects.values()].find(v => v.name === `keep.${destination.fqdn}`).rp_zone = source.fqdn;
      if (options.changeSource)
        [...objects.values()].find(v => v.name === `alpha.${source.fqdn}`).ipv4addr = "192.0.2.99";
      if (options.copyErrorBody !== undefined)
        return { statusCode: 400, body: options.copyErrorBody };
      return response(null, rejected ? 400 : 200);
    }
    if (method === "POST") {
      if (options.rpzBlocked && type === "zone_rp") return response({ Error: "At least one primary member is required" }, 400);
      if (options.rpzUnknown && type === "zone_rp") return response({ Error: "Invalid field" }, 400);
      if (options.partial && type === "record:a") return response({}, 400);
      const ref = `${type}/ref${++serial}`;
      objects.set(ref, { ...data, _ref: ref, uuid: "fixture" });
      if (options.timeout && type === "record:a") throw Object.assign(new Error(), { code: "TIMEOUT" });
      if (options.createResponse && serial === 1) return response(options.createResponse(ref), 201);
      return response(ref, 201);
    }
    if (endpoint.includes("/")) {
      const value = objects.get(endpoint);
      if (!value) return response({}, 404);
      if (options.mismatch && method === "GET" && type === "record:a")
        return response({ ...value, comment: "not-owned" });
      if (options.mismatchRPZ && method === "GET" && type === "record:rpz:cname")
        return response({ ...value, comment: "not-owned" });
      if (method === "GET") {
        if (type === "record:host") {
          if (options.hostOwnershipMismatch) return response({ ...value, comment: "other" });
          const copy = JSON.parse(JSON.stringify(value));
          if (options.hostExtraKeys) {
            copy.ipv4addrs[0].uuid = "readonly-child";
            copy.ipv6addrs[0].uuid = "readonly-child";
          }
          const projection = u.searchParams.get("_return_fields");
          if (!projection) {
            delete copy.comment;
            if (options.hostReferenceProjection) {
              copy.ipv4addrs = ["record:host_ipv4addr/child4"];
              copy.ipv6addrs = ["record:host_ipv6addr/child6"];
            }
          } else if (!projection.includes(".ipv4addr")) {
            for (const field of ["ipv4addrs", "ipv6addrs"])
              copy[field] = copy[field].map(({ configure_for_dhcp, ...rest }) => rest);
          }
          if (options.hostWrongIP) copy.ipv4addrs = [{ ipv4addr: "192.0.2.99", configure_for_dhcp: false }];
          if (options.hostWrongDHCP) copy.ipv6addrs = [{ ipv6addr: "2001:db8::30", configure_for_dhcp: true }];
          return response(copy);
        }
        return response(value);
      }
      if (method === "PUT") {
        Object.assign(value, data);
        let ref = endpoint;
        if (options.moveRefs) {
          ref = `${type}/ref${++serial}`;
          objects.delete(endpoint);
          value._ref = ref;
          objects.set(ref, value);
        }
        if (options.lostPut) throw Object.assign(new Error(), { code: "TIMEOUT" });
        return response(options.malformedPut ? { _ref: 123 } :
          options.dictionaryPut ? { _ref: ref, uuid: "fixture" } : ref);
      }
      if (method === "DELETE") {
        if (options.cleanupFailure) return response({}, 500);
        objects.delete(endpoint);
        return response(endpoint);
      }
    }
    let rows = [...objects.values()].filter(v => type === "allrpzrecords" ?
      v._ref.startsWith("record:rpz:cname/") : v._ref.startsWith(`${type}/`));
    if (u.searchParams.has("name!~") && !options.acceptUnsupportedNegation)
      return response({}, 400);
    for (const [key, pattern] of u.searchParams) {
      if (key.startsWith("_")) continue;
      const actualKey = key === "zone" ? "rp_zone" : key.replace(/[!~:]/g, "");
      if (key.includes("~")) {
        let regex;
        try { regex = new RegExp(pattern, key.includes(":") ? "i" : ""); }
        catch { return response({ secret: "must-not-escape" }, options.invalidRegex500 ? 500 : 400); }
        if (options.regexError) return response({}, 503);
        rows = rows.filter(v => regex.test(v[actualKey]) !== key.includes("!"));
      } else rows = rows.filter(v => v[actualKey] === pattern);
    }
    return response(rows.map(v => type === "allrpzrecords" ? {
      ...v, name: "trigger", zone: v.rp_zone, _ref: "allrpzrecords/synthetic",
      type: "record:rpz:cname",
      record: options.expandedAssociation ? { ...v, ...options.nestedOverride } : v._ref,
      ...options.aggregateOverride
    } : v));
  };
  return { transport, objects, calls };
}
const execute = (f, extra = {}) => runLab({ env, mode: "run", runId: "fixture123",
  transport: f.transport, ...extra });

const executeCopy = (f, extra = {}) => execute(f, { scenario: "authoritative-copy", ...extra });
const executeRPZCopy = (f, extra = {}) => execute(f, { scenario: "rpz-copy", ...extra });
const rpzFixture = (options = {}) => fixture({ copy: true, rpzCopy: true, ...options });
test("RPZ dry run is request-free and declares seven identities and fixed bounds", async () => {
  const r = await runLab({ env, scenario: "rpz-copy", transport: () => assert.fail("network") });
  assert.equal(r.plan.objects.reduce((n, e) => n + e.count, 0), 7);
  assert.equal(r.plan.maximumLiveObjects, 7);
  assert.equal(r.plan.maximumManifestEntries, 7);
  assert.equal(r.plan.validationRequestCap, 128);
  assert.equal(r.plan.cleanupRequestCap, 32);
  assert.deepEqual(r.plan.destinationRepresentation,
    { dest_view: "current-view-name", dest_zone: "owned-zone-fqdn", sameViewOnly: true });
});
test("RPZ independent scalar and array cases preserve sentinel with bounded requests", async () => {
  const f = rpzFixture(), saved = [];
  const r = await executeRPZCopy(f, { persist: async m => saved.push(structuredClone(m)) });
  assert.equal(r.status, "passed");
  assert.deepEqual(r.copyObservations.map(o => [o.shape, o.status, o.semanticVerified]),
    [["string", "accepted", true], ["array", "accepted", true], ["array", "accepted", true]]);
  assert.deepEqual(f.calls.filter(c => c.params._function).map(c => c.data.select_records),
    ["SubstituteCName", ["SubstituteCName"], ["SubstituteCName", "SubstituteARecord"]]);
  assert.ok(r.copyObservations.every(o => o.function === "copy_rpz_records" && o.scenario === "rpz-copy"));
  assert.equal(Math.max(...saved.map(m => m.entries.length)), 7);
  assert.equal(f.objects.size, 0);
  assert.equal(r.audit.filter(a => a.phase === "validation").length, 80);
  assert.equal(r.audit.filter(a => a.phase === "cleanup").length, 21);
  assert.ok(!f.calls.some(c => /restart|member|threat|interface|zone_auth|allrpzrecords/.test(c.endpoint)));
  assert.ok(f.calls.filter(c => c.endpoint === "view").every(c => c.method === "GET"));
});
test("RPZ array-only acceptance and all rejection are reported without unsupported claims", async () => {
  for (const [options, status] of [[{ rejectScalar: true }, "passed"], [{ rejectAll: true }, "inconclusive"]]) {
    const f = rpzFixture(options), r = await executeRPZCopy(f);
    assert.equal(r.status, status);
    assert.equal(r.copyObservations.length, 3);
    assert.equal(f.objects.size, 0);
  }
});
for (const option of ["wrongCopiedData", "wrongCopiedRPZone", "changeSentinel", "enableZone",
  "changePolicy", "changeRPZType", "changeSourceRPZone", "changeSourceCNAME", "changeSourceA",
  "changeSentinelRPZone"]) {
  test(`RPZ fails closed on ${option}`, async () => {
    const f = rpzFixture({ [option]: true }), r = await executeRPZCopy(f);
    assert.equal(r.status, "failed");
    assert.equal(r.cleanup, "passed");
    assert.equal(f.objects.size, 0);
  });
}
test("RPZ lost function response and rejected partial writes remain recoverable", async () => {
  for (const options of [{ lostCopy: true }, { rejectAll: true, partialCopy: true }]) {
    const f = rpzFixture(options), r = await executeRPZCopy(f);
    assert.equal(r.status, options.lostCopy ? "failed" : "inconclusive");
    assert.equal(r.cleanup, "passed");
    assert.equal(f.objects.size, 0);
  }
});
test("RPZ same-view restriction blocks without any view mutation or fallback", async () => {
  const f = rpzFixture({ copyErrorBody: JSON.stringify({ Error: "Same view not allowed; dest_view invalid" }) });
  const r = await executeRPZCopy(f);
  assert.equal(r.status, "blocked");
  assert.equal(r.cleanup, "passed");
  assert.equal(f.calls.filter(c => c.params._function).length, 1);
  assert.ok(f.calls.filter(c => c.endpoint === "view").every(c => c.method === "GET"));
  assert.ok(r.copyObservations[0].errorSummary.knownFieldsMentioned.includes("dest_view"));
});
test("RPZ invalid reference is not a prerequisite and destination names never fall back", async () => {
  const f = rpzFixture({ copyErrorBody: '{"Error":"Invalid reference dest_zone"}' });
  const r = await executeRPZCopy(f);
  assert.equal(r.status, "inconclusive");
  assert.equal(f.calls.filter(c => c.params._function).length, 3);
});
test("RPZ copied owner loss protects only its parent zone", async () => {
  const f = rpzFixture({ copyWithoutOwner: true }), r = await executeRPZCopy(f);
  assert.equal(r.status, "failed");
  assert.equal(r.cleanup, "failed");
  assert.ok([...f.objects.values()].some(v => v.fqdn === "wapi-rpz-copy-dst-fixture123.invalid"));
  assert.ok(![...f.objects.values()].some(v => v.fqdn === "wapi-rpz-copy-src-fixture123.invalid"));
});
test("RPZ reordered manifest recovery deletes children before zones and rejects foreign profiles", async () => {
  let manifest, snapshot;
  const initial = rpzFixture();
  await executeRPZCopy(initial, { persist: async m => {
    if (initial.objects.size === 7 && m.entries.every(e => e.ref)) {
      manifest = structuredClone(m);
      snapshot = structuredClone(initial.objects);
    }
  } });
  assert.equal(manifest.entries.length, 7);
  for (const reorder of [
    entries => entries,
    entries => entries.reverse(),
    entries => [...entries.slice(2), ...entries.slice(0, 2)],
    entries => [...entries.slice(4), ...entries.slice(0, 4)]
  ]) {
    const recovered = structuredClone(manifest);
    recovered.entries = reorder(recovered.entries);
    const f = rpzFixture();
    for (const [ref, value] of structuredClone(snapshot)) f.objects.set(ref, value);
    const r = await executeRPZCopy(f, { mode: "recover", manifest: recovered });
    assert.equal(r.status, "passed");
    assert.equal(r.cleanup, "passed");
    assert.equal(f.objects.size, 0);
    const deletes = f.calls.filter(c => c.method === "DELETE");
    assert.equal(deletes.length, 7);
    assert.ok(deletes.slice(0, 5).every(c => c.endpoint.startsWith("record:rpz:")));
    assert.ok(deletes.slice(5).every(c => c.endpoint.startsWith("zone_rp/")));
  }
  for (const change of [
    m => { m.entries[2].type = "record:a"; },
    m => { m.entries[6].name = "foreign.invalid"; },
    m => { m.entries[6] = structuredClone(m.entries[2]); },
    m => { m.scenario = "authoritative-copy"; }
  ]) {
    const bad = structuredClone(manifest);
    change(bad);
    await assert.rejects(executeRPZCopy(rpzFixture(), { mode: "recover", manifest: bad }), /INVALID_MANIFEST/);
  }
});
test("RPZA prerequisite is RPZ-copy only", async () => {
  const f = rpzFixture({ omitType: "record:rpz:a" });
  const r = await executeRPZCopy(f);
  assert.equal(r.status, "blocked");
  assert.equal(f.calls.length, 1);
  assert.equal((await executeCopy(fixture({ copy: true, omitType: "record:rpz:a" }))).status, "passed");
  assert.equal((await execute(fixture({ omitType: "record:rpz:a" }))).status, "passed");
});
test("copy dry run publishes exact bounds and performs no requests", async () => {
  const r = await runLab({ env, scenario: "authoritative-copy",
    transport: () => assert.fail("network") });
  assert.equal(r.plan.maximumManifestEntries, 7);
  assert.equal(r.plan.validationRequestCap, 128);
  assert.equal(r.plan.cleanupRequestCap, 32);
  assert.deepEqual(r.plan.selectCases, ["A", ["A"], ["A", "AAAA"]]);
  await assert.rejects(runLab({ env, scenario: "arbitrary" }), /INVALID_SCENARIO/);
});
test("three independent copy shapes preserve sentinel and exact selection, with bounded requests", async () => {
  const f = fixture({ copy: true }), saved = [];
  const r = await executeCopy(f, { persist: async m => saved.push(structuredClone(m)) });
  assert.equal(r.status, "passed");
  assert.deepEqual(r.copyObservations.map(o => [o.shape, o.status, o.semanticVerified]),
    [["string", "accepted", true], ["array", "accepted", true], ["array", "accepted", true]]);
  assert.deepEqual(f.calls.filter(c => c.params._function).map(c => c.data.select_records),
    ["A", ["A"], ["A", "AAAA"]]);
  const destinationCreate = f.calls.find(c => c.method === "POST" &&
    c.data?.fqdn === "wapi-copy-dst-fixture123.invalid");
  assert.ok(destinationCreate);
  assert.ok(f.calls.filter(c => c.params._function).every(c =>
    c.data.destination_zone === "zone_auth/ref2" &&
    c.data.destination_zone !== destinationCreate.data.fqdn));
  assert.equal(f.objects.size, 0);
  assert.equal(Math.max(...saved.map(m => m.entries.length)), 7);
  assert.ok(saved.every(m => new Set(m.entries.map(e => `${e.type}|${e.name}`)).size === m.entries.length));
  assert.ok(r.audit.filter(a => a.phase === "validation").length <= 128);
  assert.ok(r.audit.filter(a => a.phase === "cleanup").length <= 32);
  assert.equal(r.audit.filter(a => a.operation === "copy-owned-records").length, 3);
  assert.ok(!f.calls.some(c => /restart|zone_rp|member|threat|interface/.test(c.endpoint)));
  const refs = saved.filter(m => m.entries.length === 7).map(m => m.entries[5].ref).filter(Boolean);
  assert.ok(new Set(refs).size > 1, "fresh copies replace stale refs");
  // Exact observed request counts keep the explicit budget reviewable.
  assert.equal(r.audit.filter(a => a.phase === "validation").length, 80);
  assert.equal(r.audit.filter(a => a.phase === "cleanup").length, 21);
});
for (const partialCopy of [false, true]) {
  test(`rejected scalar is independent, no hidden fallback; partial writes=${partialCopy}`, async () => {
    const f = fixture({ copy: true, rejectScalar: true, partialCopy });
    const r = await executeCopy(f);
    assert.equal(r.status, "passed");
    assert.deepEqual(r.copyObservations.map(o => o.status), ["rejected", "accepted", "accepted"]);
    assert.equal(f.calls.filter(c => c.params._function).length, 3);
    assert.equal(f.objects.size, 0);
  });
}
test("all rejected shapes are inconclusive rather than passed", async () => {
  const f = fixture({ copy: true, rejectAll: true });
  const r = await executeCopy(f);
  assert.equal(r.status, "inconclusive");
  assert.equal(r.cleanup, "passed");
});
for (const [label, body, expected] of [
  ["destination reference", JSON.stringify({ code: "Client.Ibap.Proto",
    Error: "Invalid destination_zone: expected object reference zone not found" }),
  { format: "json-object", safeCode: "Client.Ibap.Proto", knownFieldsMentioned: ["destination_zone"],
    reasonHints: ["reference", "object", "zone", "not_found", "invalid", "expected"] }],
  ["selection type", JSON.stringify({ text: "select_records expected string, not array or list",
    code: "INVALID_TYPE" }),
  { format: "json-object", safeCode: "INVALID_TYPE", knownFieldsMentioned: ["select_records"],
    reasonHints: ["expected", "string", "array", "list"] }],
  ["malformed", "{unparseable secret-response",
  { format: "opaque", knownFieldsMentioned: [], reasonHints: [] }],
  ["secrets", JSON.stringify({ code: "Bearer secret-token /record:a/ref",
    Error: "Invalid destination_zone secret-password user@example.invalid 192.0.2.40 " +
      "wapi-copy-src-fixture123.invalid record:a/secretref Basic abc-secret Bearer xyz-secret",
    unexpected: "select_records expected reference" }),
  { format: "json-object", knownFieldsMentioned: ["destination_zone"], reasonHints: ["invalid"] }]
]) {
  test(`copy diagnostic summarizes ${label} without response text or selection claims`, async () => {
    const f = fixture({ copy: true, rejectAll: true, copyErrorBody: body });
    const persisted = [];
    const r = await executeCopy(f, { persist: async (_m, result) => persisted.push(structuredClone(result)) });
    assert.equal(r.status, "inconclusive");
    assert.equal(r.cleanup, "passed");
    assert.equal(r.copyObservations.length, 3);
    for (const observation of r.copyObservations) {
      assert.equal(observation.status, "rejected");
      assert.equal(observation.semanticVerified, false);
      assert.deepEqual(observation.errorSummary, expected);
    }
    const serialized = JSON.stringify(persisted);
    for (const forbidden of ["secret-response", "secret-password", "user@example.invalid",
      "secretref", "abc-secret", "xyz-secret", "secret-token"])
      assert.ok(!serialized.includes(forbidden));
    assert.equal(f.calls.filter(c => c.params._function).length, 3);
    assert.ok(f.calls.filter(c => c.params._function).every(c =>
      c.data.destination_zone === "zone_auth/ref2"));
  });
}
test("copy lost response reconciles intents without retry", async () => {
  const f = fixture({ copy: true, lostCopy: true });
  const r = await executeCopy(f);
  assert.equal(r.status, "failed");
  assert.equal(r.cleanup, "passed");
  assert.equal(f.objects.size, 0);
  assert.equal(f.calls.filter(c => c.params._function).length, 1);
});
test("copy without ownership never loosens ownership or deletes parent zone", async () => {
  const f = fixture({ copy: true, copyWithoutOwner: true });
  const r = await executeCopy(f);
  assert.equal(r.status, "failed");
  assert.equal(r.cleanup, "failed");
  assert.ok([...f.objects.values()].some(v => v.fqdn === "wapi-copy-dst-fixture123.invalid"));
  assert.ok(!f.calls.some(c => c.method === "DELETE" &&
    c.endpoint === [...f.objects.values()].find(v => v.fqdn)?._ref));
});
for (const option of ["copyExtraAAAA", "changeSentinel", "enableZone", "changeSource"]) {
  test(`copy fails closed for ${option}`, async () => {
    const f = fixture({ copy: true, [option]: true });
    const r = await executeCopy(f);
    assert.equal(r.status, "failed");
    assert.equal(f.calls.filter(c => c.params._function).length, 1);
    assert.equal(r.cleanup, "passed");
    assert.equal(f.objects.size, 0);
  });
}
test("copy prerequisites do not become standard prerequisites", async () => {
  assert.equal((await executeCopy(fixture())).status, "blocked");
  assert.equal((await execute(fixture())).status, "passed");
});
test("reordered seven-entry copy manifest recovers only generated identities", async () => {
  const f = fixture({ copy: true, copyWithoutOwner: true });
  let manifest;
  await executeCopy(f, { persist: async m => { manifest = structuredClone(m); } });
  for (const v of f.objects.values()) v.comment = manifest.owner;
  manifest.entries.reverse();
  const r = await executeCopy(f, { mode: "recover", manifest });
  assert.equal(r.status, "passed");
  assert.equal(f.objects.size, 0);
  manifest.entries[0].name = "foreign.invalid";
  await assert.rejects(executeCopy(f, { mode: "recover", manifest }), /INVALID_MANIFEST/);
});

test("dry run never calls transport; host and opt-in gates precede requests", async () => {
  const transport = () => assert.fail("unexpected network");
  assert.equal((await runLab({ env, transport })).status, "dry-run");
  await assert.rejects(runLab({ env: { ...env, WAPI_HOST: "other" }, transport }), /HOST_NOT_ALLOWLISTED/);
  await assert.rejects(runLab({ env: { WAPI_HOST: HOST }, mode: "run", transport }), /OPT_IN/);
});
test("wrong root version aborts before any mutation", async () => {
  const f = fixture({ version: "2.13" });
  assert.equal((await execute(f)).reason, "VERSION_MISMATCH");
  assert.equal(f.calls.length, 1);
});
test("documented create reference dictionary allows UUID extras", async () => {
  const f = fixture({ createResponse: ref => ({ _ref: ref, uuid: "fixture" }) });
  assert.equal((await execute(f)).status, "passed");
  assert.equal(f.objects.size, 0);
});
for (const dictionaryPut of [false, true]) {
  test(`mutable A and RPZ references are saved before reread: dictionary=${dictionaryPut}`, async () => {
    const f = fixture({ moveRefs: true, dictionaryPut });
    const saved = [];
    const r = await execute(f, { persist: async m => saved.push(JSON.parse(JSON.stringify(m))) });
    assert.equal(r.status, "passed");
    assert.equal(f.objects.size, 0);
    for (const c of f.calls.filter(c => c.method === "PUT")) {
      assert.ok(!f.calls.some(next => next.method === "GET" && next.endpoint === c.endpoint &&
        f.calls.indexOf(next) > f.calls.indexOf(c)));
    }
    assert.ok(saved.some(m => m.entries.some(e => e.ref === "record:a/ref4")));
  });
}
for (const option of ["lostPut", "malformedPut"]) {
  test(`${option} after committed mutable-ref PUT reconciles without retry`, async () => {
    const f = fixture({ moveRefs: true, [option]: true });
    const r = await execute(f);
    assert.equal(r.status, "failed");
    assert.equal(r.cleanup, "passed");
    assert.equal(f.objects.size, 0);
    assert.equal(f.calls.filter(c => c.method === "PUT").length, 1);
  });
}
test("malformed create references remain ambiguous and reconcile for cleanup", async () => {
  for (const createResponse of [
    ref => [ref], ref => [{ _ref: ref }], () => null, () => ({}),
    () => ({ _ref: 123 }), ref => ({ _ref: { _ref: ref } }),
    () => ({ _ref: "zone_auth/../existing" })
  ]) {
    const f = fixture({ createResponse });
    const r = await execute(f);
    assert.equal(r.reason, "AMBIGUOUS_CREATE");
    assert.equal(r.status, "failed");
    assert.equal(r.cleanup, "passed");
    assert.equal(f.objects.size, 0);
  }
});
test("CRUD, regex, RPZ payload and collection-only access; cleanup reverses dependencies", async () => {
  const f = fixture();
  const r = await execute(f);
  assert.equal(r.status, "passed");
  assert.equal(r.cleanup, "passed");
  assert.equal(f.objects.size, 0);
  const rpz = f.calls.find(c => c.endpoint === "zone_rp" && c.method === "POST");
  assert.equal(rpz.data.disable, true);
  assert.equal(rpz.data.rpz_policy, "GIVEN");
  assert.equal(rpz.data.rpz_type, "LOCAL");
  assert.ok(!("primary_type" in rpz.data));
  assert.ok(!("substitute_name" in rpz.data));
  assert.ok(f.calls.filter(c => c.endpoint === "allrpzrecords").every(c => c.method === "GET"));
  assert.ok(f.calls.filter(c => c.endpoint === "allrpzrecords").every(c => !("comment" in c.params)));
  assert.deepEqual(f.calls.filter(c => c.method === "DELETE").map(c => c.endpoint.split("/")[0]),
    ["record:rpz:cname", "record:host", "record:a", "record:a", "zone_rp", "zone_auth"]);
  assert.equal(r.checks.find(c => c.check === "no-match").status, "passed");
  assert.deepEqual({ ...r.checks.find(c => c.check === "unsupported-negated-regex"), pattern: undefined },
    { check: "unsupported-negated-regex", pattern: undefined, status: "passed",
      support: false, outcome: "rejected", httpStatus: 400 });
  assert.equal(r.checks.find(c => c.check === "invalid-regex").httpStatus, 400);
  assert.deepEqual(r.checks.find(c => c.check === "rpz-crud-and-aggregate"), {
    check: "rpz-crud-and-aggregate", status: "passed", associationMatches: true,
    associationRepresentation: "reference-string",
    nameMatchesRecord: false, nameRepresentation: "relative"
  });
  const aggregate = f.calls.find(c => c.endpoint === "allrpzrecords");
  assert.deepEqual(Object.keys(aggregate.params).filter(k => !k.startsWith("_")).sort(), ["view", "zone"]);
  assert.equal(aggregate.params._return_fields, "name,view,zone,comment,type,record");
  assert.ok(!f.calls.some(c => c.endpoint.startsWith("allrpzrecords/")));
});
test("aggregate requires exact record association, type, owner and context, not synthetic ref", async () => {
  for (const aggregateOverride of [
    { record: undefined }, { record: [] }, { record: [{ _ref: "record:rpz:cname/ref5" }] },
    { record: "record:rpz:cname/wrong" },
    { record: "record:rpz:cname/wrong", _ref: "record:rpz:cname/ref5" },
    { type: "record:rpz:a" }, { comment: "other" }, { view: "other" },
    { zone: "other.invalid" }, { name: "" }
  ]) {
    const f = fixture({ aggregateOverride });
    const r = await execute(f);
    assert.equal(r.status, "failed");
    assert.equal(r.reason, "RPZ_COLLECTION_MISMATCH");
    assert.equal(r.cleanup, "passed");
    assert.equal(f.objects.size, 0);
  }
});
test("expanded aggregate association validates full nested owned identity and canonical", async () => {
  const f = fixture({ expandedAssociation: true, moveRefs: true });
  const r = await execute(f);
  assert.equal(r.status, "passed");
  const check = r.checks.find(c => c.check === "rpz-crud-and-aggregate");
  assert.equal(check.associationRepresentation, "expanded-object");
  assert.equal(check.associationMatches, true);
  assert.equal(check.nameRepresentation, "relative");
  for (const nestedOverride of [
    { comment: "other" }, { name: "other.invalid" }, { view: "other" },
    { canonical: "wrong.invalid" }, { rp_zone: "wrong.invalid" },
    { _ref: "record:rpz:cname/wrong" }
  ]) {
    const g = fixture({ expandedAssociation: true, nestedOverride });
    const failed = await execute(g);
    assert.equal(failed.status, "failed");
    assert.equal(failed.cleanup, "passed");
    assert.equal(g.objects.size, 0);
    assert.ok(!failed.checks.some(c => c.check === "rpz-crud-and-aggregate"));
  }
});
test("unsupported negation success and malformed regex server failure cannot pass", async () => {
  for (const [option, reason] of [
    ["acceptUnsupportedNegation", "UNSUPPORTED_NEGATED_REGEX_NOT_REJECTED"],
    ["invalidRegex500", "INVALID_REGEX_NOT_REJECTED"]
  ]) {
    const f = fixture({ [option]: true });
    const r = await execute(f);
    assert.equal(r.status, "failed");
    assert.equal(r.reason, reason);
    assert.equal(r.checks.find(c => c.check === "no-match").status, "passed");
    assert.equal(r.cleanup, "passed");
    assert.equal(f.objects.size, 0);
  }
});
for (const option of ["partial", "timeout", "regexError", "rpzBlocked"]) {
  test(`${option}: cleanup still runs; errors are not empty matches`, async () => {
    const f = fixture({ [option]: true });
    const r = await execute(f);
    assert.equal(r.status, option === "rpzBlocked" ? "blocked" : "failed");
    assert.equal(r.cleanup, "passed");
    assert.equal(f.objects.size, 0);
    assert.ok(!JSON.stringify(r).includes("must-not-escape"));
    if (option === "rpzBlocked")
      assert.ok(r.checks.some(c => c.check === "authoritative-crud-and-regex" && c.status === "passed"));
  });
}
test("ownership mismatch prevents deletion; failed cleanup is failure", async () => {
  const f = fixture({ mismatch: true });
  const r = await execute(f);
  assert.equal(r.status, "failed");
  assert.equal(r.cleanup, "failed");
  assert.ok(!f.calls.some(c => c.method === "DELETE" && c.endpoint.startsWith("record:a/")));
  assert.ok(!f.calls.some(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")));
  const g = fixture({ cleanupFailure: true });
  assert.equal((await execute(g)).cleanup, "failed");
});
test("unknown RPZ errors fail, recognized prerequisites block; audit is bounded and sanitized", async () => {
  const r = await execute(fixture({ rpzUnknown: true }));
  assert.equal(r.status, "failed");
  assert.equal(r.reason, "HTTP_ERROR");
  assert.ok(r.audit.length <= 96);
  assert.equal(r.audit[0].object, "root");
  assert.ok(r.audit.some(a => a.status === 400 && a.error === "HTTP_ERROR"));
  assert.ok(!JSON.stringify(r).includes("Invalid field"));
});
test("RPZ child ownership change preserves its parent but independently cleans auth fixtures", async () => {
  const f = fixture({ mismatchRPZ: true });
  const r = await execute(f);
  assert.equal(r.cleanup, "failed");
  const deleted = f.calls.filter(c => c.method === "DELETE").map(c => c.endpoint.split("/")[0]);
  assert.ok(!deleted.includes("zone_rp"));
  assert.ok(!deleted.includes("record:rpz:cname"));
  assert.ok(deleted.includes("zone_auth"));
});
test("dry-run provides plan and approved TLS flag", async () => {
  const r = await runLab({ env: { ...env, WAPI_ALLOW_INSECURE_TLS: "1" } });
  assert.equal(r.tlsVerification, false);
  assert.equal(r.plan.length, 6);
  assert.equal((await runLab({ env: { ...env, WAPI_INSECURE_TLS: "1" } })).tlsVerification, true);
});
test("host captures bounded projection evidence with readonly extras and mutable references", async () => {
  const f = fixture({ hostReferenceProjection: true, hostExtraKeys: true, moveRefs: true });
  const r = await execute(f);
  assert.equal(r.status, "passed");
  assert.equal(r.hostShapeObservations.length, 16);
  const post = f.calls.find(c => c.endpoint === "record:host" && c.method === "POST");
  assert.equal(post.data.disable, true);
  assert.equal(post.data.ipv6addrs[0].configure_for_dhcp, false);
  const put = f.calls.find(c => c.endpoint.startsWith("record:host/") && c.method === "PUT");
  assert.equal(put.data.ipv4addrs[0].ipv4addr, "192.0.2.31");
  assert.equal(put.data.ipv6addrs[0].ipv6addr, "2001:db8::31");
  assert.equal(put.data.ipv6addrs[0].configure_for_dhcp, false);
  const defaults = r.hostShapeObservations.filter(o => o.projection === "default");
  assert.ok(defaults.every(o => o.itemsRepresentation === "reference-strings" &&
    !o.expectedValuesVerified && !o.DHCPflagsVerified));
  const explicit = r.hostShapeObservations.filter(o => o.projection === "explicit");
  assert.ok(explicit.every(o => o.expectedValuesVerified && !o.DHCPflagsVerified));
  assert.ok(r.hostShapeObservations.filter(o => o.projection === "nested")
    .every(o => o.expectedValuesVerified && o.DHCPflagsVerified));
  assert.ok(!JSON.stringify(r.hostShapeObservations).includes("192.0.2."));
  assert.ok(!f.calls.some(c => /^record:host_ipv[46]addr/.test(c.endpoint)));
  assert.ok(r.audit.filter(a => a.phase === "validation").length <= 64);
  assert.ok(r.audit.filter(a => a.phase === "cleanup").length <= 32);
});
for (const option of ["hostWrongIP", "hostWrongDHCP", "hostOwnershipMismatch"]) {
  test(`${option} fails host verification without child-object calls`, async () => {
    const f = fixture({ [option]: true });
    const r = await execute(f);
    assert.equal(r.status, "failed");
    assert.ok(!r.checks.some(c => c.check === "host-address-shape-observations"));
    assert.ok(!f.calls.some(c => /^record:host_ipv[46]addr/.test(c.endpoint)));
    if (option === "hostOwnershipMismatch") {
      assert.equal(r.cleanup, "failed");
      assert.ok(!f.calls.some(c => c.method === "DELETE" && c.endpoint.startsWith("zone_auth/")));
    } else assert.equal(r.cleanup, "passed");
  });
}
test("host identity is recoverable in reordered manifest and protects only its parent", async () => {
  const { f, m } = recoveryFixture();
  const host = { type: "record:host", name: "host.wapi-qa-fixture123.invalid", ref: "record:host/current" };
  m.entries.unshift(host);
  f.objects.set(host.ref, { _ref: host.ref, name: host.name, view: m.view, comment: "changed" });
  const r = await execute(f, { mode: "recover", manifest: m });
  assert.equal(r.cleanup, "failed");
  assert.ok(!f.calls.some(c => c.method === "DELETE" && c.endpoint === "zone_auth/parent"));
  assert.ok(f.calls.some(c => c.method === "DELETE" && c.endpoint === "zone_rp/independent"));
});
test("missing or noninteger HTTP status never passes", async () => {
  for (const statusCode of [undefined, "200", 0, 600]) {
    const f = fixture();
    const r = await execute(f, { transport: async (...args) => ({
      ...await f.transport(...args), statusCode
    }) });
    assert.equal(r.status, "failed");
    assert.equal(r.reason, "INVALID_HTTP_STATUS");
  }
});
test("view control characters rejected in recovery", async () => {
  const m = { ...context("fixture123"), view: "default\n" };
  await assert.rejects(execute(fixture(), { mode: "recover", manifest: m }), /INVALID_MANIFEST/);
  await assert.rejects(assertSafeOutput("/outside"), /INVALID_OUTPUT_PATH/);
});
test("fixed output rejects symlink in parents, run directory, or result/recovery files", async () => {
  const directory = `${OUTPUT}fixture123`;
  for (const link of [directory, OUTPUT.replace(/\/$/, ""), `${directory}/result.json`,
    `${directory}/recovery.json`]) {
    await assert.rejects(assertSafeOutput(directory, async target => ({
      isSymbolicLink: () => target === link,
      isFile: () => target !== link
    })), /OUTPUT_SYMLINK_REFUSED|NONREGULAR_OUTPUT_REFUSED/);
  }
});
test("HTTPS transport sends JSON, observes TLS opt-in, caps streams and never follows redirects", async () => {
  for (const oversized of [false, true]) {
    let settings, sent, destroyed = false, count = 0;
    const request = (config, callback) => {
      settings = config;
      count++;
      const req = new EventEmitter();
      req.destroy = () => { destroyed = true; };
      req.end = (body) => {
        sent = body;
        const res = new EventEmitter();
        res.destroy = () => {};
        res.statusCode = 302;
        callback(res);
        res.emit("data", oversized ? Buffer.alloc(1048577) : Buffer.from("{}"));
        res.emit("end");
      };
      return req;
    };
    const transport = createTransport({ host: HOST, username: "fixture", password: "<fixture-password>",
      allowInsecureTls: true }, request);
    const pending = transport("/fixture", "POST", { value: 1 });
    if (oversized) { await assert.rejects(pending, /RESPONSE_TOO_LARGE/); assert.equal(destroyed, true); }
    else assert.equal((await pending).statusCode, 302);
    assert.equal(count, 1);
    assert.equal(settings.rejectUnauthorized, false);
    assert.equal(settings.headers["Content-Length"], Buffer.byteLength(sent));
  }
});
test("recovery rejects arbitrary identities and version mismatch cannot delete", async () => {
  const m = { ...context("fixture123"), view: "default",
    entries: [{ type: "zone_auth", name: "existing.invalid", ref: "zone_auth/other" }] };
  await assert.rejects(execute(fixture(), { mode: "recover", manifest: m }), /INVALID_MANIFEST/);
  m.entries = [{ type: "zone_auth", name: "wapi-qa-fixture123.invalid", ref: "zone_auth/ref1" }];
  const f = fixture({ version: "2.13" });
  const r = await execute(f, { mode: "recover", manifest: m });
  assert.equal(r.status, "failed");
  assert.ok(!f.calls.some(c => c.method === "DELETE"));
});
function recoveryFixture() {
  const f = fixture();
  const m = { ...context("fixture123"), view: "default", entries: [] };
  for (const [type, name, ref] of [
    ["record:a", "alpha.wapi-qa-fixture123.invalid", "record:a/fresh"],
    ["zone_auth", "wapi-qa-fixture123.invalid", "zone_auth/parent"],
    ["zone_rp", "wapi-rpz-fixture123.invalid", "zone_rp/independent"]
  ]) {
    m.entries.push({ type, name, ref: type === "record:a" ? "record:a/stale" : ref });
    f.objects.set(ref, { _ref: ref, [type.startsWith("zone_") ? "fqdn" : "name"]: name,
      view: m.view, comment: m.owner });
  }
  // Parent first when simply reversed: dependency ordering must override this.
  return { f, m };
}
test("stale recovery reference reconciles singleton and cleans reordered manifest", async () => {
  const { f, m } = recoveryFixture();
  const r = await execute(f, { mode: "recover", manifest: m });
  assert.equal(r.status, "passed");
  assert.equal(f.objects.size, 0);
  assert.equal(f.calls.find(c => c.method === "DELETE").endpoint, "record:a/fresh");
});
for (const option of ["changedOwner", "multiple", "non404", "persistFailure"]) {
  test(`recovery ${option} preserves dependent parent and cleans independent zone`, async () => {
    const { f, m } = recoveryFixture();
    if (option === "changedOwner") f.objects.get("record:a/fresh").comment = "other-owner";
    if (option === "multiple") f.objects.set("record:a/duplicate",
      { ...f.objects.get("record:a/fresh"), _ref: "record:a/duplicate" });
    const transport = async (...args) => {
      if (option === "non404" && args[0].includes("record:a/stale?"))
        return { statusCode: 503, body: "{}" };
      return f.transport(...args);
    };
    const r = await execute(f, { mode: "recover", manifest: m, transport,
      persist: async () => {
        if (option === "persistFailure") throw new Error("fixture persistence failure");
      } }).catch(error => ({ status: "failed", cleanup: "failed" }));
    assert.equal(r.cleanup, "failed");
    assert.ok(!f.calls.some(c => c.method === "DELETE" && c.endpoint === "zone_auth/parent"));
    assert.ok(f.calls.some(c => c.method === "DELETE" && c.endpoint === "zone_rp/independent"));
    if (option === "non404")
      assert.ok(!f.calls.some(c => c.endpoint === "record:a"));
  });
}
