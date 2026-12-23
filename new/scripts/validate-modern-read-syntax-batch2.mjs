import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";
import {
  generate as generateReview, artifactPath as reviewPath, pagePins, catalog,
} from "./review-modern-read-examples-batch2.mjs";
import {
  collectResults, withIsolation, probeTool, runParser, limits, documentation, assertArtifact,
  scriptPath as harnessPath,
} from "./validate-modern-read-syntax.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const scriptPath = "new/scripts/validate-modern-read-syntax-batch2.mjs";
export const artifactPath = "new/sources/modern-read-syntax-validation-batch2.json";
const names = ["bash", "python", "powershell"];
const insist = (ok, message) => { if (!ok) throw new Error(message); };

export function assertBatch2ReviewBinding(review, bytes) {
  insist(Buffer.isBuffer(bytes) && bytes.equals(Buffer.from(serialize(review))),
    "Batch2 source review ledger drift; no trust-pin refresh permitted");
  insist(review.records.length === 96 && review.stats.sourceFiles === 16 &&
    pagePins.length === 16 && new Set(review.records.map(r => r.id)).size === 96 &&
    serialize(review.records.map(r => r.id)) === serialize(catalog.map(r => r.id)),
  "Batch2 exact closed source review population drift");
}

export async function bindSelection(repository = root) {
  const read = async relative => fs.readFile(await safePath(repository, relative));
  // Batch2 generation revalidates static pages/full indexed records, headings,
  // panel/fence linkage, byte/line locators and disjointness. No parser runs here.
  const review = await generateReview(repository);
  const bytes = await read(reviewPath);
  assertBatch2ReviewBinding(review, bytes);
  const pages = new Map(await Promise.all(pagePins.map(async pin => {
    const page = await read(pin.sourcePath);
    insist(hash(page) === pin.sha256, "Batch2 source page hash drift");
    new TextDecoder("utf-8", { fatal: true }).decode(page);
    return [pin.sourcePath, page];
  })));
  const records = review.records.map(r => {
    const page = pages.get(r.sourcePath), l = r.locators;
    insist(page && hash(page) === r.fileSha256 &&
      Number.isInteger(l.bodyStartByte) && Number.isInteger(l.bodyEndByte) &&
      l.bodyStartByte >= 0 && l.bodyEndByte > l.bodyStartByte && l.bodyEndByte <= page.length,
    "Batch2 body locator drift");
    const bodyBytes = page.subarray(l.bodyStartByte, l.bodyEndByte);
    insist(bodyBytes.length <= limits.inputBytes && hash(bodyBytes) === r.bodySha256, "Batch2 body hash drift");
    const lineAt = offset => page.subarray(0, offset).toString("utf8").split("\n").length;
    insist(lineAt(l.bodyStartByte) === l.bodyStartLine && lineAt(l.bodyEndByte) === l.bodyEndLine &&
      l.containerStartLine === l.bodyStartLine - 1 && l.containerEndLine === l.bodyEndLine + 1,
    "Batch2 line locator drift");
    return { ...r, body: new TextDecoder("utf-8", { fatal: true }).decode(bodyBytes) };
  });
  // Read both implementation bindings before entering parser isolation.
  return { records, reviewSha256: hash(bytes),
    scriptSha256: hash(await read(scriptPath)), harnessSha256: hash(await read(harnessPath)) };
}

export async function generate(repository = root, { probe = probeTool, parse = runParser } = {}) {
  const bound = await bindSelection(repository); // All 96 bindings before even a version probe.
  return withIsolation(async cwd => {
    const tools = Object.fromEntries(names.map(name => [name, probe(name, cwd)]));
    const controls = { bash: ["printf control\n", "if then\n"],
      python: ["value = 1\n", "if:\n"], powershell: ["$value = 1\n", "function {\n"] };
    for (const name of names) {
      const tool = tools[name];
      insist(tool?.name === name && ["available", "unavailable"].includes(tool.status),
        "Parser operational failure: tool disposition");
      if (tool.status === "available") {
        insist(/^[0-9]+(?:\.[0-9]+){1,3}$/.test(tool.version) && path.isAbsolute(tool.executable),
          "Parser operational failure: tool metadata");
        insist(parse(tool, controls[name][0], cwd).status === "accepted" &&
          parse(tool, controls[name][1], cwd).status === "rejected",
        "Parser operational failure: synthetic controls");
      } else insist(tool.version === null &&
        tool.reason === "executable-not-found-in-fixed-trusted-locations",
      "Parser operational failure: unavailable metadata");
    }
    // Generic existing collector, not its original cohort binder/generator.
    const result = collectResults(bound.records, tools, cwd, parse);
    return {
      schemaVersion: 1, checkpoint: "CP-22-MODERN-READ-SYNTAX-02",
      scope: "Independent offline parser stage for 96 exact batch2 IDs; selected programs are never executed",
      limitations: ["cURL acceptance is shell grammar only, not CLI options, expansion or execution.",
        "Parser acceptance establishes no completeness, imports, SDK behavior, runtime, safety or approval.",
        "Go/Rust are deferred and never probed or invoked by this stage.",
        "Operational failures abort without an artifact update; unavailable is not acceptance.",
        "Authored SDK defaults/overrides are not literal request versions or effective wire versions.",
        "No bodies, raw diagnostics, personal executable paths or environment values are persisted."],
      inputs: { script: { sourcePath: scriptPath, sha256: bound.scriptSha256 },
        reusableHarness: { sourcePath: harnessPath, sha256: bound.harnessSha256 },
        sourceFormReview: { sourcePath: reviewPath, sha256: bound.reviewSha256 } },
      documentation, limits,
      tools: Object.fromEntries(names.map(name => {
        const tool = tools[name];
        return [name, { name, status: tool.status, version: tool.version,
          ...(tool.status === "unavailable" ? { reason: tool.reason } : {}) }];
      })),
      ...result,
      records: result.records.map((r, i) => ({ ...r,
        headingPath: bound.records[i].headingPath,
        authoredFenceLanguage: bound.records[i].authoredFenceLanguage,
        sdkVersionConfiguration: bound.records[i].sdkVersionConfiguration })),
    };
  });
}

async function main() {
  const mode = process.argv[2] ?? "--check";
  insist(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check");
  const actual = await generate();
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, serialize(actual), { mode: 0o600 });
  else {
    const existing = await fs.readFile(target);
    assertArtifact(JSON.parse(existing), actual);
    insist(existing.equals(Buffer.from(serialize(actual))), "Batch2 artifact byte drift");
  }
  console.log(`${mode} ${artifactPath}: ${JSON.stringify(actual.stats)}`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(() => {
    console.error("Batch2 syntax validation failed: source, parser operation, tool or artifact drift; no raw diagnostics retained.");
    process.exitCode = 1;
  });
