import test from "node:test";
import assert from "node:assert/strict";
import { audit, inventory, getOnlyTransport } from "./audit-live-lab-disposition.mjs";
import { withLabWriterLock } from "./lab-writer-lock.mjs";

const manifest = () => ({ runId: "abcdefgh", version: "v2.14", target: "disposable-lab",
  owner: "wapi-lab-owner:abcdefgh", view: "default",
  entries: [{ type: "zone_auth", name: "wapi-qa-abcdefgh.invalid" }] });
const response = rows => ({ statusCode: 200, body: JSON.stringify(rows) });

const admissionManifests = (count, entries = 4) => Array.from({ length: count }, (_, i) => {
  const runId = `admit${String(i).padStart(4, "0")}`;
  const zone = `wapi-qa-${runId}.invalid`;
  return { ...manifest(), runId, owner: `wapi-lab-owner:${runId}`, profile: "canary",
    entries: [
      { type: "zone_auth", name: zone },
      { type: "record:a", name: `alpha.${zone}` },
      { type: "record:aaaa", name: `beta.${zone}` },
      { type: "record:cname", name: `gamma.${zone}` },
      { type: "record:mx", name: `delta.${zone}` },
      { type: "record:txt", name: `epsilon.${zone}` }
    ].slice(0, entries) };
});

function inventoryFixture(manifests) {
  const reads = [];
  const files = new Map(manifests.map(m => [`/audit/${m.runId}/recovery.json`, m]));
  return { reads, ops: {
    lstat: async filename => ({ isSymbolicLink: () => false,
      isDirectory: () => !files.has(filename), isFile: () => files.has(filename),
      size: files.has(filename) ? Buffer.byteLength(JSON.stringify(files.get(filename))) : 0 }),
    readdir: async root => {
      assert.equal(root, "/audit");
      return manifests.map(m => m.runId).reverse();
    },
    readFile: async (filename, encoding) => {
      assert.equal(encoding, "utf8");
      assert.ok(files.has(filename));
      reads.push(filename);
      return JSON.stringify(files.get(filename));
    }
  } };
}

for (const count of [33, 64]) {
  test(`${count} manifests admitted directly and through inventory before exact GETs`, async () => {
    const manifests = admissionManifests(count);
    const fixture = inventoryFixture(manifests);
    for (const fromInventory of [false, true]) {
      let calls = 0;
      const admitted = fromInventory ? await inventory("/audit", fixture.ops) : manifests;
      assert.deepEqual(admitted.map(m => m.runId), manifests.map(m => m.runId));
      const expected = admitted.flatMap(m => m.entries.map(e => ({ ...e, view: m.view })));
      const result = await audit({ mode: "run", manifests: admitted,
        transport: async (route, method, data) => {
          if (fromInventory) assert.equal(fixture.reads.length, count);
          assert.equal(method, "GET");
          assert.equal(data, undefined);
          const entry = expected[calls++];
          const field = entry.type.startsWith("zone_") ? "fqdn" : "name";
          const url = new URL(route, "https://example.invalid");
          assert.equal(url.pathname, `/wapi/v2.14/${entry.type}`);
          assert.deepEqual(Object.fromEntries(url.searchParams), { [field]: entry.name,
            view: entry.view, _max_results: "2", _return_fields: `${field},view,comment` });
          return response([]);
        } });
      assert.equal(calls, count * 4);
      assert.equal(result.requests, count * 4);
      assert.equal(result.disposition, "OBSERVED_ABSENT");
    }
  });
}

test("65 manifests and 257 identities reject directly and through inventory with zero HTTP", async () => {
  const identities = admissionManifests(43, 6);
  identities.at(-1).entries.pop(); // 42 * 6 + 5: individually valid, collectively over limit.
  for (const [manifests, code] of [
    [admissionManifests(65, 1), "MANIFEST_LIMIT"], [identities, "IDENTITY_LIMIT"]
  ]) {
    for (const fromInventory of [false, true]) {
      let calls = 0;
      const fixture = inventoryFixture(manifests);
      await assert.rejects((async () => {
        const admitted = fromInventory ? await inventory("/audit", fixture.ops) : manifests;
        return audit({ mode: "run", manifests: admitted,
          transport: async (_route, method, data) => {
            calls++;
            assert.equal(method, "GET");
            assert.equal(data, undefined);
            return response([]);
          } });
      })(), { code });
      assert.equal(calls, 0);
      if (fromInventory) assert.equal(fixture.reads.length, code === "MANIFEST_LIMIT" ? 0 : 43);
    }
  }
});

