import fs from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { childEnvironment, validateCapture } from "./go-sdk-request-capture.mjs";
import { generate as generateReview, artifactPath as reviewPath, catalog } from "./review-modern-read-examples-batch2.mjs";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const scriptPath = "new/scripts/go-sdk-batch2-request-capture.mjs";
export const artifactPath = "new/sources/go-sdk-batch2-request-capture.json";
export const fixturePath = "new/scripts/fixtures/go-sdk-request-capture";
export const sdk = "github.com/infobloxopen/infoblox-go-client/v2";
export const moduleSum = "h1:t45Mig7EI/+Syve3nv/cMQB+u6HWLOro0k+Lw7d+kLQ=";
export const testName = "TestConnectorGetObjectBatch2Capture";
export const limits = { timeoutMs: 120000, outputBytes: 1048576 };
export const sourcePin = {
  id: "3cae24c8f6ce7063dae12549744c5366fc16aa5d865a0f97553e7aed41823153",
  sourcePath: "new/src/content/reference/objects/ad-auth-service.md",
  fileSha256: "846465f016148bee55be1bb3c4660623fc446cccc0dc1fa08b423743a42a9c9f",
  bodySha256: "c6636055d56d4915db88da190a1d5a5e19a139e0c52523a3d8ca0981e335d4cc",
  locators: { bodyStartByte: 16676, bodyEndByte: 18847, bodyStartLine: 571,
    bodyEndLine: 638, containerStartLine: 570, containerEndLine: 639 },
};
export const authoredIntent = {
  objectType: "ad_auth_service", documentationSlug: "ad-auth-service",
  method: "GET", path: "/wapi/v2.13.7/ad_auth_service",
  query: [["_max_results", "25"], ["_return_fields", "name"]],
};
const insist = (ok, label) => { if (!ok) throw new Error(`Batch2 SDK capture rejected: ${label}`); };
const same = (a, b) => serialize(a) === serialize(b);

export async function bindSelection(repository = root, read = fs.readFile) {
  const load = async relative => read(await safePath(repository, relative));
  const review = await generateReview(repository); // Closed batch2 catalog; no subprocess.
  const disk = await load(reviewPath);
  insist(Buffer.isBuffer(disk) && disk.equals(Buffer.from(serialize(review))), "source review byte drift");
  insist(review.records.length === 96 && review.stats.sourceFiles === 16 &&
    same(review.records.map(r => r.id), catalog.map(r => r.id)), "review population drift");
  const matches = review.records.filter(r => r.id === sourcePin.id);
  insist(matches.length === 1, "unique closed case");
  const record = matches[0];
  insist(Object.entries(sourcePin).every(([k, v]) => same(record[k], v)) &&
    record.panelLanguage === "go" && record.authoredFenceLanguage === "go", "closed source metadata drift");
  const page = await load(sourcePin.sourcePath);
  insist(hash(page) === sourcePin.fileSha256, "page hash drift");
  new TextDecoder("utf-8", { fatal: true }).decode(page);
  const l = sourcePin.locators, bodyBytes = page.subarray(l.bodyStartByte, l.bodyEndByte);
  insist(hash(bodyBytes) === sourcePin.bodySha256, "body hash drift");
  const lineAt = byte => page.subarray(0, byte).toString("utf8").split("\n").length;
  insist(lineAt(l.bodyStartByte) === l.bodyStartLine && lineAt(l.bodyEndByte) === l.bodyEndLine &&
    l.containerStartLine === l.bodyStartLine - 1 && l.containerEndLine === l.bodyEndLine + 1, "line locator drift");
  const body = new TextDecoder("utf-8", { fatal: true }).decode(bodyBytes);
  // Tokens corroborate the already fully hash-pinned reviewed body, not semantics.
  insist(body.includes('newWAPIObject("ad_auth_service", []string{"name"}, nil)') &&
    body.includes('map[string]string{"_max_results": "25"}') &&
    body.includes('envDefault("WAPI_VERSION", "2.13.7")'), "reviewed authored construction drift");
  return { record, reviewSha256: hash(disk) };
}

export async function dependencyPaths(repository = root) {
  const files = (await fs.readdir(await safePath(repository, fixturePath))).filter(n => n.endsWith(".go")).sort();
  insist(files.includes("main.go") && files.includes("get_object_test.go") &&
    files.includes("get_object_batch2_test.go"), "fixture closure");
  return [
    ...files.map(n => `${fixturePath}/${n}`), `${fixturePath}/go.mod`, `${fixturePath}/go.sum`,
    scriptPath, "new/scripts/go-sdk-batch2-request-capture.test.mjs",
    "new/scripts/go-sdk-request-capture.mjs", "new/scripts/read-example-contract.mjs",
    "new/scripts/review-modern-read-examples-batch2.mjs",
    "new/scripts/inventory-active-search.mjs", "new/scripts/inventory-documentation-examples.mjs",
  ];
}

export function validateEvidence(value) {
  const expected = { requestorInitCalls: 1, constructorRequestorCalls: 0, requestorSendCalls: 1,
    decodedFixtureElements: 1, decodedFixtureMatches: true, HTTPRequestsSent: 0,
    mode: "GetObject/in-memory-requestor/batch2" };
  insist(value && same(Object.keys(value).sort(), ["capture", ...Object.keys(expected)].sort()),
    "evidence fields");
  insist(Object.entries(expected).every(([k, v]) => value[k] === v), "method counts/decode");
  const capture = validateCapture(value.capture, authoredIntent);
  insist(same(capture.headerNames, ["Content-Type"]) &&
    capture.rawQuery === "_max_results=25&_return_fields=name" && capture.bodyPresent === true &&
    capture.bodyBytes === 0 && capture.contentLength === 0, "closed capture shape");
  return { capture, methodEvidence: expected };
}

