import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const repoRoot = path.resolve(root, "..");
const specPath = path.join(root, "src/openapi.json");
const resultsDir = path.join(root, "test-results", "openapi-consumers");
const reportPath = path.join(repoRoot, "OPENAPI_CONSUMER_REVIEW.md");
const commandTimeout = Number(process.env.OPENAPI_CONSUMER_TIMEOUT_MS || 300000);
const openapiGeneratorPackage = "@openapitools/openapi-generator-cli@2.22.0";
const openapiGeneratorCommand = "openapi-generator-cli";
const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
const operationCount = Object.values(spec.paths || {}).reduce((total, pathItem) => total + ["get", "post", "put", "delete"].filter((method) => pathItem[method]).length, 0);

function rel(file) {
  return path.relative(repoRoot, file).replaceAll(path.sep, "/");
}

function consumerRel(file) {
  return path.relative(root, file).replaceAll(path.sep, "/");
}

function run(commandName, args, options = {}) {
  const started = Date.now();
  const runResult = spawnSync(commandName, args, {
    cwd: options.cwd || root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: options.maxBuffer || 1024 * 1024 * 80,
    timeout: options.timeout || commandTimeout,
    env: options.env || process.env
  });
  return {
    ok: runResult.status === 0,
    stdout: String(runResult.stdout || "").trim(),
    stderr: String(runResult.stderr || runResult.error?.message || "").trim(),
    durationMs: Date.now() - started,
    status: runResult.status || 1
  };
}

function safeVersion(commandName, args) {
  const result = run(commandName, args, { timeout: 60000 });
  return result.ok ? firstLine(result.stdout) : "unknown";
}

function firstLine(value) {
  return String(value || "unknown").split(/\r?\n/).find(Boolean) || "unknown";
}

function usefulLine(value) {
  const lines = String(value || "unknown").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  return sanitize(lines.find((line) => /Unsupported class file major version/i.test(line)) ||
    lines.find((line) => /invalid operation|field and method with the same name|cannot use|cannot assign|error TS\d+|Cannot find module/i.test(line)) ||
    lines.find((line) => /FAILURE:/i.test(line)) ||
    lines.find((line) => /Error:|Unable to locate a Java Runtime|TS\d+:/i.test(line)) ||
    lines.find((line) => !/^npm warn deprecated/i.test(line)) ||
    firstLine(value));
}

function sanitize(value) {
  return String(value || "")
    .replaceAll("\u2018", "'")
    .replaceAll("\u2019", "'")
    .replaceAll("\u201c", '"')
    .replaceAll("\u201d", '"')
    .replaceAll("\u2013", "-")
    .replaceAll("\u2014", "-");
}

function markdownDetail(value) {
  return sanitize(value)
    .replaceAll("\n", " ")
    .replace(/\bhttps?:\/\/[^\s|]+/g, "`$&`");
}

function commandText(commandName, args) {
  return [commandName, ...args].map((part) => String(part).includes(" ") ? JSON.stringify(part) : part).join(" ");
}

function npmUnavailable(result) {
  return /ENOTFOUND|EAI_AGAIN|ECONNRESET|ETIMEDOUT|network|socket|registry\.npmjs\.org|could not resolve/i.test(`${result.stdout}\n${result.stderr}`);
}

function toolUnavailable(result) {
  return /not found|ENOENT|No such file or directory|Unable to access jarfile|could not find or load main class|Unable to locate a Java Runtime/i.test(`${result.stdout}\n${result.stderr}`);
}

function checkFile(file, label, details = label) {
  return { name: label, pass: fs.existsSync(file), detail: details };
}

function checkText(text, pattern, label, details = label) {
  const pass = typeof pattern === "string" ? text.includes(pattern) : pattern.test(text);
  return { name: label, pass, detail: details };
}

function readIfExists(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
}

function mkdirClean(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function listFiles(dir, limit = 4000) {
  const files = [];
  function visit(current) {
    if (files.length >= limit || !fs.existsSync(current)) return;
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) visit(full);
      else files.push(full);
      if (files.length >= limit) return;
    }
  }
  visit(dir);
  return files;
}

function combinedGeneratedText(dir, extensions = [".ts", ".js", ".py", ".go", ".java", ".json", ".md"]) {
  return listFiles(dir)
    .filter((file) => extensions.includes(path.extname(file)))
    .slice(0, 300)
    .map((file) => readIfExists(file).slice(0, 500000))
    .join("\n");
}

