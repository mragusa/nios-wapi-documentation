import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { runLab, context, HOST, VERSION, OUTPUT, createTransport, assertSafeOutput } from "./live-validate-lab.mjs";

const env = { WAPI_HOST: HOST, WAPI_LAB_MUTATION: "1" };
const types = ["view", "zone_auth", "record:a", "record:host", "zone_rp", "record:rpz:cname", "allrpzrecords"];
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
      supported_objects: types });
    assert.ok(types.includes(type), `forbidden route ${type}`);
    assert.ok(!["view", "allrpzrecords"].includes(type) || method === "GET");
    if (type === "view") return response([{ name: "default" }]);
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
