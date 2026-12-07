import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { parseObject, plainText, groups } from "./render-appliance-field-reference.mjs";
import { sections, serialize } from "./compare-appliance-snapshot.mjs";
import { supportsRegexSearch } from "./search-guidance.mjs";

export const version = "2.13.7";
const root = fileURLToPath(new URL("../../", import.meta.url));
const artifact = "new/sources/wapi-2.13.7.search-inventory.json";
export const hash = bytes => createHash("sha256").update(bytes).digest("hex");
export function validateVersion(html) {
  const found = [...new Set([...html.matchAll(/Infoblox WAPI ([0-9.]+) documentation/g)].map(m => m[1]))];
  if (found.length !== 1 || found[0] !== version) throw new Error(`Require exactly WAPI ${version} documentation`);
}
export function safeObjectPath(value) {
  if (typeof value !== "string" || !/^objects\/[a-zA-Z0-9_.:-]+\.html$/.test(value) || value.includes(".."))
    throw new Error(`Unsafe object sourcePath: ${value}`);
  return value;
}
export async function readSafe(directory, relative) {
  let cursor = directory;
  if ((await fs.lstat(directory)).isSymbolicLink()) throw new Error("Symlink source directory");
  if (relative !== "index.html") safeObjectPath(relative);
  for (const part of relative.split("/")) {
    cursor = path.join(cursor, part);
    if ((await fs.lstat(cursor)).isSymbolicLink()) throw new Error(`Symlink source: ${relative}`);
  }
  return fs.readFile(cursor);
}
export async function discoverSource(repository) {
  const candidates = [];
  if ((await fs.lstat(path.join(repository, "current"))).isSymbolicLink()) throw new Error("Symlink current directory");
  for (const entry of (await fs.readdir(path.join(repository, "current"), { withFileTypes: true })).sort((a,b) => a.name.localeCompare(b.name))) {
    if (!entry.isDirectory()) continue;
    const label = `current/${entry.name}/wapidoc`;
    const directory = path.join(repository, label);
    try {
      if ((await fs.lstat(directory)).isSymbolicLink()) throw new Error("Symlink snapshot");
      const bytes = await readSafe(directory, "index.html");
      const html = bytes.toString("utf8");
      if (html.includes(`Infoblox WAPI ${version} documentation`)) {
        validateVersion(html); candidates.push({ directory, label, indexBytes: bytes });
      }
    } catch (error) { if (error.code !== "ENOENT") throw error; }
  }
  if (candidates.length !== 1) throw new Error(`Expected one ${version} snapshot; found ${candidates.length}`);
  return candidates[0];
}
export function classifySearch(text, group) {
  const operators = [], gaps = [];
  // Only quoted tokens followed by parenthesized labels are modifier clauses.
  for (const match of text.matchAll(/[‘'“"]([^’'”"\n]+)[’'”"]\s*\(([^)\n]+)\)/g)) {
    const [clause, spelling, label] = match;
    if (/^(?:=|!=|:=|~=|<=|>=|<|>)$/.test(spelling)) operators.push({ spelling, label: plainText(label), clause });
    else gaps.push({ reason: "unknown-quoted-modifier", clause });
  }
  const unavailable = /\b(?:not available for search|not searchable)\b/i.test(text);
  const positive = /\b(?:is available for search|is searchable)\b/i.test(text) || operators.length > 0;
  const supported = positive || group === "search-only-fields";
  const searchStatus = unavailable && supported ? "conflicting" : unavailable ? "unavailable" : supported ? "supported" : "unestablished";
  // The helper accepts HTML, not plain text: comparison modifiers must not be
  // mistaken for tags spanning the intervening regex clause.
  const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const regexPositive = operators.some(o => o.spelling === "~=") || supportsRegexSearch({ searchHtml: escaped });
  const regexNegative = unavailable || /\b(?:no|not|unsupported|without)\b[^.;]*?(?:regular expressions?|~)|(?:regular expressions?|~)[^.;]*?\b(?:not supported|unsupported|not available|disabled)\b/i.test(text);
  const explicitRegex = operators.some(o => o.spelling.includes("~")) || /regular expressions?/i.test(text) && !regexNegative;
  const regexStatus = regexPositive && !regexNegative ? "supported" : regexNegative && !explicitRegex ? "unavailable" : "not-established";
  if (searchStatus === "conflicting" || regexNegative && explicitRegex) gaps.push({ reason: "conflicting-search-evidence" });
  if (text && !unavailable && !positive) gaps.push({ reason: "unrecognized-search-prose" });
  if (positive && !operators.length && !unavailable) gaps.push({ reason: "no-recognized-modifier-clause" });
  return { searchStatus, regexStatus, operators, gaps };
}
const sorted = values => [...new Set(values)].sort();
const difference = (a,b) => a.filter(x => !b.includes(x));
export function buildInventory({ label, indexBytes, metadataBytes, pages, diskPaths }) {
  validateVersion(indexBytes.toString("utf8"));
  const metadata = JSON.parse(metadataBytes.toString("utf8"));
  const gaps = [], objects = [];
  const generated = sorted(metadata.map(o => safeObjectPath(o.sourcePath)));
  const indexed = sorted([...indexBytes.toString("utf8").matchAll(/href=["'](objects\/[^"'#]+\.html)(?:#[^"']*)?["']/g)].map(m => safeObjectPath(m[1])));
  const disk = sorted(diskPaths.map(safeObjectPath));
  const sets = { sourceIndexed: indexed, generated, onDisk: disk };
  const differences = {};
  for (const [a,av] of Object.entries(sets)) for (const [b,bv] of Object.entries(sets)) if (a !== b) {
    differences[`${a}Not${b}`] = difference(av,bv);
    for (const sourcePath of differences[`${a}Not${b}`]) gaps.push({ reason: "object-set-difference", comparison: `${a}Not${b}`, sourcePath });
  }
  const seenNames = new Set(), seenPaths = new Set();
  for (const row of [...metadata].sort((a,b) => a.sourcePath.localeCompare(b.sourcePath) || a.objectName.localeCompare(b.objectName))) {
    if (seenNames.has(row.objectName) || seenPaths.has(row.sourcePath)) {
      gaps.push({ reason: "duplicate-object-metadata", object: row.objectName, sourcePath: row.sourcePath }); continue;
    }
    seenNames.add(row.objectName); seenPaths.add(row.sourcePath);
    const bytes = pages[row.sourcePath];
    const reference = `${label}/${row.sourcePath}`;
    if (!bytes) { gaps.push({ reason: "missing-object-page", sourcePath: reference }); objects.push({ name: row.objectName, sourcePath: reference, status: "missing" }); continue; }
    const sha256 = hash(bytes), html = bytes.toString("utf8");
    let parsed;
    try { validateVersion(html); parsed = parseObject(html, row.objectName, reference, sha256); }
    catch (error) {
      gaps.push({ reason: "unparsed-page", sourcePath: reference, sha256, message: error.message });
      objects.push({ name: row.objectName, sourcePath: reference, sha256, status: "unparsed" }); continue;
    }
    const pageGaps = [...parsed.gaps];
    // Audit evidence the bounded parser can otherwise leave outside its children.
    for (const group of groups) for (const container of sections(html).filter(s => s.id === group)) {
      const h3Count = [...container.html.matchAll(/<h3\b/gi)].length;
      const signatureCount = [...container.html.matchAll(/<dt\b[^>]*class="[^"]*\bsig-object\b/gi)].length;
      const parsedCount = parsed.groups[group].fields.length;
      if (h3Count !== parsedCount || signatureCount !== parsedCount)
        pageGaps.push({ group, reason: "unmatched-field-evidence", h3Count, signatureCount, parsedCount });
    }
    const populations = {};
    for (const group of groups) {
      populations[group] = { status: parsed.groups[group].status, fields: parsed.groups[group].fields.map(field => {
        const searchDocumentation = field.metadata.search ?? null;
        const evidence = classifySearch(searchDocumentation || "", group);
        for (const gap of evidence.gaps) pageGaps.push({ group, field: field.name, ...gap });
        return { id: `${version}:${row.objectName}:${group}:${field.name}`, name: field.name, group,
          sourceReference: `${reference}#${field.anchor}`, sourceSha256: sha256,
          typeDocumentation: field.metadata.type ?? null, searchDocumentation,
          searchSectionPresent: Object.hasOwn(field.metadata, "search"),
          searchStatus: evidence.searchStatus, regexStatus: evidence.regexStatus, documentedOperators: evidence.operators };
      }) };
    }
    for (const gap of pageGaps) gaps.push({ object: row.objectName, sourcePath: reference, sha256, ...gap });
    objects.push({ name: row.objectName, sourcePath: reference, sha256, status: "parsed", groups: populations, gaps: pageGaps });
  }
  const fields = objects.flatMap(o => groups.flatMap(g => o.groups?.[g].fields || []));
  const countBy = key => Object.fromEntries(sorted(fields.map(f => String(f[key]))).map(k => [k, fields.filter(f => String(f[key]) === k).length]));
  return { formatVersion: 1, checkpoint: "CP-20-INVENTORY-01 / CP03 foundation", version,
    scope: "Source-documentation inventory only. Eligible denominator: successfully parsed fields in the three declared groups, not all API fields. No operational coverage claim.",
    exclusions: ["functions", "structs", "runtime", "schema", "use-flag and inheritance review", "semantic parsing of numeric, boolean, EA, or nested restrictions"],
    reviewStatusForEveryField: { labStatus: "not-tested", operationalReview: "not-reviewed", schemaSupport: "not-assessed" },
    source: { label, index: { sourcePath: `${label}/index.html`, sha256: hash(indexBytes) },
      generatedObjects: { sourcePath: "new/src/data/objects.json", sha256: hash(metadataBytes) } },
    objectSets: sets, differences, objects, gaps,
    stats: { sourceIndexedObjects: indexed.length, generatedObjectRows: metadata.length, generatedObjects: generated.length, onDiskObjects: disk.length,
      parsedPages: objects.filter(o => o.status === "parsed").length, eligibleFields: fields.length,
      fieldsByGroup: countBy("group"), searchSectionPresent: fields.filter(f => f.searchSectionPresent).length,
      searchSectionAbsent: fields.filter(f => !f.searchSectionPresent).length, searchAvailability: countBy("searchStatus"), regexAvailability: countBy("regexStatus"),
      documentedOperatorFields: Object.fromEntries(sorted(fields.flatMap(f => f.documentedOperators.map(o => o.spelling))).map(op => [op, fields.filter(f => f.documentedOperators.some(o => o.spelling === op)).length])),
      parseGaps: gaps.length, gapsByReason: Object.fromEntries(sorted(gaps.map(g => g.reason)).map(r => [r,gaps.filter(g => g.reason === r).length])) } };
}
export async function generate(repository = root) {
  const source = await discoverSource(repository);
  const metadataBytes = await fs.readFile(path.join(repository, "new/src/data/objects.json"));
  const diskPaths = (await fs.readdir(path.join(source.directory, "objects"))).filter(n => n.endsWith(".html")).map(n => safeObjectPath(`objects/${n}`)).sort();
  const paths = sorted([...diskPaths, ...JSON.parse(metadataBytes).map(o => safeObjectPath(o.sourcePath))]);
  const pages = {};
  for (const relative of paths) {
    try { pages[relative] = await readSafe(source.directory, relative); }
    catch (error) { if (error.code !== "ENOENT") throw error; }
  }
  return buildInventory({ ...source, metadataBytes, pages, diskPaths });
}
export async function writeInventory(repository, bytes) {
  // Only the fixed artifact and its repository-local parents are writable.
  // Do not reject OS-level ancestor aliases outside the repository.
  for (const relative of ["new", "new/sources", artifact]) {
    try {
      if ((await fs.lstat(path.join(repository, relative))).isSymbolicLink())
        throw new Error(`Symlink inventory output: ${relative}`);
    } catch (error) {
      if (error.code !== "ENOENT" || relative !== artifact) throw error;
    }
  }
  await fs.writeFile(path.join(repository, artifact), bytes);
}
async function main() {
  if (process.argv.length !== 3 || !["--write", "--check"].includes(process.argv[2])) throw new Error("Use --write or --check");
  const result = await generate(), bytes = serialize(result), target = path.join(root, artifact);
  if (process.argv[2] === "--write") await writeInventory(root, bytes);
  else if (await fs.readFile(target, "utf8") !== bytes) throw new Error("Search inventory drift; run --write");
  console.log(JSON.stringify({ stats: result.stats, bytes: Buffer.byteLength(bytes), sha256: hash(bytes) }, null, 2));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(error => { console.error(error.message); process.exitCode = 1; });