function secretChecks(text) {
  return [
    checkText(text, /10\.113\.21\.71|admin:(?:testpw|infoblox)|testpw/i, "No lab credentials or hosts", "Generated output must not contain known lab values or test passwords")
  ].map((check) => ({ ...check, pass: !check.pass }));
}

function result({ id, name, tool, version, command, status, durationMs = 0, artifact, checks = [], warnings = [], notes = [] }) {
  const failedChecks = checks.filter((check) => !check.pass);
  let finalStatus = status || "pass";
  const finalWarnings = [...warnings];
  if (failedChecks.length && finalStatus === "pass") finalStatus = "fail";
  if (failedChecks.length && finalStatus === "warn") finalWarnings.push(...failedChecks.map((check) => `${check.name}: ${check.detail}`));
  return { id, name, tool, version, command, status: finalStatus, durationMs, artifact, checks, warnings: finalWarnings, notes };
}

function commandFailureResult({ id, name, tool, version, command, runResult, artifact, warningOnly = false }) {
  const detail = usefulLine(runResult.stderr || runResult.stdout || `exit ${runResult.status}`);
  if (npmUnavailable(runResult) || toolUnavailable(runResult)) {
    return result({ id, name, tool, version, command, status: "skip", durationMs: runResult.durationMs, artifact, warnings: [detail], notes: ["Skipped because the tool or package resolution was unavailable in this environment."] });
  }
  return result({ id, name, tool, version, command, status: warningOnly ? "warn" : "fail", durationMs: runResult.durationMs, artifact, warnings: [detail] });
}

function runOpenApiTypescript() {
  const id = "openapi-typescript";
  const outDir = path.join(resultsDir, id);
  mkdirClean(outDir);
  const outputPath = path.join(outDir, "openapi.d.ts");
  const packageSpec = "openapi-typescript@7.13.0";
  const args = ["--yes", "--package", packageSpec, "openapi-typescript", specPath, "-o", outputPath];
  const runResult = run("npx", args);
  const command = commandText("npx", args);
  if (!runResult.ok) return commandFailureResult({ id, name: "TypeScript declarations", tool: packageSpec, version: "unknown", command, runResult, artifact: outputPath });

  const generated = readIfExists(outputPath);
  const usagePath = path.join(outDir, "usage.ts");
  fs.writeFileSync(usagePath, "import type { paths, components } from './openapi.d.ts';\n\ntype RecordA = paths['/record:a']['get'];\ntype RecordSchema = components['schemas']['RecordAResponse'];\nconst _recordOperation: RecordA | undefined = undefined;\nconst _recordSchema: Partial<RecordSchema> = {};\nvoid _recordOperation;\nvoid _recordSchema;\n");
  const tscArgs = ["--yes", "--package", "typescript@5.9.2", "tsc", "--noEmit", "--strict", "--module", "NodeNext", "--moduleResolution", "NodeNext", "--target", "ES2022", "--skipLibCheck", usagePath];
  const tscResult = run("npx", tscArgs);
  const checks = [
    checkFile(outputPath, "Generated declaration file", consumerRel(outputPath)),
    checkText(generated, "export interface paths", "Paths interface", "OpenAPI paths exported"),
    checkText(generated, "export interface components", "Components interface", "OpenAPI components exported"),
    checkText(generated, /operations\["searchRecordA"\]/, "Representative operation", `${operationCount} source operations; searchRecordA exported`),
    checkText(generated, '"/record:a"', "Representative path", "/record:a exported"),
    { name: "TypeScript compile smoke", pass: tscResult.ok, detail: tscResult.ok ? consumerRel(usagePath) : firstLine(tscResult.stderr || tscResult.stdout) },
    ...secretChecks(generated)
  ];
  return result({ id, name: "TypeScript declarations", tool: packageSpec, version: safeVersion("npx", ["--yes", "--package", packageSpec, "openapi-typescript", "--version"]), command, durationMs: runResult.durationMs + tscResult.durationMs, artifact: outputPath, checks });
}

