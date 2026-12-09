import test from "node:test";
import assert from "node:assert/strict";
import { audit, inventory, getOnlyTransport } from "./audit-live-lab-disposition.mjs";
import { withLabWriterLock } from "./lab-writer-lock.mjs";

const manifest = () => ({ runId: "abcdefgh", version: "v2.14", target: "disposable-lab",
  owner: "wapi-lab-owner:abcdefgh", view: "default",
  entries: [{ type: "zone_auth", name: "wapi-qa-abcdefgh.invalid" }] });
const response = rows => ({ statusCode: 200, body: JSON.stringify(rows) });

test("default dry-run needs no transport; invalid final manifest makes zero requests", async () => {
  assert.equal((await audit({ manifests: [manifest()] })).disposition, "PLANNED");
  let calls = 0;
  await assert.rejects(audit({ mode: "run", manifests: [manifest(), { ...manifest(), runId: "ijklmnop" }],
    transport: async () => { calls++; return response([]); } }));
  assert.equal(calls, 0);
});

test("GET exact collection identity without comment filter; owned presence blocks", async () => {
  const m = manifest();
  const result = await audit({ mode: "run", manifests: [m], transport: async (route, method, data) => {
    assert.equal(method, "GET");
    assert.equal(data, undefined);
    const url = new URL(route, "https://example.invalid");
    assert.equal(url.pathname, "/wapi/v2.14/zone_auth");
    assert.deepEqual(Object.fromEntries(url.searchParams), { fqdn: m.entries[0].name,
      view: "default", _max_results: "2", _return_fields: "fqdn,view,comment" });
    return response([{ fqdn: m.entries[0].name, view: m.view, comment: m.owner, _ref: "zone_auth/abc" }]);
  } });
  assert.equal(result.disposition, "BLOCKED");
  assert.equal(result.runs[0].present, 1);
});

test("only fresh empty 200 proves observed absence; unresolved remains blocked", async () => {
  const m = manifest();
  assert.equal((await audit({ mode: "run", manifests: [m], transport: async () => response([]) })).disposition,
    "OBSERVED_ABSENT");
  m.entries[0].unresolved = true;
  assert.equal((await audit({ mode: "run", manifests: [m], transport: async () => response([]) })).disposition, "BLOCKED");
});

test("all unsafe responses fail closed without retry or further requests", async () => {
  const m = manifest();
  m.entries.push({ type: "record:a", name: "alpha.wapi-qa-abcdefgh.invalid" });
  for (const reply of [
    response([{}, {}]), response({ result: [] }), response([{}]),
    response([{ fqdn: m.entries[0].name, view: m.view, comment: "foreign" }]),
    { statusCode: 500, body: "secret" }, { statusCode: 204, body: "[]" },
    { statusCode: 200, body: "truncated[" }, new Error("secret")
  ]) {
    let calls = 0;
    const result = await audit({ mode: "run", manifests: [m], transport: async () => {
      calls++;
      if (reply instanceof Error) throw reply;
      return reply;
    } });
    assert.equal(result.disposition, "BLOCKED");
    assert.equal(calls, 1);
    assert.ok(!JSON.stringify(result).includes("secret"));
  }
});

test("transport wrapper rejects every mutation independently", () => {
  let calls = 0;
  const get = getOnlyTransport(() => { calls++; });
  for (const method of ["POST", "PUT", "DELETE", "PATCH"]) assert.throws(() => get("/", method));
  assert.throws(() => get("/", "GET", {}));
  assert.equal(calls, 0);
});

test("inventory rejects symlink roots and entries using injected filesystem", async () => {
  await assert.rejects(inventory("/audit", { lstat: async () => ({ isSymbolicLink: () => true }) }),
    { code: "LOCK_ROOT_REFUSED" });
  await assert.rejects(inventory("/audit", {
    lstat: async p => ({ isSymbolicLink: () => p === "/audit/abcdefgh", isDirectory: () => true }),
    readdir: async () => ["abcdefgh"]
  }), { code: "INVALID_RUN_DIRECTORY" });
});

test("held writer lock refuses action without reclaiming", async () => {
  let actions = 0;
  await assert.rejects(withLabWriterLock("/audit", async () => { actions++; }, {
    checkRoot: async () => {},
    ops: {
      mkdir: async () => {},
      open: async () => { throw Object.assign(new Error(), { code: "EEXIST" }); }
    }
  }), { code: "WRITER_LOCK_HELD" });
  assert.equal(actions, 0);
});
