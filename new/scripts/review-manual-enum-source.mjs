import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sections, serialize } from "./compare-appliance-snapshot.mjs";
import { plainText } from "./render-appliance-field-reference.mjs";
import { readSafe, validateVersion, hash, version } from "./inventory-active-search.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const sealedHash = "8d1ebd3dbe78ee2b9a8c479ffb11e1cff1e57a38d253a3007de3e336e17b2449";
export const input = "new/sources/wapi-2.13.7.enum-extraction-impact.json";
export const output = "new/sources/wapi-2.13.7.manual-enum-source-review.json";
const label = "current/10.113.21.71/wapidoc/";
const normalize = text => text.replace(/\s+/g, " ").trim();
const counts = values => Object.fromEntries([...new Set(values)].sort().map(k => [k, values.filter(v => v === k).length]));
const signature = texts => hash(JSON.stringify(texts.map(normalize)));
const profile = {
  name: "string-simple-valid-values-flat-literals-v1",
  definition: "Unique object.field signature in a balanced leaf section, exact field h3, correct group ancestor; exactly one Type marker. Entire Type body is String. paragraph followed by one simple DL with exact Valid values are: DT and one flat simple UL, each LI containing one bare-text P. No other markup or prose. Unique nonempty case-preserved literals match ^[A-Za-z0-9_][A-Za-z0-9_.:/-]*$. Conflicting historical clauses or additional valid-values evidence outside Type remain unresolved.",
};

export function reviewField(html, row) {
  const result = { fieldSectionAnchor: null, signatureAnchor: row.sourceReference.split("#")[1],
    typeBlockSha256: null, sourceFormatClass: "unlocated", structuralReason: "signature-not-unique" };
  const fail = reason => ({ ...result, structuralReason: reason });
  let depth = 0;
  for (const tag of html.matchAll(/<\/?section\b[^>]*>/gi)) {
    depth += tag[0].startsWith("</") ? -1 : 1;
    if (depth < 0) return fail("unbalanced-sections");
  }
  if (depth) return fail("unbalanced-sections");
  const tags = [...html.matchAll(/<dt\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/dt>/g)];
  const matches = tags.filter(m => m[1] === result.signatureAnchor);
  if (matches.length !== 1) return fail("signature-not-unique");
  const sig = matches[0], all = sections(html);
  const containers = all.filter(s => s.start < sig.index && s.start + s.html.length > sig.index);
  const leaf = containers.at(-1);
  if (!leaf || sections(leaf.html).length !== 1) return fail("signature-not-in-leaf-section");
  result.fieldSectionAnchor = leaf.id;
  const heading = [...leaf.html.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)];
  const signatureText = plainText(sig[0]).replace(/¶/g, "").trim();
  if (heading.length !== 1 || plainText(heading[0][1]).replace(/¶/g, "").trim() !== row.field ||
      signatureText !== row.field || result.signatureAnchor !== `${row.object}.${row.field}`)
    return fail("field-heading-or-signature-mismatch");
  if (!containers.slice(0, -1).some(s => s.id === row.group) ||
      containers.some(s => /function/.test(s.id || ""))) return fail("wrong-group-ancestor");
  if ([...leaf.html.matchAll(/<dt\b[^>]*class="[^"]*\bsig-object\b/g)].length !== 1)
    return fail("multiple-field-signatures");
  const markers = [...leaf.html.matchAll(/<p><strong>(Type|Create|Search|Notes)<\/strong><\/p>/g)];
  const types = markers.filter(m => m[1] === "Type");
  if (types.length !== 1) return fail("type-marker-not-unique");
  const type = types[0], next = markers.find(m => m.index > type.index);
  const body = leaf.html.slice(type.index + type[0].length, next?.index ?? leaf.html.lastIndexOf("</section>")).trim();
  result.typeBlockSha256 = hash(body);
  result.sourceFormatClass = /^<p>String\.<\/p>/.test(body) ? "string-type" : "other-type";
  const before = leaf.html.slice(0, type.index);
  const after = next ? leaf.html.slice(next.index) : "";
  if (row.reasons?.includes("conflicting-clauses") || row.clauses?.some(c => c.reason === "conflicting-clauses"))
    return fail("historical-conflicting-clauses");
  if (/valid\s+values/i.test(plainText(before + after))) return fail("additional-valid-values-evidence");
  const shape = /^<p>String\.<\/p>\s*<dl class="simple">\s*<dt>Valid values are:<\/dt>\s*<dd>\s*<ul class="simple">([\s\S]*?)<\/ul>\s*<\/dd>\s*<\/dl>$/.exec(body);
  if (!shape) return fail("type-body-outside-strict-profile");
  result.sourceFormatClass = "string-simple-valid-values-list";
  const items = [...shape[1].matchAll(/<li><p>([^<>]*)<\/p><\/li>/g)];
  if (!items.length || shape[1].replace(/<li><p>[^<>]*<\/p><\/li>/g, "").trim())
    return fail("list-not-flat-bare-text-paragraphs");
  const literals = items.map(m => plainText(m[1]));
  if (literals.some(v => !/^[A-Za-z0-9_][A-Za-z0-9_.:/-]*$/.test(v)))
    return fail("literal-outside-token-profile");
  if (new Set(literals).size !== literals.length) return fail("duplicate-literal-text");
  return { ...result, structuralReason: "recognized-strict-source-profile", sourceLiteralTexts: literals };
}