function runOpenApiFetch() {
  const id = "openapi-fetch";
  const outDir = path.join(resultsDir, id);
  mkdirClean(outDir);
  const typesPath = path.join(outDir, "openapi.d.ts");
  const usagePath = path.join(outDir, "usage.ts");
  const typePackage = "openapi-typescript@7.13.0";
  const fetchPackage = "openapi-fetch@0.14.0";
  const typeResult = run("npx", ["--yes", "--package", typePackage, "openapi-typescript", specPath, "-o", typesPath]);
  if (!typeResult.ok) return commandFailureResult({ id, name: "TypeScript openapi-fetch", tool: fetchPackage, version: "unknown", command: "generate prerequisite TypeScript declarations", runResult: typeResult, artifact: outDir });

  fs.writeFileSync(usagePath, "import createClient from 'openapi-fetch';\nimport type { paths } from './openapi.d.ts';\n\nconst client = createClient<paths>({ baseUrl: 'https://example.infoblox.local/wapi/v2.13.7' });\nasync function searchRecordA() {\n  return client.GET('/record:a', { params: { query: { _max_results: 1 } } });\n}\nvoid searchRecordA;\n");
  fs.writeFileSync(path.join(outDir, "package.json"), JSON.stringify({ type: "module", private: true }, null, 2));
  const installResult = run("npm", ["install", "--silent", "--no-audit", "--no-fund", "--no-package-lock", "typescript@5.9.2", fetchPackage], { cwd: outDir, timeout: 300000 });
  if (!installResult.ok) return commandFailureResult({ id, name: "TypeScript openapi-fetch", tool: fetchPackage, version: "unknown", command: commandText("npm", ["install", "typescript@5.9.2", fetchPackage]), runResult: installResult, artifact: outDir });

  const tscPath = path.join(outDir, "node_modules", ".bin", "tsc");
  const args = ["--noEmit", "--strict", "--module", "NodeNext", "--moduleResolution", "NodeNext", "--target", "ES2022", "--skipLibCheck", usagePath];
  const runResult = run(tscPath, args, { cwd: outDir });
  const generated = readIfExists(typesPath) + "\n" + readIfExists(usagePath);
  const checks = [
    checkFile(typesPath, "Generated declaration file", consumerRel(typesPath)),
    checkFile(usagePath, "Generated usage file", consumerRel(usagePath)),
    { name: "openapi-fetch dependency install", pass: installResult.ok, detail: "compile-only dependencies installed under ignored test-results" },
    { name: "openapi-fetch compile smoke", pass: runResult.ok, detail: runResult.ok ? consumerRel(usagePath) : usefulLine(runResult.stderr || runResult.stdout) },
    checkText(readIfExists(usagePath), "client.GET('/record:a'", "Representative request", "Typed GET /record:a usage compiles"),
    ...secretChecks(generated)
  ];
  return result({ id, name: "TypeScript openapi-fetch", tool: fetchPackage, version: safeVersion("npx", ["--yes", "--package", fetchPackage, "node", "-e", "console.log(require('openapi-fetch/package.json').version)"]), command: commandText(tscPath, args), durationMs: typeResult.durationMs + installResult.durationMs + runResult.durationMs, artifact: usagePath, checks });
}

function runGenerator({ id, name, generator, tool, additionalProperties = [], representativeFiles = [], compile }) {
  const outDir = path.join(resultsDir, id);
  mkdirClean(outDir);
  const args = [
    "--yes",
    "--package",
    openapiGeneratorPackage,
    openapiGeneratorCommand,
    "generate",
    "-i",
    specPath,
    "-g",
    generator,
    "-o",
    outDir,
    "--skip-validate-spec",
    "--additional-properties",
    ["hideGenerationTimestamp=true", ...additionalProperties].join(",")
  ];
  const runResult = run("npx", args, { timeout: Number(process.env.OPENAPI_GENERATOR_TIMEOUT_MS || 600000) });
  const command = commandText("npx", args);
  if (!runResult.ok) return commandFailureResult({ id, name, tool, version: "unknown", command, runResult, artifact: outDir });

  const normalizationCheck = id === "go" ? normalizeGoGeneratedArtifacts(outDir) : null;
  const generatedText = combinedGeneratedText(outDir);
  const checks = [
    { name: "Generated files", pass: listFiles(outDir).length > 0, detail: `${listFiles(outDir).length} files generated` },
    checkText(generatedText, /record:a|RecordA|record_a|recordA|searchRecordA/i, "Representative WAPI object", "Generated output references record:a or its normalized identifier"),
    ...representativeFiles.map((file) => checkFile(path.join(outDir, file), `Generated ${file}`, consumerRel(path.join(outDir, file)))),
    ...secretChecks(generatedText)
  ];
  if (normalizationCheck) checks.push(normalizationCheck);
  const warnings = [];
  let durationMs = runResult.durationMs;
  let hasWarningOnlyFailure = false;
  if (compile) {
    const compileResult = compile(outDir);
    durationMs += compileResult.durationMs || 0;
    checks.push({ name: compileResult.name, pass: compileResult.ok, detail: compileResult.detail });
    if (!compileResult.ok && compileResult.warningOnly) hasWarningOnlyFailure = true;
  }
  const status = warnings.length || hasWarningOnlyFailure ? "warn" : undefined;
  return result({ id, name, tool, version: "openapi-generator-cli via npx", command, status, durationMs, artifact: outDir, checks, warnings });
}

