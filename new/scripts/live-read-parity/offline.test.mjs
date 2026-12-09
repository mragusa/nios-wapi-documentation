// Closed test-only injection: compile/read copied sources replacing the one literal
// target with THIS local ephemeral TLS server. No production selector or bypass.
// Fake credentials exist only in memory/environment. Never touches the appliance.
import test from "node:test";
import assert from "node:assert/strict";
import https from "node:https";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { ROOT, BUILD_ROOT, HOST, LANGUAGES, CAP, boundedProcess, safeEnv, runLanguage, invocation } from "./harness.mjs";

// Count actual IPC even on failure; never retain or report response/diagnostic bytes.
function observeChild(command, args, { env, cwd = ROOT }) {
  return new Promise(resolveResult => {
    let stdoutBytes = 0, stderrBytes = 0, failure, timer;
    const child = spawn(command, args, { cwd, env, stdio: ["ignore", "pipe", "pipe"], detached: true });
    const stop = reason => {
      failure ||= reason;
      try { process.kill(-child.pid, "SIGKILL"); } catch { child.kill("SIGKILL"); }
    };
    timer = setTimeout(() => stop("deadline-exceeded"), 15000);
    child.on("error", () => { failure = "runtime-unavailable"; });
    child.stdout.on("data", chunk => {
      stdoutBytes += chunk.length;
      if (stdoutBytes > CAP + 5) stop("stdout-cap-exceeded");
    });
    child.stderr.on("data", chunk => {
      stderrBytes += chunk.length;
      if (stderrBytes > 8192) stop("stderr-cap-exceeded");
    });
    child.on("close", (code, signal) => {
      clearTimeout(timer);
      resolveResult({ code, signal, failure, stdoutBytes, stderrBytes });
    });
  });
}

