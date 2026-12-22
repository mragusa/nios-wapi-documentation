import fs from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";
import { bindSelection, limits } from "./validate-modern-read-syntax.mjs";
import { generate as generateContracts, recognizeTemplate, catalog } from "./review-shell-read-contracts.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const scriptPath = "new/scripts/mock-shell-read-examples.mjs";
export const artifactPath = "new/sources/shell-read-cli-mock-validation.json";
export const contractPath = "new/sources/shell-read-example-contracts.json";
export const contractSha256 = "30852e2edd3b1005c31836717cbcfe44a9ea53db043e0cc41dc84dfaacaff304";
export const contractScriptSha256 = "a312ee860088598fb5f4e76f996959e0eb9cdb6b109f39fd61681a08ccc0aaea";
export const scenarios = Object.freeze(["success", "missingHOST", "missingUSERNAME", "missingPASSWORD", "exit22", "exit7"]);
const preparedToken = Symbol("complete-source-preflight");
const insist = (ok, message) => { if (!ok) throw new Error(message); };
const same = (a, b) => serialize(a) === serialize(b);
const successOutput = "fixture-success\n\n\n";
const error22Output = "fixture-simulated-22\n\n";
const stderr22 = "fixture-simulated-22-error\n";
const stderr7 = "fixture-simulated-7-error\n";