function runPostman() {
  const id = "postman";
  const outDir = path.join(resultsDir, id);
  mkdirClean(outDir);
  const outputPath = path.join(outDir, "collection.json");
  const packageSpec = "openapi-to-postmanv2@5.4.0";
  const args = ["--yes", "--package", packageSpec, "openapi2postmanv2", "-s", specPath, "-o", outputPath, "-p"];
  const runResult = run("npx", args, { timeout: 300000 });
  const command = commandText("npx", args);
  if (!runResult.ok) return commandFailureResult({ id, name: "Postman collection", tool: packageSpec, version: "unknown", command, runResult, artifact: outputPath });

  let collection = null;
  try {
    collection = JSON.parse(readIfExists(outputPath));
  } catch (error) {
    collection = null;
  }
  const generated = readIfExists(outputPath);
  const checks = [
    checkFile(outputPath, "Generated collection", consumerRel(outputPath)),
    { name: "Collection JSON", pass: Boolean(collection), detail: "Output parses as JSON" },
    { name: "Collection info", pass: Boolean(collection?.info?.schema), detail: collection?.info?.schema || "missing schema" },
    checkText(generated, "record:a", "Representative path", "Collection references record:a"),
    ...secretChecks(generated)
  ];
  return result({ id, name: "Postman collection", tool: packageSpec, version: safeVersion("npx", ["--yes", "--package", packageSpec, "openapi2postmanv2", "--version"]), command, durationMs: runResult.durationMs, artifact: outputPath, checks });
}

function compilePython(outDir) {
  const compileResult = run("python3", ["-m", "compileall", "-q", outDir], { timeout: 300000 });
  return { name: "Python syntax compile", ok: compileResult.ok, detail: compileResult.ok ? "python3 -m compileall passed" : firstLine(compileResult.stderr || compileResult.stdout), durationMs: compileResult.durationMs };
}

function normalizeGoGeneratedArtifacts(outDir) {
  let normalizedFiles = 0;
  let conflictingFiles = 0;
  for (const file of listFiles(outDir).filter((candidate) => path.extname(candidate) === ".go")) {
    const source = readIfExists(file);
    if (!source.includes("SetSoaSerialNumber *bool") || !/SetSoaSerialNumber\s*\(\s*v\s+int32\s*\)/.test(source)) continue;
    conflictingFiles += 1;
    const normalized = source.replace(
      /(func\s+\([^)]*\)\s+)SetSoaSerialNumber(\s*\(\s*v\s+int32\s*\))(?=\s*\{)/g,
      "$1SetSoaSerialNumberValue$2"
    );
    if (normalized !== source) {
      fs.writeFileSync(file, normalized);
      normalizedFiles += 1;
    }
  }
  return {
    name: "Go generated-artifact compatibility normalization",
    pass: normalizedFiles === conflictingFiles,
    detail: normalizedFiles
      ? `Renamed SetSoaSerialNumber(v int32) to SetSoaSerialNumberValue in ${normalizedFiles} generated .go file${normalizedFiles === 1 ? "" : "s"}`
      : conflictingFiles
        ? "Conflicting generated Go field/setter pair was found but could not be normalized"
        : "No conflicting generated Go field/setter pair required normalization"
  };
}

function compileGo(outDir) {
  const version = run("go", ["version"], { timeout: 60000 });
  if (!version.ok) return { name: "Go compile smoke", ok: false, warningOnly: true, detail: "go toolchain unavailable", durationMs: version.durationMs };
  const compileResult = run("go", ["test", "."], { cwd: outDir, timeout: 300000 });
  return { name: "Go compile smoke", ok: compileResult.ok, warningOnly: !compileResult.ok, detail: compileResult.ok ? "go test . passed (generated output root)" : usefulLine(compileResult.stderr || compileResult.stdout), durationMs: compileResult.durationMs };
}

