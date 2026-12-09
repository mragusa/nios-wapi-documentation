import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { EventEmitter } from "node:events";
import { createHash, randomBytes } from "node:crypto";
import { SNAPSHOT_SHA as productionSHA, plan as productionPlan } from "./live-schema-inventory.mjs";

const productionURL = new URL("./live-schema-inventory.mjs", import.meta.url);
const productionSource = await fs.readFile(productionURL, "utf8");
const fixture = {
  target: "10.113.21.86", wapiVersion: "2.14", source: "authenticated-root-schema-GET",
  httpStatus: 200, mutations: 0,
  objects: Array.from({ length: 280 }, (_, index) => ({
    object: `schema${String(index + 1).padStart(3, "0")}`,
    disposition: index < 264 ? "unreviewed-no-object-execution" : "explicitly-blocked-no-probes",
    fieldCoverage: "not-probed"
  }))
};
const bytes = Buffer.from(JSON.stringify(fixture));
const digest = value => createHash("sha256").update(value).digest("hex");

// Closed test-only source loader: no disk writes or production seal override.
// Re-sealing mutated fixtures lets tests reach structural validation as well as
// the checksum guard. Native data imports preserve ordinary JS prototypes.
async function loadFixtureModule(fixtureBytes) {
  const declaration = `export const SNAPSHOT_SHA = "${productionSHA}";`;
  assert.equal(productionSource.split(declaration).length, 2);
  const source = productionSource.replace(declaration,
    `export const SNAPSHOT_SHA = "${digest(fixtureBytes)}";`)
    .replace(/from "(\.\/[^"]+)"/g, (_match, relative) =>
      `from ${JSON.stringify(new URL(relative, productionURL).href)}`)
    .replaceAll("import.meta.url", JSON.stringify(productionURL.href));
  return import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
}
const { plan, project, settings, schemaReader, runBatch, parseArgs, SNAPSHOT_SHA } = await loadFixtureModule(bytes);
const cfg = { host: "10.113.21.86", username: "test-user", password: randomBytes(24).toString("hex"), insecure: false };
const metadata = object => ({ type: object, fields: [{ name: "name", type: ["string"],
  supports: "rwus", searchable_by: "=~", description: "SECRET", default: "SECRET",
  enum_values: ["SECRET"] }] });
const response = object => ({ statusCode: 200, body: JSON.stringify(metadata(object)) });
const objectFromRoute = route => route.split("/")[3].split("?")[0];

test("portable synthetic fixture needs no ignored artifact and production seal stays immutable", async () => {
  assert.equal(productionSHA, "82e5b96bcdf9bbd2ef659db96394772132ada9ff57f7e91f0f0aedf9fc13b998");
  assert.notEqual(SNAPSHOT_SHA, productionSHA);
  assert.equal(SNAPSHOT_SHA, digest(bytes));
  assert.equal(plan(bytes, { limit: 1 }).objects[0], "schema001");
  assert.throws(() => productionPlan(bytes));
  let calls = 0;
  await assert.rejects(runBatch({ bytes: Buffer.concat([bytes, Buffer.from("\n")]), cfg,
    read: async () => { calls++; } }));
  assert.equal(calls, 0);
});

test("sealed plan sorts exact inventory and independently excludes all denied objects", () => {
  const batch = plan(bytes, { limit: 32 });
  assert.equal(batch.snapshotSHA, SNAPSHOT_SHA);
  assert.equal(batch.inventoryCount, 280);
  assert.equal(batch.allowedCount, 264);
  assert.equal(batch.excludedCount, 16);
  assert.deepEqual(batch.objects, [...batch.objects].sort());
  const all = [];
  for (let offset = 0; offset < 264; offset += 32) all.push(...plan(bytes, { offset, limit: 32 }).objects);
  assert.equal(new Set(all).size, 264);
  assert.ok(all.every(id => !/threatprotection|restart/.test(id)));
  const blocked = JSON.parse(bytes).objects.filter(o => o.disposition === "explicitly-blocked-no-probes");
  assert.ok(blocked.every(o => !all.includes(o.object)));
});

