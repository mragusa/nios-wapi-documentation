import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { config, getSchema, projectSchema, inventoryDiff, assess, OBJECTS, DATA_PROBES } from "./live-assess-wapi214.mjs";

const settings = config({ WAPI_HOST: "10.113.21.86", WAPI_USERNAME: "fixture-user", WAPI_PASSWORD: "<fixture-secret>" });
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
