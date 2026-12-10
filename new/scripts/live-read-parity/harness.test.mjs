import test from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { CAP, HOST, ROOT, BUILD_ROOT, config, routes, safeEnv, summarize, runLanguage, invocation, boundedProcess, prepare } from "./harness.mjs";

const env = { PATH: process.env.PATH, WAPI_HOST: HOST, WAPI_USERNAME: "offline-user",
  WAPI_PASSWORD: randomBytes(16).toString("hex"), WAPI_LAB_VIEW: "private-view", WAPI_ALLOW_INSECURE_TLS: "0" };
const wire = body => Buffer.from(JSON.stringify(body) + "\n200");
const schema = { requested_version: "2.14", supported_objects: ["grid", "network"] };

test("DNS views candidate: present string array, count-only summary, isolated index seven", async () => {
  for (const labels of [[], ["private-label"], ["private-label", "private-second"], [""], ["私有🧪"]]) {
    const row = { is_default: true, associated_dns_views: labels, _ref: "private-ref" };
    const summary = summarize(wire([row]), 7, env.WAPI_LAB_VIEW);
    assert.equal(summary.route, "/wapi/v2.14/networkview");
    assert.deepEqual(summary.query, { is_default: "true", _max_results: "2", _return_fields: "is_default,associated_dns_views" });
    assert.equal(summary.associatedDnsViewCount, labels.length);
    assert.equal(summary.count, 1);
    assert.equal(summary.isDefault, true);
    assert.equal(summary.exactViewMatched, undefined);
    for (const secret of ["private-label", "private-second", "私有🧪", "private-ref"]) {
      assert.ok(!JSON.stringify(summary).includes(secret));
    }
  }
  const item = { is_default: true, associated_dns_views: ["private-label"] };
  for (const rows of [[], [item, item], item, null, [null], [[]], [1],
    [{ is_default: true }], [{ associated_dns_views: [] }], [{ ...item, name: "private-secret" }],
    ...[null, "private-label", 1, false, {}, [1], [null], [{}], [[]], ["private-label", true]]
      .map(associated_dns_views => [{ ...item, associated_dns_views }]),
    ...[false, "true", 1, null].map(is_default => [{ ...item, is_default }])]) {
    assert.throws(() => summarize(wire(rows), 7, env.WAPI_LAB_VIEW));
  }
  assert.throws(() => summarize(Buffer.from(JSON.stringify([item]).slice(0, -1) + "\n200"), 7, env.WAPI_LAB_VIEW));
  for (const language of ["curl", "bash", "python", "powershell", "go", "rust"]) {
    const indices = [];
    const result = await runLanguage(language, env, async (_command, _args, options) => {
      indices.push(options.env.WAPI_READ_INDEX);
      return { ok: true, bytes: wire([item]) };
    }, "networkview-dns-views");
    assert.equal(result.outcome, "passed");
    assert.deepEqual(indices, ["7"]);
  }
  assert.ok(invocation("curl", env, 7).input.includes(routes(env.WAPI_LAB_VIEW)[7]));
  const cli = await boundedProcess("node", [`${ROOT}/harness.mjs`, "--case", "networkview-dns-views"], { env: safeEnv(process.env) });
  assert.equal(cli.ok, true);
  const dry = JSON.parse(cli.bytes);
  assert.equal(dry.totalRequests, 6);
  assert.equal(dry.requestsPerLanguage, 1);
  assert.deepEqual(dry.methods, ["GET"]);
  const duplicate = await boundedProcess("node", [`${ROOT}/harness.mjs`, "--case", "networkview-dns-views",
    "--case", "networkview-dns-views"], { env: safeEnv(process.env) });
  assert.equal(duplicate.ok, false);
});