test("invalid final entry, disposition, target, version and duplicate fail before any request", async () => {
  for (const change of [
    root => { root.objects.at(-1).object = "../escape"; },
    root => { root.objects.at(-1).object = 123; },
    root => { root.objects.at(-1).disposition = "approved"; },
    root => { root.target = "elsewhere"; },
    root => { root.wapiVersion = "2.13.7"; },
    root => { root.objects.at(-1).object = root.objects[0].object; },
    root => { root.objects[root.objects.length - 1] = null; },
    root => { root.objects = Array(513).fill(root.objects[0]); },
    root => { root.source = "untrusted"; },
    root => { root.objects.at(-1).fieldCoverage = "observed"; }
  ]) {
    const root = JSON.parse(bytes); change(root);
    const mutated = Buffer.from(JSON.stringify(root));
    // Original seal rejects changed bytes; matching test seal must still reject
    // malformed structure, including a bad final entry beyond batch selection.
    for (const run of [runBatch, (await loadFixtureModule(mutated)).runBatch]) {
      let calls = 0;
      await assert.rejects(run({ bytes: mutated, cfg, limit: 1,
        read: async () => { calls++; } }));
      assert.equal(calls, 0);
    }
  }
});

test("matching fixture seal cannot admit independently denied regex routes", async () => {
  const root = JSON.parse(bytes);
  root.objects[0].object = "threatprotection:synthetic";
  root.objects[1].object = "grid:servicerestart:synthetic";
  const mutated = Buffer.from(JSON.stringify(root));
  const module = await loadFixtureModule(mutated);
  const batch = module.plan(mutated, { limit: 32 });
  assert.equal(batch.allowedCount, 262);
  assert.equal(batch.excludedCount, 18);
  assert.ok(batch.objects.every(object => !/threatprotection|restart/.test(object)));
});

test("hard batch and offset caps; strict CLI defaults and no caller routes", () => {
  for (const options of [{ limit: 0 }, { limit: 33 }, { offset: -1 }, { offset: 265 }, { limit: 1.5 }])
    assert.throws(() => plan(bytes, options));
  assert.equal(plan(bytes, { offset: 264 }).objects.length, 0);
  assert.deepEqual(parseArgs([]), { run: false, offset: 0, limit: 16 });
  for (const args of [["--host", "elsewhere"], ["--limit", "33", "--limit", "1"],
    ["--offset", "-1"], ["--run", "--run"], ["--limit", "1.0"]]) assert.throws(() => parseArgs(args));
});

test("metadata strips all values and retains only bounded top-level descriptors", () => {
  const source = metadata("network");
  source.fields[0].fields = [{ name: "secret_nested" }];
  const result = project(source, "network"), serialized = JSON.stringify(result);
  assert.equal(result.fieldCount, 1);
  assert.equal(result.fields[0].enum.count, 1);
  assert.match(result.fields[0].enum.sha256, /^[a-f0-9]{64}$/);
  assert.ok(!serialized.includes("SECRET"));
  assert.ok(!serialized.includes("secret_nested"));
  source.fields[0].type = ["future-secret-type"];
  source.fields[0].supports = "arbitrary";
  source.fields[0].searchable_by = "arbitrary";
  assert.deepEqual(project(source, "network").fields[0].type, { status: "unknown" });
});

test("missing, duplicate, malformed descriptors and enum overflow reject", () => {
  for (const value of [{ type: "network" }, { type: "network", fields: [null] },
    { type: "network", fields: [{ name: "name" }, { name: "name" }] },
    { type: "network", fields: [{ name: "bad/name" }] },
    { type: "network", fields: [{ name: "name", enum_values: Array(4097).fill("x") }] },
    { type: "other", fields: [] }]) assert.throws(() => project(value, "network"));
});

test("sequential batch fixed routes, exact cap, and partial evidence", async () => {
  let active = 0, maximum = 0, calls = 0;
  const report = await runBatch({ bytes, cfg, limit: 32, read: async route => {
    active++; maximum = Math.max(maximum, active); calls++;
    assert.match(route, /^\/wapi\/v2\.14\/[a-z0-9_:]+\?_schema=1&_schema_version=2$/);
    await Promise.resolve(); active--;
    return response(objectFromRoute(route));
  } });
  assert.equal(maximum, 1);
  assert.equal(calls, 32);
  assert.equal(report.completed, 32);
  assert.equal(report.snapshotSHA, SNAPSHOT_SHA);
  calls = 0;
  const partial = await runBatch({ bytes, cfg, limit: 3, read: async route =>
    ++calls === 2 ? { statusCode: 403, body: "SECRET" } : response(objectFromRoute(route)) });
  assert.equal(calls, 2);
  assert.equal(partial.completed, 1);
  assert.equal(partial.attempted, 2);
  assert.equal(partial.outcome, "blocked");
  assert.ok(!JSON.stringify(partial).includes("SECRET"));
});