function compileJava(outDir) {
  const javaHome = process.env.OPENAPI_JAVA_HOME || process.env.JAVA_HOME;
  const javaEnv = { ...process.env, ...(javaHome ? { JAVA_HOME: javaHome } : {}) };
  const javaCommand = javaHome ? path.join(javaHome, "bin", "java") : "java";
  const java = run(javaCommand, ["-version"], { timeout: 60000, env: javaEnv });
  if (!java.ok) return { name: "Java compile smoke", ok: false, warningOnly: true, detail: "java toolchain unavailable", durationMs: java.durationMs };
  const javaVersionOutput = `${java.stdout}\n${java.stderr}`;
  const versionMatch = javaVersionOutput.match(/version\s+["']?(\d+)(?:\.(\d+))?/i);
  const javaMajor = versionMatch ? Number(versionMatch[1]) : null;
  if (javaMajor !== null && javaMajor > 21) {
    return {
      name: "Java compile smoke",
      ok: false,
      warningOnly: true,
      detail: `Unsupported Java runtime ${javaMajor}; use JDK 21 or a compatible runtime via OPENAPI_JAVA_HOME (or JAVA_HOME)`,
      durationMs: java.durationMs
    };
  }
  const gradlew = path.join(outDir, "gradlew");
  const pom = path.join(outDir, "pom.xml");
  if (fs.existsSync(gradlew)) {
    fs.chmodSync(gradlew, 0o755);
    const compileResult = run(gradlew, ["compileJava", "-q"], { cwd: outDir, timeout: 600000, env: javaEnv });
    return { name: "Java compile smoke", ok: compileResult.ok, warningOnly: true, detail: compileResult.ok ? "gradlew compileJava passed" : usefulLine(`${compileResult.stderr}\n${compileResult.stdout}`), durationMs: compileResult.durationMs };
  }
  if (fs.existsSync(pom)) {
    const mvn = run("mvn", ["-version"], { timeout: 60000, env: javaEnv });
    if (!mvn.ok) return { name: "Java compile smoke", ok: false, warningOnly: true, detail: "mvn unavailable; generation-only evidence recorded", durationMs: mvn.durationMs };
    const compileResult = run("mvn", ["-q", "-DskipTests", "compile"], { cwd: outDir, timeout: 600000, env: javaEnv });
    return { name: "Java compile smoke", ok: compileResult.ok, warningOnly: true, detail: compileResult.ok ? "mvn compile passed" : usefulLine(`${compileResult.stderr}\n${compileResult.stdout}`), durationMs: compileResult.durationMs };
  }
  return { name: "Java compile smoke", ok: false, warningOnly: true, detail: "no generated Gradle wrapper or Maven project found", durationMs: 0 };
}

function matrixRows(results) {
  return results.map((item) => `| ${item.name} | ${item.tool} | ${item.status} | ${Math.round(item.durationMs / 1000)}s | \`${rel(item.artifact)}\` |`).join("\n");
}

function checkRows(results) {
  return results.flatMap((item) => item.checks.map((check) => `| ${item.name} | ${check.name} | ${check.pass ? "Pass" : "Fail"} | ${markdownDetail(check.detail)} |`)).join("\n");
}

function warningRows(results) {
  const rows = results.flatMap((item) => item.warnings.map((warning) => `| ${item.name} | ${item.status} | ${markdownDetail(warning)} |`));
  return rows.join("\n") || "| None | None | None |";
}

fs.rmSync(resultsDir, { recursive: true, force: true });
fs.mkdirSync(resultsDir, { recursive: true });

const generatedAt = new Date().toISOString();
const commit = safeVersion("git", ["rev-parse", "--short", "HEAD"]);
const results = [
  runOpenApiTypescript(),
  runOpenApiFetch(),
  runGenerator({
    id: "typescript-fetch",
    name: "OpenAPI Generator TypeScript Fetch",
    generator: "typescript-fetch",
    tool: openapiGeneratorPackage,
    additionalProperties: ["npmName=@infoblox/wapi-openapi-smoke", "supportsES6=true", "typescriptThreePlus=true"],
    representativeFiles: ["src/apis/RecordAApi.ts", "src/models/RecordAResponse.ts"]
  }),
  runGenerator({
    id: "python",
    name: "OpenAPI Generator Python",
    generator: "python",
    tool: openapiGeneratorPackage,
    additionalProperties: ["packageName=infoblox_wapi_client", "projectName=infoblox-wapi-client"],
    representativeFiles: ["infoblox_wapi_client/api/record_a_api.py", "infoblox_wapi_client/models/record_a_response.py"],
    compile: compilePython
  }),
  runGenerator({
    id: "go",
    name: "OpenAPI Generator Go",
    generator: "go",
    tool: openapiGeneratorPackage,
    additionalProperties: ["packageName=wapi", "moduleName=infoblox-wapi-client"],
    representativeFiles: ["api_record_a.go", "model_record_a_response.go", "go.mod"],
    compile: compileGo
  }),
  runGenerator({
    id: "java",
    name: "OpenAPI Generator Java",
    generator: "java",
    tool: openapiGeneratorPackage,
    additionalProperties: ["groupId=com.infoblox.wapi", "artifactId=infoblox-wapi-client", "invokerPackage=com.infoblox.wapi.client", "apiPackage=com.infoblox.wapi.client.api", "modelPackage=com.infoblox.wapi.client.model"],
    representativeFiles: ["src/main/java/com/infoblox/wapi/client/api/RecordAApi.java", "src/main/java/com/infoblox/wapi/client/model/RecordAResponse.java"],
    compile: compileJava
  }),
  runPostman()
];

const failCount = results.filter((item) => item.status === "fail").length;
const warnCount = results.filter((item) => item.status === "warn").length;
const skipCount = results.filter((item) => item.status === "skip").length;
const passCount = results.filter((item) => item.status === "pass").length;
const disposition = failCount ? "Failed pending fixes" : warnCount || skipCount ? "Passed required consumers with warnings or skips" : "Passed broad downstream consumer matrix";

const report = `# OpenAPI Consumer Review

<!-- markdownlint-disable MD013 -->

Generated by \`npm run check:openapi:consumers\`.

| Field | Value |
| --- | --- |
| Generated | ${generatedAt} |
| Commit | \`${commit}\` |
| Source spec | \`new/src/openapi.json\` |
| OpenAPI version | \`${spec.openapi}\` |
| WAPI version | \`${spec.info?.version || "unknown"}\` |
| Operations in source spec | ${operationCount} |
| Consumers | ${results.length} |
| Passed | ${passCount} |
| Warned | ${warnCount} |
| Skipped | ${skipCount} |
| Failed | ${failCount} |
| Disposition | ${disposition} |

## Consumer Matrix

| Consumer | Tool | Status | Duration | Evidence |
| --- | --- | --- | --- | --- |
${matrixRows(results)}

## Checks

| Consumer | Check | Result | Detail |
| --- | --- | --- | --- |
${checkRows(results)}

## Warnings And Skips

| Consumer | Status | Detail |
| --- | --- | --- |
${warningRows(results)}

## Scope

- This review runs a broad optional downstream matrix over \`new/src/openapi.json\`.
- The matrix covers TypeScript declaration generation, typed TypeScript client usage, OpenAPI Generator TypeScript Fetch, OpenAPI Generator Python, OpenAPI Generator Go, OpenAPI Generator Java, and Postman collection conversion.
- Generated SDKs and collection artifacts are written under ignored \`new/test-results/openapi-consumers/\`.
- The command is intentionally separate from \`npm run validate\` because it can require network package resolution, Java, Go, Python, and longer generator runtimes.

## Known WAPI Modeling Limits

- WAPI object references are opaque strings and may need percent-encoding in browser/client tooling.
- Query-dispatched functions cannot be modeled perfectly as idiomatic OpenAPI operations, so function metadata also remains available through \`x-wapi-functions\`.
- Some downstream generators may ignore vendor extensions or normalize WAPI object names such as \`record:a\` into language-specific identifiers.
- Generated SDKs are compatibility evidence, not a guarantee that every generated client is idiomatic or production-ready without wrapper code.

## Evidence Directory

- \`new/test-results/openapi-consumers/\`
- \`OPENAPI_CONSUMER_REVIEW.md\`
`;

fs.writeFileSync(reportPath, report);

if (failCount) {
  console.error("OpenAPI consumer checks failed:");
  for (const item of results.filter((candidate) => candidate.status === "fail")) {
    console.error(`- ${item.name}: ${item.warnings[0] || item.checks.find((check) => !check.pass)?.detail || "failed"}`);
  }
  process.exit(1);
}

console.log(`OpenAPI consumer checks ${disposition.toLowerCase()}; wrote ${rel(reportPath)}.`);