test("networkview default: strict shape, isolated index six, sanitized summary", async () => {
  const row = { is_default: true, _ref: "private-ref" };
  const summary = summarize(wire([row]), 6, env.WAPI_LAB_VIEW);
  assert.equal(summary.route, "/wapi/v2.14/networkview");
  assert.deepEqual(summary.query, { is_default: "true", _max_results: "2", _return_fields: "is_default" });
  assert.equal(summary.count, 1);
  assert.equal(summary.isDefault, true);
  assert.equal(summary.exactViewMatched, undefined);
  assert.ok(!JSON.stringify(summary).includes("private-ref"));
  for (const body of [[], [row, row], row, null, [null], [[]], [1], [{}],
    ...[false, "true", 1, 0, null, [], {}].map(is_default => [{ is_default }]),
    [{ ...row, name: "private-secret" }]]) {
    assert.throws(() => summarize(wire(body), 6, env.WAPI_LAB_VIEW));
  }
  assert.throws(() => summarize(Buffer.from('[{"is_default":true}\n200'), 6, env.WAPI_LAB_VIEW));
  for (const language of ["curl", "bash", "python", "powershell", "go", "rust"]) {
    const indices = [];
    const result = await runLanguage(language, env, async (_command, _args, options) => {
      indices.push(options.env.WAPI_READ_INDEX);
      return { ok: true, bytes: wire([row]) };
    }, "networkview-default");
    assert.equal(result.outcome, "passed");
    assert.deepEqual(indices, ["6"]);
  }
  const spec = invocation("curl", env, 6);
  assert.ok(spec.input.includes(routes(env.WAPI_LAB_VIEW)[6]));
  const cli = await boundedProcess("node", [`${ROOT}/harness.mjs`, "--case", "networkview-default"], { env: safeEnv(process.env) });
  assert.equal(cli.ok, true);
  const dry = JSON.parse(cli.bytes);
  assert.equal(dry.totalRequests, 6);
  assert.equal(dry.requestsPerLanguage, 1);
});

test("cache TTL readback: decoded uint and boolean guards, one isolated request, redaction", async () => {
  const item = { name: env.WAPI_LAB_VIEW, max_cache_ttl: 604800, use_max_cache_ttl: true, _ref: "private-ref" };
  for (const ttl of [0, 604800, 4294967295]) for (const flag of [false, true]) {
    const summary = summarize(wire([{ ...item, max_cache_ttl: ttl, use_max_cache_ttl: flag }]), 5, item.name);
    assert.equal(summary.maxCacheTtl, ttl);
    assert.equal(summary.useMaxCacheTtl, flag);
    assert.deepEqual(summary.query, { name: "<configured-view>", _max_results: "2",
      _return_fields: "name,max_cache_ttl,use_max_cache_ttl" });
    for (const secret of [item.name, item._ref]) assert.ok(!JSON.stringify(summary).includes(secret));
  }
  const { max_cache_ttl, ...missingTtl } = item;
  const { use_max_cache_ttl, ...missingFlag } = item;
  for (const rows of [[], {}, [null], [[]], [true], [item, item], [missingTtl], [missingFlag],
    [{ ...item, name: "wrong" }], [{ ...item, extra: true }],
    ...[true, false, "604800", null, 1.5, -1, 4294967296].map(max_cache_ttl => [{ ...item, max_cache_ttl }]),
    ...[null, "true", 1, {}, []].map(use_max_cache_ttl => [{ ...item, use_max_cache_ttl }])]) {
    assert.throws(() => summarize(wire(rows), 5, item.name));
  }
  for (const body of ["not-json", JSON.stringify([item]).slice(0, -1)]) {
    assert.throws(() => summarize(Buffer.from(body + "\n200"), 5, item.name));
  }
  for (const language of ["curl", "bash", "python", "powershell", "go", "rust"]) {
    let calls = 0;
    const result = await runLanguage(language, env, async (_command, _args, options) => {
      calls++;
      assert.equal(options.env.WAPI_READ_INDEX, "5");
      assert.ok(options.timeout <= 15000);
      return { ok: true, bytes: wire([item]) };
    }, "view-cache-ttl");
    assert.equal(result.outcome, "passed");
    assert.equal(calls, 1);
    assert.equal(result.requests.length, 1);
  }
});

