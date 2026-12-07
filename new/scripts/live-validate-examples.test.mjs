import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { PROBES, MAX_BYTES, createTransport, runValidation } from "./live-validate-examples.mjs";

const ok = (payload) => ({ statusCode: 200, body: JSON.stringify(payload) });
const schema = () => ok({ requested_version: "v2.13.7",
  supported_objects: [...PROBES.map(({ object }) => object), "network"] });

test("GET-only immutable probes, skips and empty collection passes", async () => {
  const calls = [];
  const report = await runValidation({ transport: async (path) => {
    calls.push(path);
    return calls.length === 1 ? schema() : ok([]);
  } });
  assert.equal(report.failed, 0);
  assert.equal(report.skipped, 3);
  assert.equal(report.blocked, 6);
  assert.equal(report.passed, PROBES.length - 7);
  assert.ok(Object.isFrozen(PROBES) && PROBES.every(Object.isFrozen));
  assert.ok(PROBES.every(({ method }) => method === "GET"));
  assert.ok(!calls.some((path) => /\/fileop\?|\/threatprotection:statistics\?/.test(path)));
  assert.ok(report.results.slice(2).filter((r) => r.outcome === "passed").every((r) => r.count === 0));
});

test("HTTP, JSON, shape, timeout, abort and oversize failures continue through DNS", async () => {
  const failures = [
    { statusCode: 400, body: "<password>" },
    { statusCode: 200, body: "<password>" },
    ok(null),
    Object.assign(new Error("<password>"), { code: "TIMEOUT" }),
    Object.assign(new Error("<password>"), { code: "RESPONSE_ABORTED" }),
    { statusCode: 200, body: " ".repeat(MAX_BYTES + 1) },
    Object.assign(new Error("<password>"), { code: "<password>" })
  ];
  let calls = 0;
  const report = await runValidation({ transport: async () => {
    if (calls++ === 0) return schema();
    const next = failures.shift() || ok({});
    if (next instanceof Error) throw next;
    return next;
  } });
  assert.equal(report.failed, 7);
  assert.equal(report.results.at(-1).object, "member:dns");
  assert.equal(report.results.at(-1).outcome, "passed");
  assert.ok(!JSON.stringify(report).includes("<password>"));
});

test("root schema gates all data requests", async () => {
  for (const response of [
    ok([]), ok({}), ok({ requested_version: "v2.13.7", supported_objects: [] }),
    ok({ requested_version: "v2.14", supported_objects: ["member"] }),
    ok({ requested_version: "v2.13.7", supported_objects: [null] }),
    { statusCode: 302, body: "" }, { statusCode: 200, body: "bad" }
  ]) {
    let calls = 0;
    const report = await runValidation({ transport: async () => { calls++; return response; } });
    assert.equal(calls, 1);
    assert.equal(report.failed, 1);
    assert.equal(report.aborted, true);
    assert.equal(report.passed, 0);
    assert.equal(report.blocked, 0);
    assert.equal(report.results.length, 1);
  }
});

test("appliance version accepts only an optional leading v, not a different version", async () => {
  for (const [requested_version, expected] of [
    ["2.14", "passed"], ["v2.14", "passed"], ["2.13.7", "failed"],
    ["2.14.0", "failed"], ["2.14suffix", "failed"], [2.14, "failed"]
  ]) {
    const report = await runValidation({ version: "v2.14", transport: async (path) =>
      path.includes("?_schema") ? ok({ requested_version, supported_objects: ["member"] }) : ok([]) });
    assert.equal(report.results[0].outcome, expected);
    if (expected === "failed") {
      assert.equal(report.results[0].reason, "VERSION_MISMATCH");
      assert.equal(report.results.length, 1);
    }
  }
});

test("slow opt-in cannot bypass TP block; HTTP400 remains failure for contextual queries", async () => {
  const report = await runValidation({ includeSlowStatistics: true, transport: async (path) => {
    if (path.includes("?_schema")) return schema();
    if (path.includes("/zone_rp?")) return ok([{ fqdn: "rpz.example.invalid" }]);
    if (path.includes("/network?")) return ok([{ _ref: "network/example" }]);
    if (/\/(allrpzrecords|dhcp:statistics)\?/.test(path)) return { statusCode: 400, body: "{}" };
    return ok([]);
  } });
  assert.equal(report.failed, 2);
  assert.equal(report.skipped, 1);
  assert.equal(report.blocked, 6);
  assert.equal(report.results.find((r) => r.object === "threatprotection:statistics").outcome, "blocked");
});

test("existing resource contexts are encoded but never persisted", async () => {
  const fqdn = "private-zone.example.invalid";
  const view = "private view&value";
  const ref = "network/private:10.0.0.0/24/default";
  const calls = [];
  const report = await runValidation({ transport: async (path) => {
    calls.push(path);
    if (path.includes("?_schema")) return schema();
    if (path.includes("/zone_rp?")) return ok([{ fqdn, view }]);
    if (path.includes("/network?")) return ok([{ _ref: ref }]);
    return ok({});
  } });
  assert.ok(calls.includes(`/wapi/v2.13.7/allrpzrecords?_max_results=1&zone=${encodeURIComponent(fqdn)}&view=${encodeURIComponent(view)}`));
  assert.ok(calls.includes(`/wapi/v2.13.7/dhcp:statistics?statistics_object=${encodeURIComponent(ref)}`));
  for (const value of [fqdn, view, ref, encodeURIComponent(ref)]) {
    assert.ok(!JSON.stringify(report).includes(value));
  }
  assert.equal(report.failed, 0);
  assert.equal(report.results.find((r) => r.object === "network").outcome, "passed");
});

