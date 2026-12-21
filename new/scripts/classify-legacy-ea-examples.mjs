import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";
import { plainText } from "./render-appliance-field-reference.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const scriptPath = "new/scripts/classify-legacy-ea-examples.mjs";
export const artifactPath = "new/sources/legacy-ea-example-review.json";
export const indexPath = "new/sources/documentation-example-inventory.json";
export const objectsPath = "new/src/data/objects.json";
export const sourcePath = "current/10.113.21.71/wapidoc/additional/extattrsearch.html";
export const sourceSha256 = "1fa8299ce44ba7a2456da032112a01fea688f6e8eefc3f2eda2255e43828b751";

// Closed, source-reviewed mapping. A changed page requires a new human review,
// not regeneration of an approval from heuristics. No example body is stored.
export const reviews = [
  ["be6158e3f6b57ffd1abcfe0e10eab6540d7d46210a33ff26101dcb247cabf2bf", 63, 70, 62, 72, "EA field encoding JSON member fragment"],
  ["4b66526229264c836d12582fd7c52a4fa748b412b358eaf57ff9f56d2a0717a0", 78, 91, 76, 94, "Value-object field-description fragment with comments and placeholders"],
  ["17ffcf3306306625e006095f0e5e075e1ace9ed7ccb9172262a05b273703a4d2", 95, 101, 93, 107, "Extattrs insertion fragment"],
  ["b1259ca61268b4ea2ddc62ff813198aab979d269170e2bbcdb44a727856925df", 162, 163, 155, 164, "Source-authored GET request illustration; literal query spaces and quotes are not established HTTP encoding"],
  ["b1b00761352f2c1af00266f736f5a9ff8a4fd9f364d3bcbe86b46e0b2ce14ced", 175, 179, 168, 180, "Extattrs removal fragment; no DELETE method inferred"],
  ["670642c613be57f23bdb7bddd0ffc1265787c186e00e3ea7dbd9a8b4e9d681d3", 183, 186, 181, 189, "Conditional-value removal fragment; following error prose is not a response example"],
  ["cca5295bda496e1feb078196f786a78721f4a90f663a5a7ace98f3f03d465717", 192, 195, 190, 195, "Extattrs add/update fragment; no method inferred"],
].map(([id, start, end, contextStart, contextEnd, rationale], i) => ({
  id, start, end, contextStart, contextEnd, rationale, request: i === 3,
}));
const requireThat = (condition, message) => { if (!condition) throw new Error(message); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const decode = bytes => new TextDecoder("utf-8", { fatal: true }).decode(bytes);
const lineAt = (text, byte) => decode(Buffer.from(text).subarray(0, byte)).split("\n").length;

// Pure validation/classification entry point also permits small synthetic fixtures.
// Production always passes the immutable default review and page pin.
export function reviewSelection(index, page, objects, { mapping = reviews, expectedSha256 = sourceSha256 } = {}) {
  const text = decode(page);
  requireThat(hash(page) === expectedSha256, "Source hash mismatch: renewed source review required");
  const banners = [...new Set([...text.matchAll(/Infoblox WAPI ([0-9.]+) documentation/g)].map(m => m[1]))];
  requireThat(same(banners, ["2.13.7"]), "Source version drift");
  requireThat(Array.isArray(index.records), "Missing index records");
  const ids = index.records.map(r => r.id);
  requireThat(ids.every(id => /^[a-f0-9]{64}$/.test(id)) && new Set(ids).size === ids.length, "Invalid or duplicate record IDs");
  requireThat(mapping.length === 7 && new Set(mapping.map(r => r.id)).size === 7, "Expected seven curated IDs");
  const selected = index.records.filter(r => r.sourcePath === sourcePath);
  requireThat(selected.length === 7 && selected.every(r => mapping.some(m => m.id === r.id)), "Missing or extra selected IDs");
  const legacy = index.records.filter(r => r.sourcePopulation === "legacy-html").length;
  const modern = index.records.filter(r => r.sourcePopulation === "markdown").length;
  requireThat(legacy + modern === ids.length && index.stats.extractedBlocks === ids.length &&
    index.stats.blockPopulations["legacy-html"] === legacy && index.stats.blockPopulations.markdown === modern, "Inventory counts drift");
  const targets = objects.filter(o => o.objectName === "network");
  requireThat(targets.length === 1 && targets[0].slug === "network" && targets[0].sourcePath === "objects/network.html", "Active network target mismatch");
  const records = mapping.map(review => {
    const r = selected.find(r => r.id === review.id);
    requireThat(r && r.sourcePopulation === "legacy-html" && r.kind === "pre" && r.fileSha256 === expectedSha256, "Selected record binding mismatch");
    const l = r.locators, a = l.bodyStartByte, b = l.bodyEndByte;
    requireThat(Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b > a && b <= page.length, "Byte offset bounds mismatch");
    const raw = decode(page.subarray(a, b));
    requireThat(hash(raw) === r.bodySha256, "Body hash mismatch");
    requireThat(lineAt(text, a) === review.start && lineAt(text, b) === review.end &&
      l.bodyStartLine === review.start && l.bodyEndLine === review.end &&
      l.containerStartLine === review.start && l.containerEndLine === review.end, "Line/offset mismatch");
    requireThat(text.split("\n").length >= review.contextEnd, "Context bounds mismatch");
    requireThat(same(r.sourceVersion, { value: "2.13.7", status: "verified-banner", evidence: "literal-documentation-banner" }), "Record source version drift");
    const identity = serialize([r.sourcePath, r.headingPath, r.kind, r.bodySha256]);
    requireThat(r.occurrence === 1 && hash(identity + r.occurrence) === r.id, "Record identity mismatch");
    requireThat(r.language.status === "unknown" && r.language.authoredLabel === null, "Authoring language drift");
    const versions = review.request ? ["2.13.7"] : [];
    requireThat(same(r.explicitRequestVersions, versions), "Explicit request version drift");
    if (review.request) {
      const body = raw.split("\n").map(line => plainText(line)).join("\n").trim();
      requireThat(body === "GET /wapi/v2.13.7/network?*Building:='Data Center'", "Reviewed request target/illustration mismatch");
    }
    return {
      id: r.id, sourcePopulation: r.sourcePopulation, sourcePath: r.sourcePath,
      fileSha256: r.fileSha256, bodySha256: r.bodySha256, locators: r.locators,
      headingPath: r.headingPath,
      context: { startLine: review.contextStart, endLine: review.contextEnd },
      review: { status: "source-reviewed", basis: "closed-curated-mapping", rationale: review.rationale },
      form: review.request ? "request" : "partial-or-other",
      requestKind: review.request ? "source-authored-request-illustration" : null,
      method: { value: review.request ? "GET" : null, status: review.request ? "explicit" : "unknown" },
      target: review.request
        ? { value: "network", status: "explicit-path-active-object-match", kind: "collection",
          metadataRecord: { objectName: targets[0].objectName, slug: targets[0].slug,
            sourcePath: targets[0].sourcePath, sha256: hash(serialize(targets[0])) } }
        : { value: null, status: "unknown", kind: null },
      language: { value: null, status: "unknown" },
      sourceVersion: r.sourceVersion, explicitRequestVersions: versions,
      compatibility: "not-assessed",
      classification: { runnable: "not-established", invalid: "unknown", validity: "not-assessed",
        httpEncoding: "not-assessed", body: "not-assessed", schema: "not-assessed", quality: "not-assessed" },
    };
  });
  return {
    schemaVersion: 1,
    purpose: "Bounded OFFLINE source review only; no execution, HTTP/body/schema validation, or version compatibility established.",
    scope: { sourcePath, selection: "all seven indexed legacy-html records on this page only",
      bodyStorage: "hashes, byte offsets and line references only; no snippets or raw bodies",
      broaderClassification: "not-performed" },
    stats: { totalIndexed: ids.length, legacyEligible: legacy, selected: records.length,
      remainingLegacyUnreviewed: legacy - records.length, modernUnreviewed: modern,
      selectedOnly: { forms: { request: 1, "partial-or-other": 6, response: 0, unknown: 0 },
        methods: { GET: 1, unknown: 6 }, targets: { network: 1, unknown: 6 },
        sourceVersions: { "2.13.7": 7, unknown: 0 }, explicitRequestVersions: { "2.13.7": 1, unknown: 6 },
        languageUnknown: 7, runnableNotEstablished: 7, invalidUnknown: 7, compatibilityNotAssessed: 7 } },
    records,
  };
}

export async function generate(repository = root) {
  const read = async relative => fs.readFile(await safePath(repository, relative));
  const [indexBytes, objectsBytes, page, script] = await Promise.all([indexPath, objectsPath, sourcePath, scriptPath].map(read));
  const result = reviewSelection(JSON.parse(indexBytes), page, JSON.parse(objectsBytes));
  requireThat(result.stats.legacyEligible === 494 && result.stats.modernUnreviewed === 16438 &&
    result.stats.totalIndexed === 16932, "Reviewed inventory population drift");
  return { ...result, inputs: Object.fromEntries([
    ["script", scriptPath, script], ["index", indexPath, indexBytes],
    ["objectsMetadata", objectsPath, objectsBytes], ["page", sourcePath, page],
  ].map(([name, sourcePath, bytes]) => [name, { sourcePath, sha256: hash(bytes) }])) };
}
async function main() {
  const mode = process.argv[2] ?? "--check";
  requireThat(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check (default)");
  const output = serialize(await generate());
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, output);
  else requireThat(await fs.readFile(target, "utf8") === output, "Review ledger differs; run --write");
  console.log(`${mode} ${artifactPath}: 7 source-reviewed; 487 legacy and 16438 modern unreviewed`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