test("Boolean search filtered shapes, redaction and complementary anchor consistency", async () => {
  for (const index of [3, 4]) {
    const flag = index === 3;
    const item = { name: env.WAPI_LAB_VIEW, is_default: flag, _ref: "private-ref" };
    for (const rows of [[], [item]]) {
      const result = summarize(wire(rows), index, env.WAPI_LAB_VIEW);
      assert.equal(result.count, rows.length);
      assert.equal(result.query.is_default, String(flag));
      assert.equal(Object.hasOwn(result, "isDefault"), rows.length === 1);
      assert.equal(result.exactViewMatched, rows.length === 1);
      assert.equal(result.fieldKeyShape, rows.length ? "name-and-boolean-is_default-with-optional-ref" : "empty-array");
      for (const secret of [env.WAPI_LAB_VIEW, "private-ref"]) assert.ok(!JSON.stringify(result).includes(secret));
    }
    for (const rows of [{}, [null], [[]], [true], [item, item],
      [{ ...item, name: "foreign" }], [{ ...item, extra: true }],
      [{ name: item.name }], [{ is_default: flag }],
      ...[!flag, null, "true", 1, {}, []].map(is_default => [{ ...item, is_default }])]) {
      assert.throws(() => summarize(wire(rows), index, env.WAPI_LAB_VIEW));
    }
    assert.throws(() => summarize(Buffer.from(JSON.stringify([item]).slice(0, -1) + "\n200"), index, env.WAPI_LAB_VIEW));
  }
  for (const anchor of [true, false]) {
    for (const language of ["curl", "bash", "python", "powershell", "go", "rust"]) {
      const indices = [];
      let previous = 15000;
      const result = await runLanguage(language, env, async (_command, _args, options) => {
        const index = Number(options.env.WAPI_READ_INDEX);
        indices.push(index);
        assert.ok(options.timeout <= previous); previous = options.timeout;
        const rows = index === 2 || anchor === (index === 3)
          ? [{ name: env.WAPI_LAB_VIEW, is_default: anchor }] : [];
        return { ok: true, bytes: wire(rows) };
      }, "view-boolean-search");
      assert.equal(result.outcome, "passed");
      assert.deepEqual(indices, [2, 3, 4]);
    }
    for (const failAt of [2, 3, 4]) {
      let calls = 0;
      const result = await runLanguage("curl", env, async (_command, _args, options) => {
        calls++;
        const index = Number(options.env.WAPI_READ_INDEX);
        if (index === failAt) return { ok: true, bytes: Buffer.from("private\n400") };
        return { ok: true, bytes: wire(index === 2 || anchor === (index === 3)
          ? [{ name: env.WAPI_LAB_VIEW, is_default: anchor }] : []) };
      }, "view-boolean-search");
      assert.equal(result.outcome, "failed");
      assert.equal(calls, failAt - 1);
    }
    let calls = 0;
    const contradiction = await runLanguage("curl", env, async (_command, _args, options) => {
      calls++;
      const index = Number(options.env.WAPI_READ_INDEX);
      return { ok: true, bytes: wire(index === 2 ? [{ name: env.WAPI_LAB_VIEW, is_default: anchor }]
        : anchor ? [] : [{ name: env.WAPI_LAB_VIEW, is_default: true }]) };
    }, "view-boolean-search");
    assert.equal(contradiction.error, "view-filter-contradiction");
    assert.equal(calls, 2);
  }
});

test("fixed target/version credentials and closed environment", () => {
  for (const change of [{ WAPI_HOST: "localhost" }, { WAPI_VERSION: "2.13" },
    { WAPI_USERNAME: "u:p" }, { WAPI_PASSWORD: "x\n" }, { WAPI_LAB_VIEW: "x\0" },
    { WAPI_ALLOW_INSECURE_TLS: "yes" }]) assert.throws(() => config({ ...env, ...change }));
  const safe = safeEnv({ ...env, HTTPS_PROXY: "sensitive", NODE_OPTIONS: "sensitive", BASH_ENV: "sensitive",
    SSLKEYLOGFILE: "sensitive", RUST_LOG: "sensitive" }, 0);
  for (const key of ["HTTPS_PROXY", "NODE_OPTIONS", "BASH_ENV", "SSLKEYLOGFILE", "RUST_LOG"]) assert.equal(safe[key], undefined);
  assert.deepEqual(routes("x&z"), ["/wapi/v2.14/?_schema=1&_schema_version=2",
    "/wapi/v2.14/view?name=x%26z&_max_results=2&_return_fields=name",
    "/wapi/v2.14/view?name=x%26z&_max_results=2&_return_fields=name,is_default",
    "/wapi/v2.14/view?name=x%26z&is_default=true&_max_results=2&_return_fields=name,is_default",
    "/wapi/v2.14/view?name=x%26z&is_default=false&_max_results=2&_return_fields=name,is_default",
    "/wapi/v2.14/view?name=x%26z&_max_results=2&_return_fields=name,max_cache_ttl,use_max_cache_ttl",
    "/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default",
    "/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default,associated_dns_views"]);
});