test("invalid final journal at 64 manifests rejects before any GET, including inventory", async () => {
  for (const duplicate of [false, true]) {
    const manifests = admissionManifests(64);
    manifests[63] = duplicate ? structuredClone(manifests[0]) : { ...manifests[63], owner: "foreign" };
    let calls = 0;
    await assert.rejects(audit({ mode: "run", manifests,
      transport: async () => { calls++; return response([]); } }),
    duplicate ? { code: "DUPLICATE_RUN_ID" } : undefined);
    assert.equal(calls, 0);
    if (!duplicate) {
      const fixture = inventoryFixture(manifests);
      await assert.rejects((async () => audit({ mode: "run",
        manifests: await inventory("/audit", fixture.ops),
        transport: async () => { calls++; return response([]); } }))());
      assert.equal(fixture.reads.length, 64);
      assert.equal(calls, 0);
    }
  }
});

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

for (const [label, type, name, canaryCase] of [
  ["MX", "record:mx", "delta"],
  ["TXT", "record:txt", "epsilon"],
  ["SRV", "record:srv", "_wapi._tcp.service", "srv"],
  ["CAA", "record:caa", "owner-policy", "caa"]
]) {
const canaryManifest = () => ({ ...manifest(), profile: "canary",
  ...(canaryCase === undefined ? {} : { canaryCase }),
  entries: [{ type, name: `${name}.wapi-qa-abcdefgh.invalid` }] });

test(`canary ${label} exact identity uses GET-only identity projection; absence and presence dispositions`, async () => {
  const m = canaryManifest();
  for (const present of [false, true]) {
    let calls = 0;
    const result = await audit({ mode: "run", manifests: [m], transport: async (route, method, data) => {
      calls++;
      assert.equal(method, "GET");
      assert.equal(data, undefined);
      const url = new URL(route, "https://example.invalid");
      assert.equal(url.pathname, `/wapi/v2.14/${type}`);
      assert.deepEqual(Object.fromEntries(url.searchParams), { name: m.entries[0].name,
        view: m.view, _max_results: "2", _return_fields: "name,view,comment" });
      return response(present ? [{ name: m.entries[0].name, view: m.view,
        comment: m.owner, _ref: `${type}/abc` }] : []);
    } });
    assert.equal(calls, 1);
    assert.equal(result.disposition, present ? "BLOCKED" : "OBSERVED_ABSENT");
    assert.equal(result.runs[0][present ? "present" : "absent"], 1);
    assert.equal(result.runs[0].code, present ? "OWNED_PRESENT" : "FRESH_OBSERVATION_ONLY");
  }
});

test(`canary ${label} foreign ownership, references and malformed replies fail closed`, async () => {
  const m = canaryManifest();
  const owned = { name: m.entries[0].name, view: m.view, comment: m.owner, _ref: `${type}/abc` };
  for (const reply of [
    response([{ ...owned, comment: "foreign" }]),
    response([{ ...owned, name: "foreign.invalid" }]),
    response([{ ...owned, view: "foreign" }]),
    ...["record:a/abc", `${type}/../abc`, `${type}/abc%20`, undefined].map(_ref => response([{ ...owned, _ref }])),
    response([owned, owned]), response({ result: [] }), response([null]),
    { statusCode: 200, body: "[" }, { statusCode: 200, body: null },
    { statusCode: 204, body: "[]" }, { statusCode: 500, body: "secret" }
  ]) {
    let calls = 0;
    const result = await audit({ mode: "run", manifests: [m], transport: async (_route, method, data) => {
      calls++;
      assert.equal(method, "GET");
      assert.equal(data, undefined);
      return reply;
    } });
    assert.equal(result.disposition, "BLOCKED");
    assert.equal(calls, 1);
    assert.equal(result.runs[0].absent, 0);
    assert.ok(!JSON.stringify(result).includes("secret"));
  }
});

test(`canary ${label} unresolved empty response remains blocked`, async () => {
  const m = canaryManifest();
  m.entries[0].unresolved = true;
  const result = await audit({ mode: "run", manifests: [m], transport: async () => response([]) });
  assert.equal(result.requests, 1);
  assert.equal(result.disposition, "BLOCKED");
  assert.equal(result.runs[0].code, "UNRESOLVED_MANIFEST");
});

test(`invalid ${label} manifests are rejected before any request, including standard-profile ${label}`, async () => {
  const valid = canaryManifest();
  const invalid = [
    { ...valid, owner: "foreign" },
    { ...valid, profile: "standard" },
    { ...valid, entries: [{ ...valid.entries[0], name: `${name}.foreign.invalid` }] },
    { ...valid, entries: [{ ...valid.entries[0], name: "alpha.wapi-qa-abcdefgh.invalid" }] },
    { ...valid, entries: [valid.entries[0], { ...valid.entries[0] }] },
    { ...valid, entries: [{ ...valid.entries[0], ref: "record:a/abc" }] },
    { ...valid, entries: [{ ...valid.entries[0], unresolved: false }] }
  ];
  for (const m of invalid) {
    let calls = 0;
    await assert.rejects(audit({ mode: "run", manifests: [m],
      transport: async () => { calls++; return response([]); } }));
    assert.equal(calls, 0);
  }
});
}

