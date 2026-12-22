import fs from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";
import { bindSelection, withIsolation, cleanEnvironment, limits } from "./validate-modern-read-syntax.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const scriptPath = "new/scripts/validate-modern-go-syntax.mjs";
export const artifactPath = "new/sources/modern-go-syntax-validation.json";
export const priorPath = "new/sources/modern-read-syntax-validation.json";
export const priorSha256 = "d08959627f0aaf8b0207976c1564c789f078b0dccafe7457bd2c356ba8bcb725";
export const baseline = "605a520c7e086813108120d46198328b18c32c48";
const insist = (ok, message) => { if (!ok) throw new Error(message); };
const same = (a, b) => serialize(a) === serialize(b);
const gofmtPaths = ["/opt/homebrew/bin/gofmt", "/usr/local/go/bin/gofmt", "/usr/local/bin/gofmt", "/usr/bin/gofmt"];
const goPaths = ["/opt/homebrew/bin/go", "/usr/local/go/bin/go", "/usr/local/bin/go", "/usr/bin/go"];
export const rustReason = "config-and-child-module-isolation-not-established";
// Current official Go API/CLI source was retrieved by the parent through Context7 before implementation.
export const documentation = [
  "https://github.com/golang/go/blob/master/src/cmd/gofmt/gofmt.go",
  "https://github.com/golang/go/blob/master/src/cmd/go/internal/version/version.go",
  "https://pkg.go.dev/go/parser",
];
export function environment(cwd) {
  return { ...cleanEnvironment(cwd), GOENV: "off", GOWORK: "off", GOTOOLCHAIN: "local",
    GOPROXY: "off", GOSUMDB: "off" };
}
function invoke(executable, args, input, cwd, spawn) {
  insist(path.isAbsolute(executable) && typeof input === "string" && Buffer.byteLength(input) <= limits.inputBytes,
    "Go parser input/executable bounds failure");
  let result;
  try {
    result = spawn(executable, args, { cwd, env: environment(cwd), input, timeout: limits.timeoutMs,
      maxBuffer: limits.outputBytes, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], shell: false, windowsHide: true });
  } catch { throw new Error("Go parser operational failure: spawn"); }
  if (result?.error?.code === "ENOENT") return { unavailable: true };
  insist(result && !result.error && !result.signal, "Go parser operational failure: spawn, signal, timeout or output limit");
  insist(typeof result.stdout === "string" && typeof result.stderr === "string" &&
    Buffer.byteLength(result.stdout) <= limits.outputBytes && Buffer.byteLength(result.stderr) <= limits.outputBytes,
  "Go parser operational failure: output bounds or shape");
  return result; // Both streams remain memory-only; callers return sanitized metadata only.
}
export async function probeGofmt(cwd, { spawn = spawnSync, readBinary = fs.readFile,
  formatterPaths = gofmtPaths, metadataPaths = goPaths } = {}) {
  for (const executable of formatterPaths) {
    insist(path.isAbsolute(executable), "Go parser executable must be absolute");
    let bytes;
    try { bytes = await readBinary(executable); }
    catch (error) {
      if (error.code === "ENOENT") continue;
      throw new Error("Go parser operational failure: binary read");
    }
    const binarySha256 = hash(bytes);
    for (const go of metadataPaths) {
      const result = invoke(go, ["version", executable], "", cwd, spawn);
      if (result.unavailable) continue;
      insist(result.status === 0 && result.stderr === "" && result.stdout.startsWith(executable + ": "),
        "Go parser operational failure: embedded-version metadata probe");
      const embeddedBuildGoVersion = result.stdout.slice(executable.length + 2).trim();
      insist(/^go[0-9]+\.[0-9]+(?:\.[0-9]+)?$/.test(embeddedBuildGoVersion),
        "Go parser operational failure: embedded-version shape");
      return { name: "gofmt", status: "available", binarySha256, embeddedBuildGoVersion, executable };
    }
    return { name: "gofmt", status: "unavailable", binarySha256, embeddedBuildGoVersion: null,
      reason: "embedded-version-metadata-probe-executable-not-found" };
  }
  return { name: "gofmt", status: "unavailable", binarySha256: null, embeddedBuildGoVersion: null,
    reason: "formatter-executable-not-found-in-fixed-trusted-locations" };
}
export function parseGo(tool, body, cwd, spawn = spawnSync) {
  insist(tool.status === "available", "Go parser tool unavailable");
  // NO flags/file arguments: gofmt parses stdin only. Formatted stdout is discarded.
  const result = invoke(tool.executable, [], body, cwd, spawn);
  insist(!result.unavailable, "Go parser operational failure: formatter disappeared after probe");
  if (result.status === 0) {
    insist(result.stderr === "", "Go parser operational failure: unexpected success diagnostic");
    return { status: "accepted", errorCount: 0, errors: [], errorType: null };
  }
  insist(result.status === 2 && result.stdout === "", "Go parser operational failure: unexpected formatter exit");
  const lines = result.stderr.trimEnd().split("\n");
  insist(lines.length > 0 && lines.length <= limits.inputBytes, "Go parser operational failure: diagnostic count");
  const locations = lines.map(line => {
    const match = line.match(/^<standard input>:([0-9]+):([0-9]+): /);
    insist(match, "Go parser operational failure: unrecognized diagnostic format");
    const [row, column] = match.slice(1).map(Number);
    insist([row, column].every(n => Number.isInteger(n) && n > 0 && n <= limits.inputBytes),
      "Go parser operational failure: diagnostic location bounds");
    return { line: row, column };
  });
  return { status: "rejected", errorCount: lines.length, errors: locations.slice(0, 8), errorType: "GoParseError" };
}
export function verifyPrior(bound, prior) {
  insist(Array.isArray(prior.records) && prior.records.length === 96 && bound.records.length === 96 &&
    new Set(prior.records.map(r => r.id)).size === 96 && new Set(bound.records.map(r => r.id)).size === 96,
  "Prior syntax exact 96-ID population drift");
  insist(prior.inputs.sourceFormReview.sha256 === bound.reviewSha256, "Prior source-form review hash binding drift");
  const selected = [];
  const counts = { accepted: 0, rejected: 0, unavailable: 0, deferred: 0 };
  const languages = {};
  for (let i = 0; i < 96; i++) {
    const r = prior.records[i], source = bound.records[i];
    insist(r.id === source.id && ["sourcePath", "fileSha256", "bodySha256", "locators", "sourceVersion", "explicitRequestVersions"]
      .every(key => same(r[key], source[key])) && r.language === source.panelLanguage &&
      same(r.sourceForm, source.form), "Prior syntax source/body/locator/language binding drift");
    languages[r.language] = (languages[r.language] ?? 0) + 1;
    const deferred = ["go", "rust"].includes(r.language);
    insist(r.syntax.status === (deferred ? "deferred" : "accepted"), "Prior per-ID syntax disposition drift");
    if (deferred) {
      insist(r.syntax.reason === "isolated-validator-not-established" && r.syntax.tool === null && r.syntax.version === null,
        "Prior deferred-stage binding drift");
      selected.push(source);
    }
    counts[r.syntax.status]++;
  }
  insist(same(languages, { curl: 16, bash: 16, python: 16, powershell: 16, go: 16, rust: 16 }) &&
    selected.length === 32 && same(counts, prior.stats.outcomes) &&
    same(counts, { accepted: 64, rejected: 0, unavailable: 0, deferred: 32 }),
  "Prior syntax independently counted population drift");
  return selected;
}
export function verifyPriorBytes(bytes) {
  insist(hash(bytes) === priorSha256, "Prior syntax immutable baseline artifact hash drift");
  return JSON.parse(bytes);
}
export async function bindPrior(repository = root) {
  const bound = await bindSelection(repository); // Rechecks all 96 source records and frozen source-form trust.
  const bytes = await fs.readFile(await safePath(repository, priorPath));
  const prior = verifyPriorBytes(bytes);
  return { selected: verifyPrior(bound, prior), prior };
}
export function collectResults(selected, prior, tool, cwd, parse = parseGo) {
  insist(selected.length === 32 && new Set(selected.map(r => r.id)).size === 32 &&
    selected.filter(r => r.panelLanguage === "go").length === 16 &&
    selected.filter(r => r.panelLanguage === "rust").length === 16, "Go/Rust selected population drift");
  insist(tool && ["available", "unavailable"].includes(tool.status), "Missing formatter tool disposition");
  const byPriorId = new Map(prior.records.map(r => [r.id, r]));
  const records = selected.map(r => {
    insist(byPriorId.get(r.id)?.syntax.status === "deferred", "Selected ID missing prior deferred disposition");
    let syntax;
    if (r.panelLanguage === "rust") syntax = { status: "deferred", reason: rustReason, tool: null };
    else syntax = tool.status === "unavailable"
      ? { status: "unavailable", reason: tool.reason, tool: "gofmt" }
      : { ...parse(tool, r.body, cwd), reason: "stdin-parser-only-no-import-resolution-or-execution", tool: "gofmt" };
    insist(["accepted", "rejected", "unavailable", "deferred"].includes(syntax.status), "Unexpected Go parser disposition");
    return {
      id: r.id, sourcePath: r.sourcePath, fileSha256: r.fileSha256, bodySha256: r.bodySha256,
      locators: r.locators, language: r.panelLanguage, sourceForm: r.form,
      priorSyntaxStatus: "deferred", syntax,
      independentStages: { completeness: "unknown", mockEligibility: "unknown", runnable: "not-established",
        runtime: "unknown", wireMethod: "unknown", wireEffects: "unknown", security: "unknown", humanApproval: "unknown" },
    };
  });
  const count = items => Object.fromEntries(["accepted", "rejected", "unavailable", "deferred"]
    .map(status => [status, items.filter(r => r.syntax.status === status).length]));
  const joined = new Map(prior.records.map(r => [r.id, r]));
  for (const r of records) joined.set(r.id, r);
  insist(joined.size === 96, "Combined parser-stage ID join drift");
  return { records, stats: { selected: 32, outcomes: count(records),
    byLanguage: Object.fromEntries(["go", "rust"].map(language => [language, count(records.filter(r => r.language === language))])) },
  combinedParserStagesNotExecution: { cohortIDs: 96, prior64NotRerun: true,
    join: "Per-ID replacement of prior Go/Rust deferred outcomes; not addition or execution",
    outcomes: count([...joined.values()]) } };
}
export async function generate(repository = root) {
  const bound = await bindPrior(repository);
  return withIsolation(async cwd => {
    const tool = await probeGofmt(cwd);
    if (tool.status === "available") {
      insist(parseGo(tool, "package main\nfunc main() {}\n", cwd).status === "accepted" &&
        parseGo(tool, "package main\nfunc {\n", cwd).status === "rejected",
      "Go parser operational failure: synthetic controls");
    }
    const result = collectResults(bound.selected, bound.prior, tool, cwd);
    if (tool.status === "available")
      insist(hash(await fs.readFile(tool.executable)) === tool.binarySha256, "Go parser binary changed during validation");
    const { executable, ...metadata } = tool;
    return {
      schemaVersion: 1, checkpoint: "CP-22-MODERN-GO-SYNTAX-01",
      scope: "Independent 32-ID Go/Rust stage plus explicitly joined historical 96-ID parser summary; no program execution",
      limitations: ["gofmt stdin parsing does not resolve imports or establish types, complete programs, runtime or safety.",
        "Formatted stdout and raw diagnostics are discarded; no selected body is written to disk.",
        "Rust is deferred pending config/child-module isolation; no Rust tool is invoked.",
        "The prior 64 accepted outcomes are hash-bound historical results, not rerun by this stage."],
      inputs: { baseline, script: { sourcePath: scriptPath, sha256: hash(await fs.readFile(await safePath(repository, scriptPath))) },
        priorSyntax: { sourcePath: priorPath, sha256: priorSha256 },
        sharedHarness: { sourcePath: "new/scripts/validate-modern-read-syntax.mjs",
          sha256: hash(await fs.readFile(await safePath(repository, "new/scripts/validate-modern-read-syntax.mjs"))) } },
      documentation, limits, tool: metadata, ...result,
    };
  });
}
export function assertArtifact(existing, actual) {
  insist(same(existing.tool, actual.tool), "Go parser embedded-version/binary-hash/availability drift; no automatic refresh");
  insist(same(existing, actual), "Go syntax artifact drift; inspect before explicitly using --write");
}
async function main() {
  const mode = process.argv[2] ?? "--check";
  insist(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check");
  const result = await generate();
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, serialize(result), { mode: 0o600 });
  else assertArtifact(JSON.parse(await fs.readFile(target, "utf8")), result);
  console.log(`${mode} ${artifactPath}: ${serialize({ tool: result.tool, stats: result.stats,
    combinedParserStagesNotExecution: result.combinedParserStagesNotExecution }).trim()}`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => {
    console.error(error.message.startsWith("Go parser embedded-version/binary-hash/availability drift") ? error.message :
      "Go syntax validation failed: source/prior binding, parser operation or artifact drift; no raw diagnostics retained.");
    process.exitCode = 1;
  });