test("scalar case: strict boolean shape, one request per language and closed selectors", async () => {
  for (const flag of [true, false]) {
    const result = summarize(wire([{ name: env.WAPI_LAB_VIEW, is_default: flag, _ref: "private-ref" }]), 2, env.WAPI_LAB_VIEW);
    assert.equal(result.isDefault, flag);
    assert.equal(result.fieldKeyShape, "name-and-boolean-is_default-with-optional-ref");
    for (const secret of [env.WAPI_LAB_VIEW, "private-ref"]) assert.ok(!JSON.stringify(result).includes(secret));
  }
  for (const flag of [undefined, null, 0, 1, "true", {}, []]) {
    assert.throws(() => summarize(wire([{ name: env.WAPI_LAB_VIEW, is_default: flag }]), 2, env.WAPI_LAB_VIEW));
  }
  for (const value of [[], {}, [{ name: "foreign", is_default: true }],
    [{ name: env.WAPI_LAB_VIEW, is_default: true, comment: "private" }],
    [{ name: env.WAPI_LAB_VIEW, is_default: true, privateKey: "private" }],
    Array(2).fill({ name: env.WAPI_LAB_VIEW, is_default: true })]) {
    assert.throws(() => summarize(wire(value), 2, env.WAPI_LAB_VIEW));
  }
  for (const index of [-1, 8, "2", undefined]) {
    assert.throws(() => invocation("curl", env, index));
    assert.throws(() => safeEnv(env, index === undefined ? null : index));
    assert.throws(() => summarize(wire([]), index, env.WAPI_LAB_VIEW));
  }
  let calls = 0;
  await assert.rejects(runLanguage("curl", env, async () => { calls++; }, "unknown"));
  assert.equal(calls, 0);
  for (const language of ["curl", "bash", "python", "powershell", "go", "rust"]) {
    calls = 0;
    const result = await runLanguage(language, env, async (_command, _args, options) => {
      calls++;
      assert.equal(options.env.WAPI_READ_INDEX, "2");
      if (language === "curl" || language === "bash") assert.ok(options.input.includes(routes(env.WAPI_LAB_VIEW)[2]));
      return { ok: true, bytes: wire([{ name: env.WAPI_LAB_VIEW, is_default: false }]) };
    }, "view-scalar");
    assert.equal(calls, 1);
    assert.equal(result.outcome, "passed");
    assert.equal(result.requests[0].isDefault, false);
  }
});

test("CLI dry runs and unknown/duplicate flags never preflight", async () => {
  for (const args of [[], ["--case", "view-scalar"], ["--case", "view-boolean-search"], ["--case", "view-cache-ttl"], ["--case", "networkview-default"]]) {
    const result = await boundedProcess(process.execPath, [`${ROOT}/harness.mjs`, ...args], { env: safeEnv(env) });
    assert.equal(result.ok, true);
    const value = JSON.parse(result.bytes);
    assert.equal(value.mode, "dry-run");
    assert.equal(value.requestsPerLanguage, args[1] === "view-boolean-search" ? 3 : args.length ? 1 : 2);
    if (args[1] === "view-boolean-search") assert.equal(value.totalRequests, 18);
    if (args[1] === "view-cache-ttl") assert.equal(value.totalRequests, 6);
  }
  for (const args of [["--unknown"], ["--run", "--run"], ["--case", "unknown"],
    ["--case", "view-scalar", "--case", "view-scalar"], ["--case", "view-cache-ttl", "--case", "view-cache-ttl"],
    ["--case"], ["--run", "--unknown"], ["--run", "--case", "view-cache-ttl", "--unknown"]]) {
    const result = await boundedProcess(process.execPath, [`${ROOT}/harness.mjs`, ...args], { env: safeEnv(env) });
    assert.equal(result.ok, false);
  }
});

test("schema/view strict shapes and redaction", () => {
  const root = summarize(wire(schema), 0, env.WAPI_LAB_VIEW);
  const view = summarize(wire([{ name: env.WAPI_LAB_VIEW, _ref: "sensitive-ref" }]), 1, env.WAPI_LAB_VIEW);
  const output = JSON.stringify([root, view]);
  for (const secret of ["sensitive-ref", env.WAPI_LAB_VIEW, "network", env.WAPI_PASSWORD]) assert.ok(!output.includes(secret));
  for (const invalid of [null, [], {}, { ...schema, requested_version: "2.13" }, { ...schema, supported_objects: {} }]) {
    assert.throws(() => summarize(wire(invalid), 0, env.WAPI_LAB_VIEW));
  }
  for (const invalid of [[], [{ name: "other" }], [{ name: env.WAPI_LAB_VIEW, unexpected: "private" }],
    [{ name: env.WAPI_LAB_VIEW }, { name: env.WAPI_LAB_VIEW }], {}]) {
    assert.throws(() => summarize(wire(invalid), 1, env.WAPI_LAB_VIEW));
  }
  for (const invalid of [Buffer.from("not-json\n200"), Buffer.from("{}\n302"), Buffer.alloc(CAP + 6),
    Buffer.from([0xff, 10, 50, 48, 48])]) assert.throws(() => summarize(invalid, 0, env.WAPI_LAB_VIEW));
});