export async function loadInputs(repository = root) {
  const read = async relative => fs.readFile(await safePath(repository, relative));
  const scriptBytes = await read("new/scripts/review-shell-read-contracts.mjs");
  insist(hash(scriptBytes) === contractScriptSha256, "Pinned static contract script drift; zero execution permitted");
  const bound = await bindSelection(repository);
  const generated = await generateContracts(repository); // Pure static comparison; never invokes a parser.
  const [contractBytes, reviewBytes] = await Promise.all([
    contractPath, "new/sources/modern-read-example-review.json",
  ].map(read));
  return { bound, generated, contractBytes, scriptBytes, reviewBytes };
}
export function prepareInputs(input) {
  insist(hash(input.scriptBytes) === contractScriptSha256 && hash(input.contractBytes) === contractSha256 &&
    input.contractBytes.toString("utf8") === serialize(input.generated), "Pinned static contract/script drift; zero execution permitted");
  const review = JSON.parse(input.reviewBytes);
  insist(hash(input.reviewBytes) === input.bound.reviewSha256 &&
    input.generated.inputs.sourceFormReview.sha256 === input.bound.reviewSha256 &&
    input.bound.records.length === 96 && review.records.length === 96 &&
    new Set(input.bound.records.map(r => r.id)).size === 96, "Complete 96-ID source preflight drift");
  for (let i = 0; i < 96; i++) {
    const r = input.bound.records[i], pinned = review.records[i];
    insist(r.id === pinned.id && ["sourcePath", "fileSha256", "bodySha256", "locators", "panelLanguage", "sourceVersion", "explicitRequestVersions"]
      .every(key => same(r[key], pinned[key])) && typeof r.body === "string" &&
      Buffer.byteLength(r.body) <= limits.inputBytes && hash(r.body) === pinned.bodySha256,
    "Source ID/body/hash/language/locator preflight drift; zero execution permitted");
  }
  const records = input.bound.records.filter(r => ["curl", "bash"].includes(r.panelLanguage));
  insist(records.length === 32 && input.generated.records.length === 32 &&
    same(records.map(r => r.id), catalog.map(p => p.record.id)), "Closed shell ID selection drift");
  const retained = records.map((r, i) => {
    const contract = input.generated.records[i];
    insist(r.id === contract.id && ["sourcePath", "fileSha256", "bodySha256", "locators"]
      .every(key => same(r[key], contract[key])) && r.panelLanguage === contract.language, "Shell contract source binding drift");
    insist(same(recognizeTemplate(r.panelLanguage, r.body, catalog[i].literalUrl), contract.contract),
      "Complete retained shell template/URL drift");
    return Object.freeze({ ...r, contract: contract.contract });
  });
  return Object.freeze({ [preparedToken]: true, records: Object.freeze(retained) });
}
async function workspace(action) {
  const preferred = path.join(os.tmpdir(), "opencode");
  const base = await fs.stat(preferred).then(s => s.isDirectory() ? preferred : os.tmpdir()).catch(() => os.tmpdir());
  const child = await fs.mkdtemp(path.join(base, "pass48-cli-shim-"));
  await fs.chmod(child, 0o700);
  let cleanup = true;
  try { return await action(child); }
  catch (error) { if (error.unsafeToRemove) cleanup = false; throw error; }
  finally { if (cleanup) await fs.rm(child, { recursive: true, force: true }); }
}
export const withMockWorkspace = workspace;
export function replacementEnvironment(caseRoot, variables = {}) {
  return { PATH: path.join(caseRoot, "bin"), HOME: caseRoot, TMPDIR: caseRoot, TMP: caseRoot, TEMP: caseRoot,
    LANG: "C", LC_ALL: "C", ...variables };
}
export function runOwnedProcess(executable, args, options, { spawnImpl = spawn, killImpl = process.kill,
  timeoutMs = limits.timeoutMs, closeTimeoutMs = 5000 } = {}) {
  insist(path.isAbsolute(executable) && typeof options.input === "string" &&
    Buffer.byteLength(options.input) <= limits.inputBytes, "Owned process input/executable bounds failure");
  return new Promise((resolve, reject) => {
    let child;
    try { child = spawnImpl(executable, args, { ...options, detached: true, shell: false, stdio: ["pipe", "pipe", "pipe"] }); }
    catch { reject(new Error("Mock operational failure: spawn")); return; }
    let stdout = "", stderr = "", stdoutBytes = 0, stderrBytes = 0, failure = null, closed = false, closeTimer;
    let cleanupUnconfirmed = false;
    const fail = reason => { failure ??= reason; };
    const killGroup = () => {
      if (!Number.isInteger(child.pid) || child.pid <= 1) return;
      try { if (killImpl(-child.pid, "SIGKILL") === false) { cleanupUnconfirmed = true; fail("owned-group cleanup"); } }
      catch (error) { if (error.code !== "ESRCH") { cleanupUnconfirmed = true; fail("owned-group cleanup"); } }
    };
    const terminate = reason => {
      fail(reason); killGroup();
      if (!closeTimer) closeTimer = setTimeout(() => {
        if (!closed) {
          const error = new Error("Mock operational failure: owned group close/stdio EOF unconfirmed");
          error.unsafeToRemove = true; reject(error);
        }
      }, closeTimeoutMs);
    };
    const timer = setTimeout(() => terminate("timeout"), timeoutMs);
    const collect = (name, chunk) => {
      const length = Buffer.byteLength(chunk);
      if (name === "stdout") {
        stdoutBytes += length;
        if (stdoutBytes <= limits.outputBytes) stdout += chunk.toString("utf8");
      } else {
        stderrBytes += length;
        if (stderrBytes <= limits.outputBytes) stderr += chunk.toString("utf8");
      }
      if (stdoutBytes > limits.outputBytes || stderrBytes > limits.outputBytes) terminate("output limit");
    };
    child.stdout.on("data", chunk => collect("stdout", chunk));
    child.stderr.on("data", chunk => collect("stderr", chunk));
    child.on("error", () => terminate("spawn/event"));
    child.stdin.on("error", () => terminate("stdin"));
    child.once("close", (code, signal) => {
      closed = true; clearTimeout(timer); clearTimeout(closeTimer); killGroup();
      if (signal) fail("signal");
      if (!Number.isInteger(code) || code < 0 || code > 255) fail("exit status");
      if (failure) {
        const error = new Error(`Mock operational failure: ${failure}`);
        if (cleanupUnconfirmed) error.unsafeToRemove = true;
        reject(error);
      }
      else resolve({ code, stdout, stderr, ownedGroupCleanup: true, stdioClosed: true });
    });
    try { child.stdin.end(options.input); } // Exact retained source string, never a rendered replacement.
    catch { terminate("stdin"); }
  });
}
export function validateShimConfig(config) {
  const allowed = ["success", "missingHOST", "missingUSERNAME", "missingPASSWORD", "exit22", "exit7"];
  if (!config || typeof config !== "object" || Array.isArray(config) ||
    Object.keys(config).length !== 1 || !allowed.includes(config.scenario)) throw new Error("Invalid closed shim config");
  return config.scenario;
}
function shimSource(nodeExecutable) {
  return `#!${nodeExecutable}
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const process = require("node:process");
${validateShimConfig.toString()}
try {
  const root = path.dirname(__dirname);
  const configPath = path.join(root, "config.json");
  const stat = fs.lstatSync(configPath);
  if (!stat.isFile() || stat.size > 1024 || (stat.mode & 0o777) !== 0o600) throw new Error();
  const scenario = validateShimConfig(JSON.parse(fs.readFileSync(configPath, "utf8")));
  const argv = process.argv.slice(2);
  if (argv.length > 32 || Buffer.byteLength(JSON.stringify(argv)) > 16384) throw new Error();
  fs.writeFileSync(path.join(root, "record.json"), JSON.stringify({ argv }), { flag: "wx", mode: 0o600 });
  if (scenario === "success") process.stdout.write(${JSON.stringify(successOutput)});
  else if (scenario === "exit22") {
    process.stdout.write(${JSON.stringify(error22Output)});
    process.stderr.write(${JSON.stringify(stderr22)}); process.exitCode = 22;
  } else if (scenario === "exit7") {
    process.stderr.write(${JSON.stringify(stderr7)}); process.exitCode = 7;
  } else throw new Error();
} catch { process.stderr.write("trusted-shim-failure\\n"); process.exitCode = 90; }
`;
}
export async function createCase(rootDir, scenario, nodeExecutable = process.execPath) {
  validateShimConfig({ scenario });
  insist(path.isAbsolute(nodeExecutable) && !/\s/.test(nodeExecutable), "Trusted absolute shim interpreter unavailable");
  try { await fs.access(nodeExecutable, constants.X_OK); }
  catch { throw new Error("Trusted shim interpreter unavailable; no fallback"); }
  const dir = await fs.mkdtemp(path.join(rootDir, "case-"));
  await fs.chmod(dir, 0o700);
  await fs.mkdir(path.join(dir, "bin"), { mode: 0o700 });
  await fs.writeFile(path.join(dir, "package.json"), '{"type":"commonjs"}\n', { flag: "wx", mode: 0o600 });
  await fs.writeFile(path.join(dir, "config.json"), JSON.stringify({ scenario }), { flag: "wx", mode: 0o600 });
  const source = shimSource(nodeExecutable);
  await fs.writeFile(path.join(dir, "bin/curl"), source, { flag: "wx", mode: 0o700 });
  return { dir, scenario, nodeExecutable, shimSha256: hash(source) };
}
export async function assertFreshCase(trial) {
  insist(same(await fs.readdir(path.join(trial.dir, "bin")), ["curl"]), "Private PATH contains unexpected entries");
  try { await fs.access(trial.nodeExecutable, constants.X_OK); }
  catch { throw new Error("Trusted shim interpreter unavailable; no fallback"); }
  const shim = path.join(trial.dir, "bin/curl");
  try {
    await fs.access(shim, constants.X_OK);
    insist(hash(await fs.readFile(shim)) === trial.shimSha256, "Trusted shim changed");
  } catch { throw new Error("Trusted shim unavailable/changed; no PATH fallback"); }
  const config = await fs.readFile(path.join(trial.dir, "config.json"));
  const configStat = await fs.lstat(path.join(trial.dir, "config.json"));
  insist(configStat.isFile() && (configStat.mode & 0o777) === 0o600, "Closed shim config file/mode drift");
  insist(config.length <= 1024 && validateShimConfig(JSON.parse(config)) === trial.scenario, "Closed shim config drift");
  try { await fs.lstat(path.join(trial.dir, "record.json")); }
  catch (error) { if (error.code === "ENOENT") return; throw new Error("Fresh shim record check failed"); }
  throw new Error("Stale shim record rejected before execution");
}
export async function probeTools(prepared, rootDir, run = runOwnedProcess) {
  insist(prepared[preparedToken], "Complete cohort preflight required before probes");
  const node = { version: process.version, binarySha256: hash(await fs.readFile(process.execPath)) };
  if (!["darwin", "linux", "freebsd"].includes(process.platform))
    return { platform: process.platform, node, bash: { status: "unavailable", version: null,
      reason: "POSIX-owned-process-groups-not-established" } };
  const trial = await createCase(rootDir, "success");
  await assertFreshCase(trial);
  for (const executable of ["/opt/homebrew/bin/bash", "/usr/local/bin/bash", "/bin/bash", "/usr/bin/bash"]) {
    try { await fs.access(executable, constants.X_OK); }
    catch (error) {
      if (error.code === "ENOENT") continue;
      throw new Error("Bash tool access operational failure");
    }
    const result = await run(executable, ["--noprofile", "--norc", "--version"],
      { cwd: trial.dir, env: replacementEnvironment(trial.dir), input: "" });
    const version = result.stdout.match(/^GNU bash, version ([0-9.]+)[^\n]*(?:\n|$)/)?.[1];
    insist(result.code === 0 && result.stderr === "" && version, "Bash tool version probe failure");
    return { platform: process.platform, node,
      bash: { status: "available", version, binarySha256: hash(await fs.readFile(executable)), executable } };
  }
  return { platform: process.platform, node, bash: { status: "unavailable", version: null,
    reason: "Bash-executable-not-found-in-fixed-trusted-locations" } };
}
export async function runPreparedCase(prepared, record, scenario, tool, rootDir,
  { run = runOwnedProcess, makeCase = createCase } = {}) {
  insist(prepared[preparedToken] && prepared.records.includes(record) && scenarios.includes(scenario) &&
    tool.status === "available", "Execution outside complete preflight/closed scenario allowlist");
  const trial = await makeCase(rootDir, scenario);
  await assertFreshCase(trial);
  const sentinel = path.join(trial.dir, "must-not-exist");
  const variables = {
    WAPI_HOST: "fixture.invalid",
    WAPI_USERNAME: `fixture user ' " $(printf sentinel > ${JSON.stringify(sentinel)})`,
    WAPI_PASSWORD: `fixture password ' " $(printf sentinel > ${JSON.stringify(sentinel)})`,
  };
  const missing = ({ "missingHOST": "WAPI_HOST", "missingUSERNAME": "WAPI_USERNAME", "missingPASSWORD": "WAPI_PASSWORD" })[scenario];
  if (missing) delete variables[missing];
  const result = await run(tool.executable, ["--noprofile", "--norc"],
    { cwd: trial.dir, env: replacementEnvironment(trial.dir, variables), input: record.body });
  insist(result.ownedGroupCleanup && result.stdioClosed, "Owned process group/stdio cleanup unconfirmed");
  let capture = null;
  try {
    const capturePath = path.join(trial.dir, "record.json");
    const stat = await fs.lstat(capturePath);
    insist(stat.isFile() && (stat.mode & 0o777) === 0o600 && stat.size <= limits.outputBytes, "Shim record shape/mode/bounds failure");
    capture = JSON.parse(await fs.readFile(capturePath, "utf8"));
    insist(capture && same(Object.keys(capture), ["argv"]) && Array.isArray(capture.argv) &&
      capture.argv.every(v => typeof v === "string"), "Shim record metadata failure");
  } catch (error) { if (error.code !== "ENOENT") throw new Error("Shim record invalid; no raw capture retained"); }
  const expectedCall = !missing;
  insist(Boolean(capture) === expectedCall, "Unexpected shim call count (exclusive record enforces one call)");
  if (capture) {
    const expected = ["--fail-with-body", "--show-error", "--silent", "--user",
      `${variables.WAPI_USERNAME}:${variables.WAPI_PASSWORD}`, "--header", "Accept: application/json",
      record.contract.url.literalUrl.replace("${WAPI_HOST}", "fixture.invalid")];
    insist(same(capture.argv, expected), "Shim argv boundary/value mismatch; no raw argv retained");
  }
  let expectedStdout = "", expectedStderr = "";
  if (scenario === "success") expectedStdout = record.panelLanguage === "curl" ? successOutput : "fixture-success\n";
  if (scenario === "exit22") {
    expectedStdout = record.panelLanguage === "curl" ? error22Output : "";
    expectedStderr = stderr22;
  }
  if (scenario === "exit7") expectedStderr = stderr7;
  if (missing) {
    insist(result.code > 0 && new RegExp(`^[^\\n]+: line [0-9]+: ${missing}: Set ${missing}\\n$`).test(result.stderr),
      "Missing-variable guard exit/diagnostic mismatch; no raw stderr retained");
  } else insist(result.code === ({ success: 0, exit22: 22, exit7: 7 })[scenario] && result.stderr === expectedStderr,
    "Controlled shim fixture exit/stderr mismatch");
  insist(result.stdout === expectedStdout, "Controlled fixture stdout/newline mismatch");
  try { await fs.lstat(sentinel); }
  catch (error) {
    if (error.code === "ENOENT") return {
      scenario, status: "passed", exitCode: result.code, shimCalls: expectedCall ? 1 : 0,
      argvMatchesContract: expectedCall ? true : null, stdoutMatchesFixture: true, stderrMatchesExpectation: true,
      stdoutFixtureSha256: hash(expectedStdout), interpolationSentinelAbsent: true, ownedGroupCleanup: true, stdioClosed: true,
    };
    throw new Error("Injection sentinel check failed");
  }
  throw new Error("Injection sentinel unexpectedly created");
}
export async function collectResults(prepared, tools, rootDir, executeCase = runPreparedCase) {
  insist(prepared[preparedToken], "Complete preflight required before any case");
  const records = [];
  for (const r of prepared.records) {
    const cases = [];
    for (const scenario of scenarios) cases.push(tools.bash.status === "available"
      ? await executeCase(prepared, r, scenario, tools.bash, rootDir)
      : { scenario, status: "unavailable", reason: tools.bash.reason });
    insist(cases.every(c => c.status === (tools.bash.status === "available" ? "passed" : "unavailable")),
      "Mock case result failure");
    records.push({
      id: r.id, sourcePath: r.sourcePath, fileSha256: r.fileSha256, bodySha256: r.bodySha256,
      locators: r.locators, language: r.panelLanguage, cliShimMock: tools.bash.status === "available" ? "passed" : "unavailable",
      cases, eligibleForThisTrustedCliShimFixture: true, liveEligibility: "unknown",
      independentStages: { http: "unknown", wireMethod: "unknown", wireEffects: "unknown", schema: "unknown",
        apiBehavior: "unknown", completeness: "unknown", runnable: "not-established", live: "unknown", security: "unknown",
        humanApproval: "unknown", runtimeBeyondTrustedFixture: "unknown" },
    });
  }
  const allCases = records.flatMap(r => r.cases);
  return { records, stats: { selected: records.length, passed: records.filter(r => r.cliShimMock === "passed").length,
    unavailable: records.filter(r => r.cliShimMock === "unavailable").length,
    scenarioExecutions: allCases.filter(c => c.status === "passed").length,
    fixtureShimCalls: allCases.reduce((n, c) => n + (c.shimCalls ?? 0), 0),
    byScenario: Object.fromEntries(scenarios.map(s => [s, allCases.filter(c => c.scenario === s && c.status === "passed").length])),
    sourceReviewUnionChanged: false } };
}
export async function generate(repository = root, { loader = loadInputs, probe = probeTools, executeCase = runPreparedCase } = {}) {
  const prepared = prepareInputs(await loader(repository)); // ALL source checks precede even a version probe.
  return workspace(async dir => {
    const tools = await probe(prepared, dir);
    const result = await collectResults(prepared, tools, dir, executeCase);
    if (tools.bash.status === "available") insist(hash(await fs.readFile(tools.bash.executable)) === tools.bash.binarySha256,
      "Bash binary changed during validation");
    insist(hash(await fs.readFile(process.execPath)) === tools.node.binarySha256, "Node interpreter changed during validation");
    const { executable, ...bash } = tools.bash;
    return {
      schemaVersion: 1, checkpoint: "CP-28-SHELL-CLI-MOCK-01", baseline: "29621407",
      scope: "Only 32 retained, pinned whole shell templates executed with a trusted non-network curl argv shim; not a generic PATH sandbox",
      limitations: ["CLI argv/guard/output/control-flow fixtures only; no real curl, HTTP, TLS, SDK or appliance behavior tested.",
        "Exit22 is a simulated HTTP-labeled fixture, not an HTTP status or wire observation.",
        "Fixture eligibility and passed CLI shim mocks do not establish completeness, runnability, safety or live eligibility.",
        "Selected bodies are stdin-only; captures, synthetic values and shim/config files exist only in owned private temporary storage."],
      inputs: { script: { sourcePath: scriptPath, sha256: hash(await fs.readFile(await safePath(repository, scriptPath))) },
        sourceContract: { sourcePath: contractPath, sha256: contractSha256 },
        contractScript: { sourcePath: "new/scripts/review-shell-read-contracts.mjs", sha256: contractScriptSha256 } },
      tools: { platform: tools.platform, node: tools.node, bash }, limits, ...result,
      processIsolationReference: "https://github.com/nodejs/node/blob/main/doc/api/child_process.md",
    };
  });
}
export function assertArtifact(existing, actual) {
  insist(same(existing.tools, actual.tools), "CLI mock tool/version/availability drift; no automatic refresh");
  insist(same(existing, actual), "CLI mock source/outcome artifact drift; inspect before explicit --write");
}
async function main() {
  const mode = process.argv[2] ?? "--check";
  insist(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check");
  const result = await generate();
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, serialize(result), { mode: 0o600 });
  else assertArtifact(JSON.parse(await fs.readFile(target, "utf8")), result);
  console.log(`${mode} ${artifactPath}: ${serialize({ tools: result.tools, stats: result.stats }).trim()}`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => {
    console.error(error.message.startsWith("CLI mock tool/version/availability drift") ? error.message :
      "CLI mock validation failed: source preflight, owned-process safety or fixture mismatch; raw diagnostics/captures suppressed.");
    process.exitCode = 1;
  });
