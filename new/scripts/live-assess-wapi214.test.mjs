import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { SCHEDULE_OBJECTS, ENUM_OBJECTS, assessSchedule, assessEnum, parseMode } from "./live-assess-wapi214.mjs";
import { config, getSchema, projectSchema, inventoryDiff, assess, OBJECTS, DATA_PROBES } from "./live-assess-wapi214.mjs";

const settings = config({ WAPI_HOST: "10.113.21.86", WAPI_USERNAME: "fixture-user", WAPI_PASSWORD: "<fixture-secret>" });
test("schedule explicit mode and sixteen GET routes", async () => {
  assert.equal(parseMode([]), "default");
  assert.equal(parseMode(["--schedule-schemas"]), "schedule");
  assert.throws(() => parseMode(["--unknown"]));
  assert.throws(() => parseMode(["--schedule-schemas", "extra"]));
  assert.equal(SCHEDULE_OBJECTS.length, 16);
  assert.deepEqual(SCHEDULE_OBJECTS, ["discovery:gridproperties", "discoverytask", "grid:dns",
    "grid:servicerestart:group", "grid:threatinsight", "grid:threatprotection", "ipv6network",
    "ipv6networkcontainer", "ipv6range", "network", "networkcontainer", "notification:rule", "range",
    "vdiscoverytask", "view", "zone_auth"]);
  assert.ok(Object.isFrozen(SCHEDULE_OBJECTS));
  for (const object of SCHEDULE_OBJECTS) {
    const mock = transport('{"fields":[]}');
    await getSchema(settings, object, mock);
    assert.equal(mock.calls[0].method, "GET");
    assert.equal(mock.calls[0].path, `/wapi/v2.14/${object}?_schema=1&_schema_version=2`);
  }
  assert.throws(() => getSchema(settings, "grid:unknown"));
});
test("enum exact frozen allowlist, GET routes and strict CLI modes", async () => {
  assert.equal(parseMode(["--enum-schemas"]), "enum");
  assert.deepEqual(ENUM_OBJECTS, ["grid", "member", "ipv4address", "ipv6address", "pxgrid:endpoint",
    "notification:rest:template", "parentalcontrol:avp", "admingroup", "threatprotection:grid:rule",
    "threatprotection:ruletemplate"]);
  assert.ok(Object.isFrozen(ENUM_OBJECTS));
  for (const args of [["--enum-schemas", "--schedule-schemas"], ["--schedule-schemas", "--enum-schemas"],
    ["--enum-schemas", "--enum-schemas"], ["--enum-schemas", "grid"], ["--enum-schemas=grid"], ["--host=elsewhere"]])
    assert.throws(() => parseMode(args));
  for (const object of ENUM_OBJECTS) {
    const mock = transport('{"fields":[]}');
    await getSchema(settings, object, mock);
    assert.equal(mock.calls[0].method, "GET");
    assert.equal(mock.calls[0].path, `/wapi/v2.14/${object}?_schema=1&_schema_version=2`);
  }
  assert.throws(() => getSchema(settings, "grid?_schema=1"));
  assert.throws(() => getSchema(settings, "grid:unknown"));
});
test("enum root failures abort before object reads or cache retention", async () => {
  for (const result of [{ outcome: "timeout" }, ...[null,
    { requested_version: "2.13", supported_objects: ENUM_OBJECTS },
    { requested_version: "2.14", supported_objects: ["../grid"] },
    { requested_version: "2.14", supported_objects: {} }].map(data => ({ outcome: "json-ok", data }))]) {
    const calls = [];
    const report = await assessEnum(settings, { htmlObjects: [], officialObjects: [],
      probe: async (_settings, object) => { calls.push(object); return result; } });
    assert.deepEqual(calls, [""]);
    assert.equal(report.failures, 1);
    assert.deepEqual(report.counts, { attempted: 1, skipped: 0, failures: 1, freshSchemas: 0, retainedCached: 0 });
  }
});
test("enum sequential fixed batch continues failures, skips, sanitizes and labels original cache", async () => {
  const calls = [];
  let active = false;
  const cached = object => ({ object, outcome: "json-ok", failure: false,
    schema: { status: "parsed", keys: ["fields", "type"], type: object, fields: [], default: "sensitive" } });
  const base = { host: settings.host, version: "v2.14", timestamp: "original-time",
    probes: [{ object: "(root)", schemaStatus: "parsed", versionConfirmed: true },
      cached("network"), cached("grid"), cached("network")] };
  const report = await assessEnum(settings, { htmlObjects: [], officialObjects: [], base,
    artifactSHA: "b".repeat(64), now: () => "fresh-time",
    probe: async (_settings, object) => {
      assert.equal(active, false);
      active = true;
      await Promise.resolve();
      calls.push(object);
      active = false;
      if (!object) return { outcome: "json-ok", data: { requested_version: "2.14",
        supported_objects: ["grid", "member", "ipv4address", "threatprotection:ruletemplate", ...SCHEDULE_OBJECTS] } };
      if (object === "member") return { outcome: "timeout" };
      if (object === "ipv4address") return { outcome: "json-ok", data: { type: object, fields: {} } };
      return { outcome: "json-ok", data: { type: object, fields: [
        { name: "mode", enum_values: ["ONE", "TWO"], default: "sensitive" }], doc: "sensitive" } };
    } });
  assert.deepEqual(calls, ["", "grid", "member", "ipv4address", "threatprotection:ruletemplate"]);
  assert.equal(report.timestamp, "fresh-time");
  assert.deepEqual(report.counts, { attempted: 5, skipped: 6, failures: 2, freshSchemas: 2, retainedCached: 1 });
  assert.equal(report.probes.filter(p => p.object === "grid").length, 1);
  assert.equal(report.probes.find(p => p.object === "grid").provenance, undefined);
  assert.deepEqual(report.probes.find(p => p.object === "grid").schema.fields[0].enum_values, ["ONE", "TWO"]);
  assert.deepEqual(report.probes.find(p => p.object === "network").provenance,
    { artifactSHA: "b".repeat(64), timestamp: "original-time", scope: "cached not fresh" });
  assert.deepEqual(report.probes.find(p => p.object === "network").schema.keys, ["fields", "type"]);
  assert.doesNotMatch(JSON.stringify(report), /sensitive/);
});
test("schedule invalid root aborts", async () => {
  for (const data of [null, { requested_version: "2.13", supported_objects: [] },
    { requested_version: "2.14", supported_objects: ["../bad"] }]) {
    let calls = 0;
    const report = await assessSchedule(settings, { htmlObjects: [], officialObjects: [],
      probe: async () => { calls++; return { outcome: "json-ok", data }; } });
    assert.equal(calls, 1);
    assert.equal(report.failures, 1);
  }
});
test("schedule failure continuation, skips, sanitized cache provenance and fresh precedence", async () => {
  const calls = [];
  const base = { host: settings.host, version: "2.14", timestamp: "fixture-old",
    probes: [{ object: "(root)", schemaStatus: "parsed", versionConfirmed: true },
      ...["network", "sharednetwork"].map(object => ({ object, outcome: "json-ok", failure: false,
        schema: { status: "parsed", keys: ["fields", "type"], type: object,
          fields: [{ keys: ["name", "type", "schema"], name: "name", type: ["string"], doc: "sensitive",
            schema: { keys: ["fields"], fields: [{ keys: ["name", "type"], name: "nested", type: ["string"] }] } }] } })),
      { object: DATA_PROBES[0], outcome: "json-ok", data: "sensitive" }] };
  const report = await assessSchedule(settings, { htmlObjects: [], officialObjects: [], base, artifactSHA: "a".repeat(64),
    probe: async (_settings, object) => {
      calls.push(object);
      if (!object) return { outcome: "json-ok", data: { requested_version: "v2.14",
        supported_objects: ["network", "ipv6network", "range"] } };
      if (object === "range") return { outcome: "timeout" };
      return { outcome: "json-ok", data: object === "ipv6network" ? { fields: {} } :
        { type: object, fields: [], doc: "sensitive", default: "sensitive" } };
    } });
  assert.deepEqual(calls, ["", "ipv6network", "network", "range"]);
  assert.equal(report.failures, 2);
  assert.equal(report.counts.freshSchemas, 1);
  assert.equal(report.counts.retainedCached, 1);
  assert.equal(report.counts.skipped, 13);
  assert.equal(report.probes.filter(p => p.object === "network").length, 1);
  assert.deepEqual(report.probes.find(p => p.object === "sharednetwork").provenance,
    { artifactSHA: "a".repeat(64), timestamp: "fixture-old", scope: "cached not fresh" });
  const retained = report.probes.find(p => p.object === "sharednetwork").schema;
  assert.deepEqual(retained.keys, ["fields", "type"]);
  assert.deepEqual(retained.fields[0].keys, ["name", "schema", "type"]);
  assert.deepEqual(retained.fields[0].schema.keys, ["fields"]);
  assert.deepEqual(retained.fields[0].schema.fields[0].keys, ["name", "type"]);
  assert.doesNotMatch(JSON.stringify(report), /sensitive/);
});
function transport(body, status = 200, hang = false) {
  const calls = [];
  return { calls, request(options, callback) {
    calls.push(options);
    const req = new EventEmitter();
    req.destroy = () => {};
    req.end = () => queueMicrotask(() => {
      if (hang) return;
      const response = new EventEmitter();
      response.statusCode = status;
      response.destroy = () => {};
      callback(response);
      response.emit("data", Buffer.from(body));
      response.emit("end");
    });
    return req;
  } };
}
test("configuration rejects hosts, versions and missing credentials without disclosure", () => {
  for (const env of [{}, { WAPI_HOST: "10.113.21.86/path" }, { WAPI_HOST: "elsewhere" },
    { WAPI_HOST: "10.113.21.86", WAPI_USERNAME: "fixture-user", WAPI_PASSWORD: "<fixture-secret>", WAPI_VERSION: "v2.13" }])
    assert.throws(() => config(env), error => !error.message.includes("fixture-secret"));
  assert.equal(settings.insecure, false);
});
test("GET only, explicit version, no redirect/cookie handling; bounds and sanitized errors", async () => {
  const mock = transport('{"ok":true}');
  assert.equal((await getSchema(settings, "", mock)).outcome, "json-ok");
  assert.equal(mock.calls[0].method, "GET");
  assert.equal(mock.calls[0].path, "/wapi/v2.14/?_schema=1&_schema_version=2");
  assert.equal(mock.calls[0].rejectUnauthorized, true);
  assert.equal(mock.calls[0].headers.Cookie, undefined);
  assert.throws(() => getSchema(settings, "../network"));
  for (const [mocked, options, expected] of [
    [transport("sensitive-error", 302), {}, "http-error"],
    [transport("sensitive-error"), {}, "invalid-json"],
    [transport("sensitive-error"), { maxBytes: 2 }, "response-too-large"],
    [transport("", 200, true), { timeout: 5 }, "timeout"]
  ]) {
    const result = await getSchema(settings, "network", { ...mocked, ...options });
    assert.equal(result.outcome, expected);
    assert.doesNotMatch(JSON.stringify(result), /sensitive-error|fixture-secret|Authorization/);
  }
});
test("documented nested schema and flags retained, sensitive arbitrary values ignored", () => {
  const projection = projectSchema({ type: "sharednetwork", fields: [{ name: "networks", type: ["network"],
    is_array: true, supports: "rwus", searchable_by: ":=", enum_values: ["ONE", "TWO"],
    doc: "sensitive", default: "sensitive", schema: { fields: [{ name: "count", type: ["long"], supports: "r" }] } }],
  password: "<sensitive>", error: "sensitive" });
  assert.equal(projection.fields[0].schema.fields[0].type[0], "long");
  assert.doesNotMatch(JSON.stringify(projection), /sensitive/);
  assert.equal(projectSchema({ fields: {} }).status, "partial");
  assert.equal(projectSchema({ unexpected: "sensitive" }).status, "unparsed");
});
test("deterministic inventory differences", () => {
  assert.deepEqual(inventoryDiff(["b", "a", "a"], ["c", "a"]), { advertisedOnly: ["b"], sourceOnly: ["c"] });
});
test("sequential probes, explicit skips, unknown shape never false absent, failures continue", async () => {
  const calls = [];
  const report = await assess(settings, { htmlObjects: ["network"], officialObjects: ["ipv6network"],
    sourceFields: { network: ["vlan"] }, now: () => "fixture-time",
    probe: async (_settings, object) => {
      calls.push(object);
      return object === "" ? { outcome: "json-ok", data: { requested_version: "2.14", supported_objects: ["network", "ipv6network"] } } :
        object === "network" ? { outcome: "json-ok", data: { type: "network", fields: {} } } : { outcome: "timeout" };
    } });
  assert.deepEqual(calls, ["", "network", "ipv6network", DATA_PROBES[0], DATA_PROBES[2]]);
  assert.equal(report.failures, 4);
  assert.equal(report.probes.find(p => p.object === "network").sourceFieldExistence.vlan, "unknown-unparsed");
  assert.equal(report.counts.skipped, OBJECTS.length - 1);
});
test("data probes retain only counts and symbolic codes including error HTTP outcomes", async () => {
  assert.equal(DATA_PROBES.at(-1), "record:a?_return_fields=name,ipv4addr,view&_max_results=1");
  const projectedTransport = transport('[{"name":"sensitive","ipv4addr":"sensitive","view":"sensitive"}]');
  const projected = await getSchema(settings, DATA_PROBES.at(-1), projectedTransport);
  assert.equal(projectedTransport.calls[0].path, `/wapi/v2.14/${DATA_PROBES.at(-1)}`);
  assert.deepEqual(projected.data, { jsonKind: "array", count: 1 });
  assert.doesNotMatch(JSON.stringify(projected), /sensitive/);
  for (const [body, status, expected] of [
    ['[]', 200, { jsonKind: "array", count: 0 }],
    ['{"result":[{"password":"<sensitive>"}],"next_page_id":"sensitive"}', 200, { jsonKind: "object", count: 1 }],
    ['{"code":"Client.Ibap.Data","text":"sensitive","Error":"sensitive"}', 400, { jsonKind: "object", errorCode: "Client.Ibap.Data" }]
  ]) {
    const result = await getSchema(settings, DATA_PROBES[0], transport(body, status));
    assert.deepEqual(result.data, expected);
    assert.equal(result.httpStatus, status);
    assert.equal(result.outcome, status === 200 ? "json-ok" : "http-error");
    assert.doesNotMatch(JSON.stringify(result), /sensitive/);
  }
});