test("two serial requests, language failure stops immediately, no secrets in argv", async () => {
  for (const language of ["curl", "bash", "python", "powershell", "go", "rust"]) {
    let count = 0, inflight = 0;
    const result = await runLanguage(language, env, async (command, args, options) => {
      assert.equal(inflight++, 0);
      assert.ok(!JSON.stringify(args).includes(env.WAPI_PASSWORD));
      assert.ok(options.timeout <= 15000);
      assert.equal(options.env.WAPI_READ_INDEX, String(count));
      const bytes = count++ === 0 ? wire(schema) : wire([{ name: env.WAPI_LAB_VIEW }]);
      inflight--;
      return { ok: true, bytes };
    });
    assert.equal(result.outcome, "passed");
    assert.equal(count, 2);
    let failures = 0;
    const failure = await runLanguage(language, env, async () => {
      failures++; return { ok: true, bytes: Buffer.from("sensitive-body\n401") };
    });
    assert.equal(failures, 1);
    assert.equal(failure.error, "http-status-rejected");
    assert.ok(!JSON.stringify(failure).includes("sensitive-body"));
  }
});

test("private child pipe bounds stdout/stderr/deadline and errors", async () => {
  for (const [source, options, error] of [
    ["process.stdout.write('x'.repeat(1000))", { cap: 10 }, "body-cap-exceeded"],
    ["process.stderr.write('s'.repeat(10000))", {}, "stderr-cap-exceeded"],
    ["setInterval(()=>{},1000)", { timeout: 100 }, "deadline-exceeded"],
    ["process.stderr.write('sensitive'); process.exit(2)", {}, "child-failed"],
  ]) {
    const result = await boundedProcess(process.execPath, ["-e", source], { env: safeEnv(env), ...options });
    assert.deepEqual(result, { ok: false, error });
  }
});

test("static contract: no production host selector, mutation, shared curl transport honestly", async () => {
  const args = invocation("curl", env, 0).args;
  assert.equal(args[0], "--disable");
  assert.ok(!args.includes("--location"));
  assert.ok(!args.includes("--retry"));
  for (const file of ["native-python.py", "native-go.go", "native-powershell.ps1", "native-rust/src/main.rs"]) {
    const source = await readFile(`${ROOT}/${file}`, "utf8");
    assert.ok(source.includes(HOST));
    assert.ok(!/WAPI_(?:TEST|URL|PORT|ENDPOINT)/.test(source));
    assert.ok(!/threatprotection|restart|POST|DELETE|PATCH/.test(source));
  }
});

test("offline readiness: compile both before a live batch, blocked caches and curl versions are explicit", async () => {
  const calls = [];
  const ready = await prepare(env, async (command, args, options) => {
    calls.push({ command, args });
    assert.equal(options.env.WAPI_PASSWORD, undefined);
    if (args.includes("build")) {
      assert.ok(!BUILD_ROOT.includes("/scripts/"));
      if (command === "go") {
        assert.equal(options.env.GOPROXY, "off");
        assert.equal(args[args.indexOf("-o") + 1], `${BUILD_ROOT}/read-go`);
      }
      if (command === "cargo") {
        assert.ok(args.includes("--offline") && args.includes("--locked"));
        assert.equal(options.env.CARGO_TARGET_DIR, `${BUILD_ROOT}/rust-target`);
      }
      return { ok: false, error: "child-failed" };
    }
    return { ok: true, bytes: Buffer.from(command === "curl" ? "curl 8.3.0 test" : "runtime") };
  });
  assert.equal(ready.curl, "blocked-curl-body-cap-version");
  assert.equal(ready.bash, "blocked-shared-curl-transport");
  assert.equal(ready.go, "blocked-offline-compile");
  assert.equal(ready.rust, "blocked-offline-compile");
  assert.equal(calls.length, 8);
  assert.equal(calls[6].command, "go");
  assert.equal(calls[7].command, "cargo");
});