test("context absence, invalid values and selector failures are explicit", async () => {
  for (const mode of ["empty", "invalid", "lookup-failure", "unadvertised", "zone-failure"]) {
    const calls = [];
    const report = await runValidation({ transport: async (path) => {
      calls.push(path);
      if (path.includes("?_schema")) {
        const root = schema();
        if (mode === "unadvertised") {
          const payload = JSON.parse(root.body);
          payload.supported_objects = payload.supported_objects.filter((name) => name !== "network" && name !== "zone_rp");
          return ok(payload);
        }
        return root;
      }
      if (path.includes("/zone_rp?")) {
        if (mode === "zone-failure") return { statusCode: 400, body: "{}" };
        return ok(mode === "invalid" ? [{ fqdn: "x".repeat(2049) }] : []);
      }
      if (path.includes("/network?")) {
        if (mode === "lookup-failure") return { statusCode: 400, body: "{}" };
        return ok(mode === "invalid" ? [{ _ref: "member/not-network" }] : []);
      }
      return ok([]);
    } });
    assert.ok(!calls.some((path) => /\/(allrpzrecords|dhcp:statistics)\?/.test(path)));
    assert.equal(report.results.find((r) => r.object === "allrpzrecords").reason, "NO_RPZ_ZONE_CONTEXT");
    assert.equal(report.results.find((r) => r.object === "dhcp:statistics").reason,
      mode === "lookup-failure" ? "CONTEXT_LOOKUP_FAILED" :
        mode === "unadvertised" ? "CONTEXT_NOT_ADVERTISED_BY_SCHEMA" : "NO_DHCP_STATISTICS_CONTEXT");
    assert.equal(report.failed, ["lookup-failure", "zone-failure"].includes(mode) ? 1 : 0);
  }
});

test("non-advertised objects are explicit coverage gaps", async () => {
  const report = await runValidation({ transport: async (path) => path.includes("?_schema") ?
    ok({ requested_version: "v2.13.7", supported_objects: ["member"] }) : ok([]) });
  assert.equal(report.passed, 2);
  assert.equal(report.skipped, PROBES.length - 7);
  assert.equal(report.blocked, 6);
});

test("all six TP probes are environment-blocked before transport regardless of options or advertisement", async () => {
  const objects = ["threatprotection:ruleset", "threatprotection:rule",
    "threatprotection:grid:rule", "threatprotection:profile",
    "member:threatprotection", "threatprotection:statistics"];
  for (const includeSlowStatistics of [false, true]) {
    for (const advertised of [false, true]) {
      const calls = [];
      const report = await runValidation({ includeSlowStatistics, transport: async (path) => {
        calls.push(path);
        if (path.includes("?_schema")) return advertised ? schema() :
          ok({ requested_version: "v2.13.7", supported_objects: ["member"] });
        return ok([]);
      } });
      assert.ok(!calls.some((path) => objects.some((object) => path.includes(`/${object}?`))));
      assert.equal(report.blocked, 6);
      assert.equal(report.failed, 0);
      const persisted = JSON.parse(JSON.stringify(report));
      assert.equal(persisted.blocked, 6);
      for (const object of objects) {
        const result = persisted.results.find((entry) => entry.object === object);
        assert.equal(result.outcome, "blocked");
        assert.equal(result.reason, "THREAT_PROTECTION_REQUIRES_ADDITIONAL_MEMBER");
        assert.match(result.scope, /management interfaces disabled.*additional member/);
        assert.equal(result.status, null);
        assert.equal(result.count, null);
      }
      assert.equal(report.passed + report.failed + report.skipped + report.blocked, report.results.length);
    }
  }
});

function mockRequest(action, inspect = () => {}) {
  return (options, callback) => {
    inspect(options);
    const req = new EventEmitter();
    req.destroy = () => {};
    req.end = () => {
      const response = new EventEmitter();
      response.statusCode = 200;
      response.destroy = () => {};
      callback(response);
      action(response, req);
    };
    return req;
  };
}

test("transport GET, TLS default/opt-in and bounded response", async () => {
  for (const allowInsecureTls of [false, true]) {
    const transport = createTransport({ host: "example.invalid", username: "<username>",
      password: "<password>", allowInsecureTls }, mockRequest((res) => {
      res.emit("data", Buffer.from("[]"));
      res.emit("end");
    }, (options) => {
      assert.equal(options.method, "GET");
      assert.equal(options.rejectUnauthorized, !allowInsecureTls);
    }));
    assert.deepEqual(await transport("/fixed"), { statusCode: 200, body: "[]" });
  }
  for (const [action, code] of [
    [(res) => {
      res.emit("data", Buffer.alloc(MAX_BYTES + 1));
      // Late chunks must be ignored, without attempting even to inspect them.
      res.emit("data", null);
      res.emit("end");
    }, "RESPONSE_TOO_LARGE"],
    [(res) => res.emit("aborted"), "RESPONSE_ABORTED"],
    [(res, req) => req.emit("error", new Error("<password>")), "NETWORK_ERROR"]
  ]) {
    const transport = createTransport({}, mockRequest(action));
    await assert.rejects(transport("/fixed"), (error) => error.code === code &&
      !error.message.includes("<password>"));
  }
});

test("transport absolute timeout is bounded", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const pending = createTransport({}, mockRequest(() => {}))("/fixed");
  const assertion = assert.rejects(pending, { code: "TIMEOUT" });
  t.mock.timers.tick(15000);
  await assertion;
});