export function buildReview({ reportBytes, pages, expectedReportHash = sealedHash }) {
  if (hash(reportBytes) !== expectedReportHash) throw new Error("Sealed historical report SHA mismatch");
  const report = JSON.parse(reportBytes);
  if (report.version !== version) throw new Error("Historical report version mismatch");
  const manual = report.occurrences.filter(r => r.classification === "manual-review");
  const ids = new Set(), relevant = new Map();
  for (const row of manual) {
    if (ids.has(row.id)) throw new Error(`Duplicate historical occurrence ID: ${row.id}`);
    ids.add(row.id);
    const parts = row.sourceReference.split("#");
    if (parts.length !== 2 || !parts[1] || !parts[0].startsWith(label))
      throw new Error("Unsafe source reference");
    const relative = parts[0].slice(label.length);
    if (!/^objects\/[A-Za-z0-9_.:-]+\.html$/.test(relative) || relative.includes(".."))
      throw new Error("Unsafe source path");
    const entries = report.source.pages.filter(p => p.sourcePath === parts[0]);
    if (entries.length !== 1) throw new Error("Missing or duplicate historical page provenance");
    relevant.set(parts[0], entries[0]);
  }
  for (const [sourcePath, entry] of relevant) {
    const bytes = pages[sourcePath];
    if (!bytes || hash(bytes) !== entry.sha256) throw new Error(`Source SHA mismatch: ${sourcePath}`);
    validateVersion(bytes.toString("utf8"));
  }
  const rows = manual.map(row => ({
    id: row.id, sourceReference: row.sourceReference, object: row.object, field: row.field, group: row.group,
    historicalManualReasons: row.reasons, historicalSourceTextsSignature: signature(row.sourceTexts || []),
    historicalClausesTextSignature: signature((row.clauses || []).map(c => c.text)),
    ...reviewField(pages[row.sourceReference.split("#")[0]].toString("utf8"), row),
  })).sort((a, b) => a.sourceReference.localeCompare(b.sourceReference) || a.id.localeCompare(b.id));
  const recognized = rows.filter(r => r.sourceLiteralTexts);
  const unresolved = rows.filter(r => !r.sourceLiteralTexts);
  return {
    formatVersion: 1, version, status: "source-review-only",
    limitations: [
      "Historical manual-review source occurrences only; no current contract, generator, approval, or runtime assessment.",
      "sourceLiteralTexts are ordered source strings, not typed JSON Schema enums; no corrections are authorized.",
      "Unresolved profile failures are not proof of bad source. Historical node pointers are not a current-schema denominator.",
    ],
    provenance: { sealedReport: { sourcePath: input, sha256: hash(reportBytes) },
      pages: [...relevant.values()].sort((a,b) => a.sourcePath.localeCompare(b.sourcePath)), profile },
    signatureDefinition: "SHA256 of JSON array of sourceTexts, or clauses[].text respectively, in historical order; each string preserves case and collapses whitespace to one space and trims. Ordered literal vocabulary signatures use JSON arrays of recognized sourceLiteralTexts only.",
    totals: { sourceOccurrences: rows.length, byGroup: counts(rows.map(r => r.group)),
      sourceFormatClasses: counts(rows.map(r => r.sourceFormatClass)),
      recognizedSourceCandidates: recognized.length, unresolvedSourceOccurrences: unresolved.length,
      unresolvedReasons: counts(unresolved.map(r => r.structuralReason)),
      uniqueWhitespaceNormalizedSourceTexts: new Set(rows.map(r => r.historicalSourceTextsSignature)).size,
      uniqueWhitespaceNormalizedClausesText: new Set(rows.map(r => r.historicalClausesTextSignature)).size,
      uniqueOrderedLiteralVocabularies: new Set(recognized.map(r => signature(r.sourceLiteralTexts))).size },
    rows,
  };
}

async function guard(repository, relative, allowMissing = false) {
  let cursor = repository;
  if ((await fs.lstat(cursor)).isSymbolicLink()) throw new Error("Symlink repository");
  for (const part of relative.split("/")) {
    cursor = path.join(cursor, part);
    try { if ((await fs.lstat(cursor)).isSymbolicLink()) throw new Error(`Symlink path: ${relative}`); }
    catch (error) { if (!(allowMissing && cursor === path.join(repository, relative) && error.code === "ENOENT")) throw error; }
  }
}
export async function generate() {
  await guard(root, input);
  const reportBytes = await fs.readFile(path.join(root, input));
  if (hash(reportBytes) !== sealedHash) throw new Error("Sealed historical report SHA mismatch");
  const report = JSON.parse(reportBytes), pages = {};
  await guard(root, label.slice(0, -1));
  for (const sourcePath of [...new Set(report.occurrences.filter(r => r.classification === "manual-review")
    .map(r => r.sourceReference.split("#")[0]))].sort()) {
    if (!sourcePath.startsWith(label)) throw new Error("Unsafe source path");
    pages[sourcePath] = await readSafe(path.join(root, label), sourcePath.slice(label.length));
  }
  return buildReview({ reportBytes, pages });
}
async function main() {
  const args = process.argv.slice(2);
  if (args.length > 1 || args.length === 1 && !["--write", "--check"].includes(args[0]))
    throw new Error("Use no arguments (read-only summary), --check, or --write");
  const result = await generate(), bytes = serialize(result);
  if (args.length) {
    await guard(root, output, args[0] === "--write");
    if (args[0] === "--write") await fs.writeFile(path.join(root, output), bytes);
    else if (await fs.readFile(path.join(root, output), "utf8") !== bytes) throw new Error("Source review report drift");
  }
  console.log(JSON.stringify({ totals: result.totals, bytes: Buffer.byteLength(bytes), sha256: hash(bytes) }, null, 2));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