export async function generate(repository = root, { runner = spawnSync, environment = process.env, read = fs.readFile } = {}) {
  const bound = await bindSelection(repository, read); // Every binding before Go.
  const load = async relative => read(await safePath(repository, relative));
  const paths = await dependencyPaths(repository);
  const before = await Promise.all(paths.map(async sourcePath => ({ sourcePath, sha256: hash(await load(sourcePath)) })));
  const mod = (await load(`${fixturePath}/go.mod`)).toString("utf8");
  const sums = (await load(`${fixturePath}/go.sum`)).toString("utf8");
  insist(!/\b(?:replace|exclude)\b/.test(mod) && mod.includes(`require ${sdk} v2.12.0`), "module pin");
  insist(sums.split("\n").filter(l => l === `${sdk} v2.12.0 ${moduleSum}`).length === 1, "module sum pin");
  const options = { cwd: await safePath(repository, fixturePath), env: childEnvironment(environment),
    encoding: "utf8", timeout: limits.timeoutMs, maxBuffer: limits.outputBytes, shell: false,
    stdio: ["ignore", "pipe", "pipe"] };
  function run(args) {
    let result;
    try { result = runner("go", args, options); } catch { throw new Error("Batch2 SDK capture rejected: subprocess operation"); }
    insist(result && !result.error && !result.signal && result.status === 0 &&
      typeof result.stdout === "string" && typeof result.stderr === "string" &&
      result.stderr === "" && Buffer.byteLength(result.stdout) <= limits.outputBytes,
    "offline subprocess operation");
    return result.stdout;
  }
  insist(run(["mod", "verify"]).trim() === "all modules verified", "module verification output");
  let module;
  try { module = JSON.parse(run(["list", "-mod=readonly", "-m", "-json", sdk])); }
  catch { throw new Error("Batch2 SDK capture rejected: offline module metadata"); }
  insist(module?.Path === sdk && module.Version === "v2.12.0" && module.Sum === moduleSum && !module.Replace,
    "selected module");
  const output = run(["test", "-mod=readonly", "-count=1", "-run", `^${testName}$`, "-v", "."]);
  const lines = output.trim().split(/\r?\n/);
  insist(lines.length === 5 && lines[0] === `=== RUN   ${testName}` &&
    lines[1].startsWith("SDK_BATCH2_CAPTURE ") &&
    new RegExp(`^--- PASS: ${testName} \\([0-9.]+s\\)$`).test(lines[2]) &&
    lines[3] === "PASS" && /^ok\s+requestcapture\s+[0-9.]+s$/.test(lines[4]), "closed test output");
  let evidence;
  try { evidence = JSON.parse(lines[1].slice("SDK_BATCH2_CAPTURE ".length)); }
  catch { throw new Error("Batch2 SDK capture rejected: metadata JSON"); }
  const validated = validateEvidence(evidence);
  insist(same(await dependencyPaths(repository), paths), "fixture membership changed");
  for (const pin of before) insist(hash(await load(pin.sourcePath)) === pin.sha256, "harness changed during execution");
  const rebound = await bindSelection(repository, read);
  insist(same(bound, rebound), "source changed during execution");
  return {
    schemaVersion: 1, checkpoint: "CP-28-GO-SDK-CONSTRUCTION-02",
    scope: "One authored batch2 construction case; actual SDK GetObject and in-memory requestor; not source execution",
    sdk: { module: sdk, version: "v2.12.0", sum: moduleSum, moduleVerifyExit: 0 },
    source: { ...sourcePin, headingPath: bound.record.headingPath,
      sourceVersion: bound.record.sourceVersion, explicitRequestVersions: bound.record.explicitRequestVersions,
      sdkVersionConfiguration: bound.record.sdkVersionConfiguration,
      sourceFormReview: { sourcePath: reviewPath, sha256: bound.reviewSha256 } },
    authoredIntent, harness: before, ...validated,
    independentStages: { endpointValidity: "unknown", vendorSemantics: "unknown", authentication: "unknown",
      TLS: "unknown", transport: "not-exercised", serverAcceptance: "unknown", sourceRunnable: "not-established" },
    limitations: ["ad_auth_service is the literal authored objectType, distinct from documentation slug ad-auth-service; no semantic correction or endpoint validity established.",
      "HTTPRequestsSent=0 describes the no-transport code path, not OS packet monitoring.",
      "One fixed synthetic name decoded; not live response parity or general error-case coverage.",
      "Authored SDK default 2.13.7 is fixture configuration, not literal request source-version evidence; effective source wire version remains unknown.",
      "No Logout, HTTP client/transport, credentials, source-program execution, body/header values or raw diagnostics retained."],
  };
}

async function main() {
  const mode = process.argv[2] ?? "--check";
  insist(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check");
  const actual = Buffer.from(serialize(await generate()));
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, actual, { mode: 0o600 });
  else insist((await fs.readFile(target)).equals(actual), "artifact drift; no refresh");
  console.log(`${mode} ${artifactPath}: one constructor, one GetObject send, one synthetic decode, zero HTTP transport sends`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(() => {
    console.error("Batch2 Go SDK capture failed: offline dependency, binding, operation or capture mismatch; no raw diagnostics retained.");
    process.exitCode = 1;
  });