test("all failure paths stop without retries or raw error leakage", async () => {
  const cases = [
    async () => ({ statusCode: 429, body: "SECRET" }),
    async () => ({ statusCode: 302, body: "SECRET" }),
    async () => ({ statusCode: 200, body: "SECRET" }),
    async () => ({ statusCode: 200, body: "{}" }),
    async () => ({ statusCode: 200, body: "x".repeat(1048577) }),
    async () => { throw Object.assign(Error("SECRET"), { code: "TIMEOUT" }); },
    async () => { throw Error("SECRET"); }
  ];
  for (const read of cases) {
    let calls = 0;
    const report = await runBatch({ bytes, cfg, limit: 3, read: async route => { calls++; return read(route); } });
    assert.equal(calls, 1);
    assert.equal(report.completed, 0);
    assert.equal(report.outcome, "blocked");
    assert.ok(!JSON.stringify(report).includes("SECRET"));
  }
});

test("settings reject other hosts/versions and default to verified TLS", () => {
  const env = { WAPI_HOST: cfg.host, WAPI_USERNAME: cfg.username, WAPI_PASSWORD: cfg.password };
  assert.equal(settings(env).insecure, false);
  assert.equal(settings({ ...env, WAPI_ALLOW_INSECURE_TLS: "1" }).insecure, true);
  for (const change of [{ WAPI_HOST: "elsewhere" }, { WAPI_VERSION: "2.13.7" },
    { WAPI_ALLOW_INSECURE_TLS: "yes" }, { WAPI_PASSWORD: `${cfg.password}\n` }])
    assert.throws(() => settings({ ...env, ...change }));
});

test("transport is fixed HTTPS port GET, no body, redirects, custom host or routes", async () => {
  const batch = plan(bytes, { limit: 1 }), object = batch.objects[0];
  const route = `/wapi/v2.14/${object}?_schema=1&_schema_version=2`;
  let calls = 0;
  const request = (options, callback) => {
    calls++;
    assert.equal(options.hostname, cfg.host);
    assert.equal(options.port, 443);
    assert.equal(options.method, "GET");
    assert.equal(options.rejectUnauthorized, true);
    assert.equal(options.agent, false);
    const req = new EventEmitter();
    req.destroy = () => {};
    req.end = body => {
      assert.equal(body, undefined);
      const res = new EventEmitter(); res.statusCode = 302; res.destroy = () => {};
      callback(res); res.emit("end");
    };
    return req;
  };
  const read = schemaReader(cfg, batch, request);
  assert.throws(() => read(`${route}&nonce=custom`));
  assert.throws(() => read("/wapi/v2.14/network"));
  assert.throws(() => schemaReader({ ...cfg, host: "elsewhere" }, batch, request));
  assert.throws(() => schemaReader(cfg, { objects: ["grid:servicerestart:group"] }, request));
  assert.throws(() => schemaReader(cfg, { ...batch }, request));
  assert.equal((await read(route, "DELETE")).statusCode, 302);
  assert.equal(calls, 1);
});

test("reused transport enforces response byte bound", async () => {
  const batch = plan(bytes, { limit: 1 }), object = batch.objects[0];
  const read = schemaReader(cfg, batch, (_options, callback) => {
    const req = new EventEmitter(); req.destroy = () => {};
    req.end = () => {
      const res = new EventEmitter(); res.statusCode = 200; res.destroy = () => {};
      callback(res); res.emit("data", Buffer.alloc(1048577)); res.emit("end");
    };
    return req;
  });
  await assert.rejects(read(`/wapi/v2.14/${object}?_schema=1&_schema_version=2`),
    error => error.code === "RESPONSE_TOO_LARGE");
});