test("SRV case admission validates every manifest before GET, including invalid final journals", async () => {
  const valid = { ...manifest(), profile: "canary", canaryCase: "srv",
    entries: [{ type: "record:srv", name: "_wapi._tcp.service.wapi-qa-abcdefgh.invalid" }] };
  const withoutCase = { ...valid };
  delete withoutCase.canaryCase;
  const withoutProfile = { ...valid };
  delete withoutProfile.profile;
  const invalid = [
    withoutCase, withoutProfile,
    { ...valid, canaryCase: null },
    { ...valid, canaryCase: "unknown" },
    { ...valid, profile: "standard" },
    { ...valid, owner: "foreign" },
    { ...valid, entries: [{ ...valid.entries[0], name: "_wapi._tcp.service.foreign.invalid" }] },
    { ...valid, entries: [{ type: "record:mx", name: "delta.wapi-qa-abcdefgh.invalid" }] },
    { ...valid, entries: [{ type: "record:txt", name: "epsilon.wapi-qa-abcdefgh.invalid" }] },
    { ...valid, entries: [valid.entries[0], { ...valid.entries[0] }] },
    { ...valid, entries: [{ ...valid.entries[0], ref: "record:a/abc" }] }
  ];
  const first = { ...manifest(), runId: "ijklmnop", owner: "wapi-lab-owner:ijklmnop",
    entries: [{ type: "zone_auth", name: "wapi-qa-ijklmnop.invalid" }] };
  for (const m of invalid) {
    let calls = 0;
    await assert.rejects(audit({ mode: "run", manifests: [first, m],
      transport: async () => { calls++; return response([]); } }));
    assert.equal(calls, 0);
  }
});

test("CAA case rejects invalid final journals before the first GET", async () => {
  const valid = { ...manifest(), profile: "canary", canaryCase: "caa",
    entries: [{ type: "record:caa", name: "owner-policy.wapi-qa-abcdefgh.invalid" }] };
  const withoutCase = { ...valid };
  delete withoutCase.canaryCase;
  const withoutProfile = { ...valid };
  delete withoutProfile.profile;
  const invalid = [
    withoutCase, withoutProfile,
    { ...valid, canaryCase: null },
    { ...valid, canaryCase: "unknown" },
    { ...valid, canaryCase: "srv" },
    { ...valid, profile: "standard" },
    { ...valid, owner: "foreign" },
    { ...valid, entries: [{ ...valid.entries[0], name: "owner-policy.foreign.invalid" }] },
    { ...valid, entries: [{ type: "record:srv", name: "_wapi._tcp.service.wapi-qa-abcdefgh.invalid" }] },
    { ...valid, entries: [{ type: "record:a", name: "alpha.wapi-qa-abcdefgh.invalid" }] },
    { ...valid, entries: [valid.entries[0], { ...valid.entries[0] }] },
    { ...valid, entries: [{ ...valid.entries[0], ref: "record:txt/abc" }] }
  ];
  const first = { ...manifest(), runId: "ijklmnop", owner: "wapi-lab-owner:ijklmnop",
    entries: [{ type: "zone_auth", name: "wapi-qa-ijklmnop.invalid" }] };
  for (const m of invalid) {
    let calls = 0;
    await assert.rejects(audit({ mode: "run", manifests: [first, m],
      transport: async () => { calls++; return response([]); } }));
    assert.equal(calls, 0);
  }
});

test("CAA case accepts empty, zone-only, CAA-only and combined partial authority", async () => {
  const zone = manifest().entries[0];
  const caa = { type: "record:caa", name: "owner-policy.wapi-qa-abcdefgh.invalid" };
  for (const entries of [[], [zone], [caa], [zone, caa]]) {
    let calls = 0;
    const result = await audit({ mode: "run",
      manifests: [{ ...manifest(), profile: "canary", canaryCase: "caa", entries }],
      transport: async (_route, method, data) => {
        calls++;
        assert.equal(method, "GET");
        assert.equal(data, undefined);
        return response([]);
      } });
    assert.equal(calls, entries.length);
    assert.equal(result.disposition, "OBSERVED_ABSENT");
  }
});
