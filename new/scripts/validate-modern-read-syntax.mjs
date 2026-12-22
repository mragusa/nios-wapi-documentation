import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";
import { generate as generateReview, artifactPath as reviewPath, pagePins } from "./review-modern-read-examples.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const scriptPath = "new/scripts/validate-modern-read-syntax.mjs";
export const artifactPath = "new/sources/modern-read-syntax-validation.json";
export const limits = { inputBytes: 131072, outputBytes: 32768, timeoutMs: 15000 };
const insist = (ok, message) => { if (!ok) throw new Error(message); };
const same = (a, b) => serialize(a) === serialize(b);
const toolNames = ["bash", "python", "powershell"];
const candidates = {
  bash: ["/opt/homebrew/bin/bash", "/usr/local/bin/bash", "/bin/bash", "/usr/bin/bash"],
  python: ["/opt/homebrew/bin/python3", "/usr/local/bin/python3", "/usr/bin/python3"],
  powershell: ["/opt/homebrew/bin/pwsh", "/usr/local/bin/pwsh", "/usr/bin/pwsh"],
};
// Parent retrieved current public Context7 documentation before API implementation.
export const documentation = [
  "https://github.com/python/cpython/blob/main/Doc/library/ast.rst",
  "https://docs.python.org/3/using/cmdline.html",
  "https://www.gnu.org/software/bash/manual/bash.html",
  "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pwsh",
  "https://learn.microsoft.com/en-us/dotnet/api/system.management.automation.language.parser.parseinput?view=powershellsdk-7.6.0",
];
const pythonWrapper = `import ast, json, sys
try:
    ast.parse(sys.stdin.read(), mode="exec")
    result = {"status":"accepted","errorCount":0,"errors":[],"errorType":None}
except SyntaxError as error:
    result = {"status":"rejected","errorCount":1,"errors":[{"line":error.lineno or 0,"column":error.offset or 0}],"errorType":"SyntaxError"}
except ValueError:
    result = {"status":"rejected","errorCount":1,"errors":[{"line":0,"column":0}],"errorType":"ValueError"}
sys.stdout.write(json.dumps(result, separators=(",",":")))
`;
const powershellWrapper = `$ErrorActionPreference='Stop'
try {
  $tokens=$null; $parseErrors=$null
  [void][System.Management.Automation.Language.Parser]::ParseInput([Console]::In.ReadToEnd(),[ref]$tokens,[ref]$parseErrors)
  $parts=@()
  foreach ($item in $parseErrors) {
    if ($parts.Count -ge 8) { break }
    $parts += '{"line":'+[int]$item.Extent.StartLineNumber+',"column":'+[int]$item.Extent.StartColumnNumber+'}'
  }
  $status='accepted'; $errorType='null'
  if ($parseErrors.Count -gt 0) { $status='rejected'; $errorType='"ParseError"' }
  [Console]::Out.Write('{"status":"'+$status+'","errorCount":'+[int]$parseErrors.Count+',"errors":['+[string]::Join(',',$parts)+']'+',"errorType":'+$errorType+'}')
} catch { exit 3 }
`;
const psFlags = ["-NoLogo", "-NoProfile", "-NonInteractive", "-Command"];
export function parserArgs(name) {
  if (name === "bash") return ["--noprofile", "--norc", "-n"];
  if (name === "python") return ["-I", "-S", "-c", pythonWrapper];
  if (name === "powershell") return [...psFlags, powershellWrapper];
  throw new Error("Unknown parser tool");
}
export function cleanEnvironment(cwd) {
  const env = {
    PATH: "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin", HOME: cwd, TMPDIR: cwd, TMP: cwd, TEMP: cwd,
    XDG_CONFIG_HOME: cwd, XDG_CACHE_HOME: cwd, LANG: "C", LC_ALL: "C",
    POWERSHELL_TELEMETRY_OPTOUT: "1", POWERSHELL_UPDATECHECK: "Off", PSModulePath: "",
    DOTNET_CLI_TELEMETRY_OPTOUT: "1",
  };
  if (process.platform === "win32" && process.env.SystemRoot) env.SystemRoot = process.env.SystemRoot;
  return env;
}
export async function withIsolation(action) {
  const preferred = path.join(os.tmpdir(), "opencode");
  const temporaryRoot = await fs.stat(preferred).then(s => s.isDirectory() ? preferred : os.tmpdir()).catch(() => os.tmpdir());
  const child = await fs.mkdtemp(path.join(temporaryRoot, "pass45-syntax-"));
  try {
    await fs.chmod(child, 0o700);
    return await action(child);
  } finally {
    await fs.rm(child, { recursive: true, force: true });
  }
}
function invoke(executable, args, input, cwd, spawn) {
  insist(path.isAbsolute(executable) && typeof input === "string" && Buffer.byteLength(input) <= limits.inputBytes,
    "Parser input or executable bounds failure");
  let result;
  try {
    result = spawn(executable, args, { cwd, env: cleanEnvironment(cwd), input,
      timeout: limits.timeoutMs, maxBuffer: limits.outputBytes, encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"], shell: false, windowsHide: true });
  } catch { throw new Error("Parser operational failure: spawn"); }
  // Never expose child error messages, stdout or stderr in thrown diagnostics.
  if (result?.error?.code === "ENOENT") return { unavailable: true };
  insist(result && !result.error && !result.signal, "Parser operational failure: spawn, timeout, signal or output limit");
  insist(typeof result.stdout === "string" && typeof result.stderr === "string" &&
    Buffer.byteLength(result.stdout) <= limits.outputBytes && Buffer.byteLength(result.stderr) <= limits.outputBytes,
  "Parser operational failure: output shape or bounds");
  return result;
}
export function probeTool(name, cwd, spawn = spawnSync, paths = candidates[name]) {
  insist(toolNames.includes(name) && Array.isArray(paths), "Unknown parser probe");
  const args = name === "bash" ? ["--noprofile", "--norc", "--version"] :
    name === "python" ? ["-I", "-S", "--version"] :
      [...psFlags, "[Console]::Out.Write($PSVersionTable.PSVersion.ToString())"];
  for (const executable of paths) {
    const result = invoke(executable, args, "", cwd, spawn);
    if (result.unavailable) continue;
    insist(result.status === 0 && result.stderr === "", "Parser operational failure: version probe");
    const version = name === "bash" ? result.stdout.match(/^GNU bash, version ([0-9.]+)[^\n]*(?:\n|$)/)?.[1] :
      name === "python" ? result.stdout.trim().match(/^Python ([0-9.]+)$/)?.[1] :
        result.stdout.trim().match(/^([0-9.]+)$/)?.[1];
    insist(version && /^[0-9]+(?:\.[0-9]+){1,3}$/.test(version), "Parser operational failure: version shape");
    return { name, status: "available", version, executable };
  }
  return { name, status: "unavailable", version: null, reason: "executable-not-found-in-fixed-trusted-locations" };
}
export function runParser(tool, body, cwd, spawn = spawnSync) {
  insist(tool.status === "available" && toolNames.includes(tool.name), "Parser tool not available");
  const result = invoke(tool.executable, parserArgs(tool.name), body, cwd, spawn);
  insist(!result.unavailable, "Parser operational failure: tool disappeared after probe");
  if (tool.name === "bash") {
    insist(result.stdout === "" && [0, 1, 2].includes(result.status), "Parser operational failure: shell parser status");
    insist(result.status === 0 || result.stderr.length > 0, "Parser operational failure: missing shell rejection diagnostic");
    return { status: result.status === 0 ? "accepted" : "rejected",
      errorCount: result.status === 0 ? 0 : null, errors: [],
      errorType: result.status === 0 ? null : "ShellGrammarError" };
  }
  insist(result.status === 0 && result.stderr === "", "Parser operational failure: trusted wrapper status");
  let parsed;
  try { parsed = JSON.parse(result.stdout); } catch { throw new Error("Parser operational failure: malformed wrapper JSON"); }
  insist(parsed && same(Object.keys(parsed).sort(), ["errorCount", "errorType", "errors", "status"]) &&
    ["accepted", "rejected"].includes(parsed.status) && Number.isInteger(parsed.errorCount) &&
    parsed.errorCount >= 0 && parsed.errorCount <= 131072 && Array.isArray(parsed.errors) &&
    parsed.errors.length === Math.min(parsed.errorCount, 8) &&
    parsed.errors.every(e => e && same(Object.keys(e).sort(), ["column", "line"]) &&
      [e.line, e.column].every(n => Number.isInteger(n) && n >= 0 && n <= limits.inputBytes)) &&
    (parsed.status === "accepted" ? parsed.errorCount === 0 && parsed.errorType === null :
      parsed.errorCount > 0 && (tool.name === "python" ? ["SyntaxError", "ValueError"].includes(parsed.errorType) :
        parsed.errorType === "ParseError")), "Parser operational failure: wrapper metadata shape");
  return parsed;
}
export function assertReviewBinding(generated, diskBytes) {
  insist(diskBytes.toString("utf8") === serialize(generated), "Modern source review ledger drift; no trust-pin refresh permitted");
  insist(generated.records.length === 96 && generated.stats.sourceFiles === 16 &&
    new Set(generated.records.map(r => r.id)).size === 96, "Exact 96-ID source review binding drift");
}
export async function bindSelection(repository = root) {
  const read = async relative => fs.readFile(await safePath(repository, relative));
  const generated = await generateReview(repository);
  const disk = await read(reviewPath);
  assertReviewBinding(generated, disk);
  const pages = new Map(await Promise.all(pagePins.map(async pin => [pin.sourcePath, await read(pin.sourcePath)])));
  const records = generated.records.map(r => {
    const page = pages.get(r.sourcePath), l = r.locators;
    insist(page && hash(page) === r.fileSha256 && Number.isInteger(l.bodyStartByte) &&
      Number.isInteger(l.bodyEndByte) && l.bodyStartByte >= 0 && l.bodyEndByte > l.bodyStartByte &&
      l.bodyEndByte <= page.length, "Syntax-stage source/locator binding drift");
    const bytes = page.subarray(l.bodyStartByte, l.bodyEndByte);
    insist(bytes.length <= limits.inputBytes && hash(bytes) === r.bodySha256, "Syntax-stage source body hash drift");
    const body = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return { ...r, body };
  });
  return { records, reviewSha256: hash(disk) };
}
export function collectResults(records, tools, cwd, parse = runParser) {
  insist(records.length === 96 && new Set(records.map(r => r.id)).size === 96, "Syntax-stage exact ID population drift");
  const recordsOut = records.map(r => {
    const language = r.panelLanguage;
    insist(["curl", "bash", "python", "powershell", "go", "rust"].includes(language), "Unexpected selected language");
    const tool = tools[language === "curl" ? "bash" : language];
    const deferred = ["go", "rust"].includes(language);
    let syntax;
    if (deferred) syntax = { status: "deferred", reason: "isolated-validator-not-established", tool: null, version: null };
    else {
      insist(tool && ["available", "unavailable"].includes(tool.status), "Missing supported parser disposition");
      syntax = tool.status === "unavailable"
        ? { status: "unavailable", reason: tool.reason, tool: tool.name, version: null }
        : { ...parse(tool, r.body, cwd), reason: language === "curl" ? "shell-grammar-only-not-curl-cli-validation" :
          "parser-only-not-execution-or-completeness", tool: tool.name, version: tool.version };
      insist(["accepted", "rejected", "unavailable"].includes(syntax.status), "Unexpected parser disposition");
    }
    return {
      id: r.id, sourcePath: r.sourcePath, fileSha256: r.fileSha256, bodySha256: r.bodySha256,
      locators: r.locators, language, sourceForm: r.form, sourceVersion: r.sourceVersion,
      explicitRequestVersions: r.explicitRequestVersions, syntax,
      independentStages: { completeness: "unknown", mockEligibility: "unknown", runnable: "not-established",
        runtime: "unknown", wireMethod: "unknown", wireEffects: "unknown", security: "unknown", humanApproval: "unknown" },
    };
  });
  const counts = entries => Object.fromEntries(["accepted", "rejected", "unavailable", "deferred"]
    .map(status => [status, entries.filter(r => r.syntax.status === status).length]));
  const byLanguage = Object.fromEntries(["curl", "bash", "python", "powershell", "go", "rust"].map(language => {
    const entries = recordsOut.filter(r => r.language === language);
    insist(entries.length === 16, "Syntax-stage language population drift");
    return [language, counts(entries)];
  }));
  return { records: recordsOut, stats: { selected: 96, supportedSourceRecords: 64,
    deferredSourceRecords: 32, outcomes: counts(recordsOut), byLanguage } };
}
export async function generate(repository = root, { probe = probeTool, parse = runParser } = {}) {
  const bound = await bindSelection(repository); // Complete immutable source verification before any parser process.
  return withIsolation(async cwd => {
    const tools = Object.fromEntries(toolNames.map(name => [name, probe(name, cwd)]));
    const controls = { bash: ["printf control\n", "if then\n"], python: ["value = 1\n", "if:\n"],
      powershell: ["$value = 1\n", "function {\n"] };
    for (const name of toolNames) if (tools[name].status === "available") {
      insist(parse(tools[name], controls[name][0], cwd).status === "accepted" &&
        parse(tools[name], controls[name][1], cwd).status === "rejected", "Parser operational failure: synthetic controls");
    }
    const result = collectResults(bound.records, tools, cwd, parse);
    const script = await fs.readFile(await safePath(repository, scriptPath));
    return {
      schemaVersion: 1, checkpoint: "CP-22-MODERN-READ-SYNTAX-01",
      scope: "Independent offline syntax stage for 96 exact source-reviewed IDs; never executes selected programs",
      limitations: ["Shell acceptance does not validate curl options, substitutions, runtime or completeness.",
        "AST parsing does not establish compilation, imports, SDK behavior, runtime, safety or approval.",
        "Go/Rust are deferred pending an isolated validator, not unsupported or tool-unavailable.",
        "No source bodies, diagnostic text, personal tool paths or environment values are persisted."],
      inputs: { script: { sourcePath: scriptPath, sha256: hash(script) },
        sourceFormReview: { sourcePath: reviewPath, sha256: bound.reviewSha256 } },
      documentation, limits,
      tools: Object.fromEntries(toolNames.map(name => {
        const { executable, ...metadata } = tools[name];
        return [name, metadata];
      })),
      ...result,
    };
  });
}
export function assertArtifact(existing, actual) {
  insist(same(existing.tools, actual.tools), "Parser tool/version/availability drift; no automatic artifact refresh");
  insist(same(existing, actual), "Syntax validation artifact drift; inspect before explicitly using --write");
}
async function main() {
  const mode = process.argv[2] ?? "--check";
  insist(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check");
  const result = await generate();
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, serialize(result), { mode: 0o600 });
  else assertArtifact(JSON.parse(await fs.readFile(target, "utf8")), result);
  console.log(`${mode} ${artifactPath}: ${JSON.stringify(result.stats)}`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => {
    console.error(error.message.startsWith("Parser tool/version/availability drift") ? error.message :
      "Syntax validation failed: source, parser operation or artifact drift; no raw diagnostics retained.");
    process.exitCode = 1;
  });
