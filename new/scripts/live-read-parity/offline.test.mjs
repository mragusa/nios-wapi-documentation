// Closed test-only injection: compile/read copied sources replacing the one literal
// target with THIS local ephemeral TLS server. No production selector or bypass.
// Fake credentials exist only in memory/environment. Never touches the appliance.
import test from "node:test";
import assert from "node:assert/strict";
import https from "node:https";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { ROOT, BUILD_ROOT, HOST, LANGUAGES, CAP, boundedProcess, safeEnv, runLanguage } from "./harness.mjs";

test("all six real transports: loopback TLS, routes/auth, no redirects, bounded bodies and deadline", { timeout: 180000 }, async () => {
  const work = resolve(BUILD_ROOT, "offline");
  await mkdir(work, { recursive: true });
  const toolEnv = safeEnv(process.env);
  const cert = await boundedProcess("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes",
    "-keyout", `${work}/key.pem`, "-out", `${work}/cert.pem`, "-days", "1", "-subj", "/CN=localhost"],
  { env: toolEnv, cap: 65536, timeout: 15000 });
  assert.ok(cert.ok, "offline certificate generation");
  let mode = "ok";
  const seen = [];
  const server = https.createServer({ key: await readFile(`${work}/key.pem`), cert: await readFile(`${work}/cert.pem`) }, (request, response) => {
    seen.push({ method: request.method, url: request.url, auth: request.headers.authorization });
    if (mode === "hang") return;
    if (mode === "redirect") { response.writeHead(302, { Location: "/forbidden" }); response.end(); return; }
    if (mode === "oversize") { response.end("x".repeat(CAP + 1)); return; }
    if (mode === "invalid-json") { response.end("private-invalid"); return; }
    const root = request.url.startsWith("/wapi/v2.14/?");
    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify(root ? { requested_version: mode === "version" ? "2.13" : "2.14", supported_objects: ["grid"] }
      : [{ name: mode === "view" ? "wrong" : env.WAPI_LAB_VIEW, _ref: "private-ref" }]));
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const target = `127.0.0.1:${server.address().port}`;
  const env = { ...toolEnv, WAPI_HOST: HOST, WAPI_USERNAME: randomBytes(12).toString("hex"),
    WAPI_PASSWORD: randomBytes(24).toString("hex"), WAPI_LAB_VIEW: randomBytes(12).toString("hex"),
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
    const loopbackRun = (command, args, options) => {
      const language = LANGUAGES.find(x => (x === "curl" && command === "curl") || (x === "bash" && command === "bash")
        || (x === "python" && command === "python3") || (x === "powershell" && command === "pwsh")
        || (x === "go" && command.endsWith("/read-go")) || (x === "rust" && command.endsWith("/read-parity")));
      assert.ok(language);
      let testCommand = command, testArgs = [...args];
      if (language === "python" || language === "powershell") testArgs = args.map(x => x.replace(ROOT, work));
      if (language === "go") testCommand = `${work}/read-go`;
      if (language === "rust") testCommand = `${work}/rust-target/debug/read-parity`;
      return boundedProcess(testCommand, testArgs, {
        ...options, input: (options.input || "").replaceAll(HOST, target),
        env: { ...options.env, WAPI_HOST: target }, timeout: mode === "hang" ? 2000 : options.timeout,
      });
    };
    for (const language of LANGUAGES) {
      seen.length = 0; mode = "ok";
      const result = await runLanguage(language, env, loopbackRun);
      assert.equal(result.outcome, "passed", `${language}: real loopback HTTPS`);
      assert.equal(seen.length, 2, `${language}: exactly two requests`);
      assert.ok(seen.every(x => x.method === "GET"), `${language}: GET only`);
      assert.ok(seen.every(x => x.auth === `Basic ${Buffer.from(`${env.WAPI_USERNAME}:${env.WAPI_PASSWORD}`).toString("base64")}`),
        `${language}: Basic auth shape and value`);
      assert.equal(seen[0].url, "/wapi/v2.14/?_schema=1&_schema_version=2");
      assert.equal(seen[1].url, `/wapi/v2.14/view?name=${env.WAPI_LAB_VIEW}&_max_results=2&_return_fields=name`);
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
    }
  } finally {
    server.closeAllConnections();
    await new Promise(r => server.close(r));
    // Ephemeral test key, copied sources, lock and binaries are never evidence artifacts.
    await rm(work, { recursive: true, force: true });
  }
});