test("all six real transports: loopback TLS, routes/auth, no redirects, bounded bodies and deadline", { timeout: 300000 }, async () => {
  const work = resolve(BUILD_ROOT, "offline");
  await mkdir(work, { recursive: true });
  const toolEnv = safeEnv(process.env);
  const cert = await boundedProcess("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes",
    "-keyout", `${work}/key.pem`, "-out", `${work}/cert.pem`, "-days", "1", "-subj", "/CN=localhost"],
  { env: toolEnv, cap: 65536, timeout: 15000 });
  assert.ok(cert.ok, "offline certificate generation");
  let mode = "ok";
  let nativeBody;
  let cacheTtl = 604800, useCacheTtl = true;
  const seen = [];
  const server = https.createServer({ key: await readFile(`${work}/key.pem`), cert: await readFile(`${work}/cert.pem`) }, (request, response) => {
    seen.push({ method: request.method, url: request.url, auth: request.headers.authorization });
    if (nativeBody !== undefined) {
      response.setHeader("Content-Type", "application/json");
      response.end(nativeBody);
      return;
    }
    if (mode === "hang") return;
    if (mode === "redirect") { response.writeHead(302, { Location: "/forbidden" }); response.end(); return; }
    if (mode === "oversize") { response.end("x".repeat(CAP + 1)); return; }
    if (mode === "invalid-json") { response.end("private-invalid"); return; }
    const root = request.url.startsWith("/wapi/v2.14/?");
    const params = new URL(request.url, "https://fixture.invalid").searchParams;
    if ((mode === "http-anchor" && !params.has("is_default"))
      || (mode === "http-true" && params.get("is_default") === "true")
      || (mode === "http-false" && params.get("is_default") === "false")) {
      response.writeHead(400); response.end("private-error"); return;
    }
    const scalar = params.get("_return_fields") === "name,is_default";
    const cache = params.get("_return_fields") === "name,max_cache_ttl,use_max_cache_ttl";
    const item = { name: mode === "view" ? "wrong" : env.WAPI_LAB_VIEW, _ref: "private-ref" };
    if (cache) {
      item.max_cache_ttl = cacheTtl;
      item.use_max_cache_ttl = useCacheTtl;
    }
    if (scalar && mode !== "missing-flag") item.is_default = mode === "false" ? false
      : mode === "mistyped-flag" ? "true" : true;
    if (mode === "extra") item.comment = "private-comment";
    if (mode === "private-key") item.privateKey = "private-value";
    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify(root ? { requested_version: mode === "version" ? "2.13" : "2.14", supported_objects: ["grid"] }
      : params.has("is_default") && (mode === "empty-filter"
        || (mode !== "ignored-filter" && params.get("is_default") !== String(item.is_default))) ? [] : [item]));
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const target = `127.0.0.1:${server.address().port}`;
  const env = { ...toolEnv, WAPI_HOST: HOST, WAPI_USERNAME: randomBytes(12).toString("hex"),
    WAPI_PASSWORD: randomBytes(24).toString("hex"), WAPI_LAB_VIEW: `${randomBytes(12).toString("hex")}&scalar`,
    WAPI_ALLOW_INSECURE_TLS: "1" };
  try {
    // Source copies, not production mutations, are the only injection seam.
    for (const file of ["native-python.py", "native-go.go", "native-powershell.ps1", "native-rust/src/main.rs"]) {
      const destination = resolve(work, file);
      await mkdir(resolve(destination, ".."), { recursive: true });
      await writeFile(destination, (await readFile(resolve(ROOT, file), "utf8")).replaceAll(HOST, target));
    }
    for (const file of ["Cargo.toml", "Cargo.lock"]) {
      await writeFile(resolve(work, "native-rust", file), await readFile(resolve(ROOT, "native-rust", file)));
    }
    for (const [command, args, cwd, extra] of [
      ["go", ["build", "-o", `${work}/read-go`, "native-go.go"], work,
        { GOPROXY: "off", GOSUMDB: "off", GOTOOLCHAIN: "local", GO111MODULE: "off", GOENV: "off" }],
      ["cargo", ["build", "--offline", "--locked"], `${work}/native-rust`,
        { CARGO_NET_OFFLINE: "true", CARGO_TARGET_DIR: `${work}/rust-target` }],
    ]) {
      const built = await boundedProcess(command, args, { cwd, env: { ...toolEnv, ...extra }, timeout: 120000, cap: 65536 });
      assert.ok(built.ok, `${command} offline native compile`);
    }
    const loopbackSpec = (command, args, options) => {
      const language = LANGUAGES.find(x => (x === "curl" && command === "curl") || (x === "bash" && command === "bash")
        || (x === "python" && command === "python3") || (x === "powershell" && command === "pwsh")
        || (x === "go" && command.endsWith("/read-go")) || (x === "rust" && command.endsWith("/read-parity")));
      assert.ok(language);
      let testCommand = command, testArgs = [...args];
      if (language === "python" || language === "powershell") testArgs = args.map(x => x.replace(ROOT, work));
      if (language === "go") testCommand = `${work}/read-go`;
      if (language === "rust") testCommand = `${work}/rust-target/debug/read-parity`;
      return { command: testCommand, args: testArgs, options: {
        ...options, input: (options.input || "").replaceAll(HOST, target),
        env: { ...options.env, WAPI_HOST: target }, timeout: mode === "hang" ? 2000 : options.timeout,
      } };
    };
    const loopbackRun = (command, args, options) => {
      const spec = loopbackSpec(command, args, options);
      return boundedProcess(spec.command, spec.args, spec.options);
    };
    const cacheItem = { name: env.WAPI_LAB_VIEW, max_cache_ttl: 604800, use_max_cache_ttl: true, _ref: "private-ref" };
    const { max_cache_ttl, ...missingTtl } = cacheItem;
    const { use_max_cache_ttl, ...missingFlag } = cacheItem;
    const cacheCases = [
      ...[0, 604800, 4294967295].flatMap(ttl => [false, true].map(flag =>
        [`uint-${ttl}-${flag}`, JSON.stringify([{ ...cacheItem, max_cache_ttl: ttl, use_max_cache_ttl: flag }]), true])),
      ...[true, false, "604800", null, 1.5, -1, 4294967296].map((ttl, i) =>
        [`ttl-type-${i}`, JSON.stringify([{ ...cacheItem, max_cache_ttl: ttl }]), false]),
      ["missing-ttl", JSON.stringify([missingTtl]), false],
      ["missing-flag", JSON.stringify([missingFlag]), false],
      ...[null, "true", 1, {}, []].map((flag, i) =>
        [`flag-type-${i}`, JSON.stringify([{ ...cacheItem, use_max_cache_ttl: flag }]), false]),
      ["foreign-name", JSON.stringify([{ ...cacheItem, name: "private-foreign" }]), false],
      ["missing-name", JSON.stringify([{ max_cache_ttl: 0, use_max_cache_ttl: false }]), false],
      ["extra-key", JSON.stringify([{ ...cacheItem, comment: "private-comment" }]), false],
      ["private-key", JSON.stringify([{ ...cacheItem, privateKey: "private-secret" }]), false],
      ["not-array", JSON.stringify(cacheItem), false],
      ["empty", "[]", false],
      ["two-items", JSON.stringify([cacheItem, cacheItem]), false],
      ["null-item", "[null]", false],
      ["array-item", "[[]]", false],
      ["nonobject-item", "[true]", false],
      ["malformed", '[{"private-secret":!}]', false],
      ["truncated", JSON.stringify([cacheItem]).slice(0, -1), false],
    ];
    const assertCacheRequest = () => {
      assert.equal(seen.length, 1, "cache TTL: one GET, no retries");
      assert.equal(seen[0].method, "GET");
      assert.equal(seen[0].auth, `Basic ${Buffer.from(`${env.WAPI_USERNAME}:${env.WAPI_PASSWORD}`).toString("base64")}`);
      const url = new URL(seen[0].url, "https://fixture.invalid");
      assert.equal(url.pathname, "/wapi/v2.14/view");
      assert.deepEqual(Object.fromEntries(url.searchParams), {
        name: env.WAPI_LAB_VIEW, _max_results: "2", _return_fields: "name,max_cache_ttl,use_max_cache_ttl",
      });
    };
    for (const language of LANGUAGES) {
      mode = "ok";
      // Exercise projection dispatch by decoded _return_fields, without body override.
      for (const ttl of [0, 604800, 4294967295]) for (const flag of [false, true]) {
        cacheTtl = ttl; useCacheTtl = flag; seen.length = 0;
        const result = await runLanguage(language, env, loopbackRun, "view-cache-ttl");
        assert.equal(result.outcome, "passed", `${language}: cache TTL ${ttl}/${flag}`);
        assert.equal(result.requests[0].maxCacheTtl, ttl);
        assert.equal(result.requests[0].useMaxCacheTtl, flag);
        assertCacheRequest();
        for (const secret of [env.WAPI_USERNAME, env.WAPI_PASSWORD, env.WAPI_LAB_VIEW, "private-ref"]) {
          assert.ok(!JSON.stringify(result).includes(secret));
        }
      }
      for (const [label, body, accepted] of cacheCases) {
        if (accepted) continue;
        nativeBody = body; seen.length = 0;
        const result = await runLanguage(language, env, loopbackRun, "view-cache-ttl");
        assert.equal(result.outcome, "failed", `${language}: cache TTL ${label}`);
        assertCacheRequest();
        for (const secret of [env.WAPI_LAB_VIEW, "private-ref", "private-comment", "private-secret", "private-foreign"]) {
          assert.ok(!JSON.stringify(result).includes(secret));
        }
      }
      nativeBody = undefined;
      seen.length = 0;
      assert.equal((await runLanguage(language, { ...env, WAPI_ALLOW_INSECURE_TLS: "0" },
        loopbackRun, "view-cache-ttl")).outcome, "failed");
      assert.equal(seen.length, 0);
      for (const failure of ["redirect", "oversize", "invalid-json", "hang"]) {
        mode = failure; seen.length = 0;
        assert.equal((await runLanguage(language, env, loopbackRun, "view-cache-ttl")).outcome, "failed");
        assertCacheRequest();
      }
      seen.length = 0; mode = "ok";
      const result = await runLanguage(language, env, loopbackRun);
      assert.equal(result.outcome, "passed", `${language}: real loopback HTTPS`);
      assert.equal(seen.length, 2, `${language}: exactly two requests`);
      assert.ok(seen.every(x => x.method === "GET"), `${language}: GET only`);
      assert.ok(seen.every(x => x.auth === `Basic ${Buffer.from(`${env.WAPI_USERNAME}:${env.WAPI_PASSWORD}`).toString("base64")}`),
        `${language}: Basic auth shape and value`);
      assert.equal(seen[0].url, "/wapi/v2.14/?_schema=1&_schema_version=2");
      assert.equal(seen[1].url, `/wapi/v2.14/view?name=${encodeURIComponent(env.WAPI_LAB_VIEW)}&_max_results=2&_return_fields=name`);
      const text = JSON.stringify(result);
      for (const secret of [env.WAPI_USERNAME, env.WAPI_PASSWORD, env.WAPI_LAB_VIEW, "private-ref"]) assert.ok(!text.includes(secret));
      seen.length = 0;
      const strict = await runLanguage(language, { ...env, WAPI_ALLOW_INSECURE_TLS: "0" }, loopbackRun);
      assert.equal(strict.outcome, "failed", `${language}: TLS verify default`);
      assert.equal(seen.length, 0);
      for (const failure of ["redirect", "oversize", "invalid-json", "version", "view", "hang"]) {
        mode = failure; seen.length = 0;
        const failed = await runLanguage(language, env, loopbackRun);
        assert.equal(failed.outcome, "failed", `${language}: ${failure} fails closed`);
        assert.ok(seen.length <= (failure === "view" ? 2 : 1), `${language}: no hidden followup/retry`);
        assert.ok(seen.every(x => x.url !== "/forbidden"), `${language}: redirect not followed`);
        assert.ok(!JSON.stringify(failed).includes("private-invalid"), `${language}: sanitization`);
      }
      for (const scalarMode of ["ok", "false"]) {
        mode = scalarMode; seen.length = 0;
        const scalar = await runLanguage(language, env, loopbackRun, "view-scalar");
        assert.equal(scalar.outcome, "passed", `${language}: scalar ${scalarMode}`);
        assert.equal(scalar.requests[0].isDefault, scalarMode !== "false");
        assert.equal(seen.length, 1, `${language}: scalar has no root repeat`);
        const scalarURL = new URL(seen[0].url, "https://fixture.invalid");
        assert.equal(scalarURL.pathname, "/wapi/v2.14/view");
        assert.deepEqual(Object.fromEntries(scalarURL.searchParams), {
          name: env.WAPI_LAB_VIEW, _max_results: "2", _return_fields: "name,is_default",
        });
        assert.equal(seen[0].method, "GET");
        assert.equal(seen[0].auth, `Basic ${Buffer.from(`${env.WAPI_USERNAME}:${env.WAPI_PASSWORD}`).toString("base64")}`);
        for (const secret of [env.WAPI_USERNAME, env.WAPI_PASSWORD, env.WAPI_LAB_VIEW, "private-ref"]) {
          assert.ok(!JSON.stringify(scalar).includes(secret));
        }
        seen.length = 0;
        const search = await runLanguage(language, env, loopbackRun, "view-boolean-search");
        assert.equal(search.outcome, "passed", `${language}: Boolean search ${scalarMode}`);
        assert.equal(seen.length, 3);
        assert.deepEqual(search.requests.map(x => x.count), scalarMode === "false" ? [1, 0, 1] : [1, 1, 0]);
        for (let i = 0; i < 3; i++) {
          const url = new URL(seen[i].url, "https://fixture.invalid");
          assert.equal(url.pathname, "/wapi/v2.14/view");
          assert.deepEqual(Object.fromEntries(url.searchParams), {
            name: env.WAPI_LAB_VIEW, ...(i ? { is_default: String(i === 1) } : {}),
            _max_results: "2", _return_fields: "name,is_default",
          });
          assert.equal(seen[i].method, "GET");
          assert.equal(seen[i].auth, `Basic ${Buffer.from(`${env.WAPI_USERNAME}:${env.WAPI_PASSWORD}`).toString("base64")}`);
        }
        for (const secret of [env.WAPI_USERNAME, env.WAPI_PASSWORD, env.WAPI_LAB_VIEW, "private-ref"]) {
          assert.ok(!JSON.stringify(search).includes(secret));
        }
      }
      seen.length = 0; mode = "ok";
      for (const [failure, count] of [["http-anchor", 1], ["http-true", 2], ["http-false", 3],
        ["empty-filter", 2], ["ignored-filter", 3]]) {
        mode = failure; seen.length = 0;
        const failed = await runLanguage(language, env, loopbackRun, "view-boolean-search");
        assert.equal(failed.outcome, "failed", `${language}: Boolean search ${failure}`);
        assert.equal(seen.length, count, `${language}: stop without fallback/retry`);
        assert.ok(!JSON.stringify(failed).includes("private-error"));
      }
      mode = "ok"; seen.length = 0;
      assert.equal((await runLanguage(language, { ...env, WAPI_ALLOW_INSECURE_TLS: "0" }, loopbackRun, "view-scalar")).outcome, "failed");
      assert.equal(seen.length, 0);
      for (const failure of ["redirect", "oversize", "invalid-json", "view", "hang", "missing-flag", "mistyped-flag", "extra", "private-key"]) {
        mode = failure; seen.length = 0;
        const failed = await runLanguage(language, env, loopbackRun, "view-scalar");
        assert.equal(failed.outcome, "failed", `${language}: scalar ${failure} fails closed`);
        assert.equal(seen.length, 1, `${language}: scalar no followup/retry`);
        assert.ok(seen.every(x => x.url !== "/forbidden"));
        for (const secret of ["private-invalid", "private-comment", "private-value", env.WAPI_LAB_VIEW]) {
          assert.ok(!JSON.stringify(failed).includes(secret));
        }
      }
    }
    // Native index-2 guards must reject before writing ANY stdout. These calls
    // deliberately bypass runLanguage/summarize and its independent Node guard.
    // Duplicate keys and parser extensions are not a cross-parser policy claim.
    const item = { name: env.WAPI_LAB_VIEW, is_default: true, _ref: "private-ref" };
    const cases = [
      ["true", JSON.stringify([item]), true],
      ["false", JSON.stringify([{ ...item, is_default: false }]), true],
      ["malformed", '[{"private-secret":!}]', false],
      ["truncated", JSON.stringify([item]).slice(0, -1), false],
      ["missing-name", JSON.stringify([{ is_default: true }]), false],
      ["foreign-name", JSON.stringify([{ ...item, name: "private-foreign" }]), false],
      ["wrong-case-name", JSON.stringify([{ ...item, name: env.WAPI_LAB_VIEW.toUpperCase() }]), false],
      ["missing-flag", JSON.stringify([{ name: item.name }]), false],
      ...[null, "true", 1, {}, []].map((flag, i) =>
        [`flag-type-${i}`, JSON.stringify([{ ...item, is_default: flag }]), false]),
      ["extra-key", JSON.stringify([{ ...item, comment: "private-comment" }]), false],
      ["private-key", JSON.stringify([{ ...item, privateKey: "private-secret" }]), false],
      ["not-array", JSON.stringify(item), false],
      ["zero-items", "[]", false],
      ["two-items", JSON.stringify([item, item]), false],
      ["nonobject-item", "[true]", false],
      ["null-item", "[null]", false],
      ["array-item", "[[]]", false],
    ];
    for (const language of ["python", "go", "powershell", "rust"]) {
      for (const index of [2, 3, 4, 5]) {
      const filteredCases = index === 5 ? cacheCases : index === 2 ? cases : [
        ["zero-items", "[]", true],
        ["matching", JSON.stringify([{ ...item, is_default: index === 3 }]), true],
        ["mismatching", JSON.stringify([{ ...item, is_default: index !== 3 }]), false],
        ...cases.filter(([label]) => !["true", "false", "zero-items"].includes(label)).map(([label, body]) => [label, body, false]),
      ];
      for (const [label, body, accepted] of filteredCases) {
        nativeBody = body;
        seen.length = 0;
        const spec = invocation(language, env, index);
        const local = loopbackSpec(spec.command, spec.args, { env: safeEnv(env, index) });
        const observed = await observeChild(local.command, local.args, local.options);
        const context = `${language}: native index ${index} ${label}`;
        assert.equal(observed.failure, undefined, `${context}: bounded observer`);
        assert.equal(observed.signal, null, `${context}: normal exit`);
        assert.ok(Number.isInteger(observed.code), `${context}: actual exit code`);
        if (accepted) {
          assert.equal(observed.code, 0, `${context}: accepted`);
          assert.equal(observed.stdoutBytes, Buffer.byteLength(body) + 4, `${context}: raw body/status IPC size`);
        } else {
          assert.notEqual(observed.code, 0, `${context}: rejected`);
          assert.equal(observed.stdoutBytes, 0, `${context}: no stdout before rejection`);
        }
        assert.equal(seen.length, 1, `${context}: exactly one request, no retry/followup`);
        assert.equal(seen[0].method, "GET", `${context}: no mutation`);
        const url = new URL(seen[0].url, "https://fixture.invalid");
        assert.equal(url.pathname, "/wapi/v2.14/view", `${context}: scalar route`);
        assert.deepEqual(Object.fromEntries(url.searchParams), {
          name: env.WAPI_LAB_VIEW, ...([3, 4].includes(index) ? { is_default: String(index === 3) } : {}),
          _max_results: "2", _return_fields: index === 5 ? "name,max_cache_ttl,use_max_cache_ttl" : "name,is_default",
        }, `${context}: scalar query`);
      }
      }
    }
  } finally {
    server.closeAllConnections();
    await new Promise(r => server.close(r));
    // Ephemeral test key, copied sources, lock and binaries are never evidence artifacts.
    await rm(work, { recursive: true, force: true });
  }
});
