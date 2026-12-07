import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sections, serialize } from "./compare-appliance-snapshot.mjs";
import { parseObject, plainText } from "./render-appliance-field-reference.mjs";
import { hash, validateVersion, safeObjectPath } from "./inventory-active-search.mjs";

export const baselineSha256 = "d6bb70819ecc4efd0d20bc91b7cdf54a072137fc8a20a5cbd2e6c8a085b09175";
export const inventoryPath = "new/sources/wapi-2.13.7.search-inventory.json";
export const artifactPath = "new/sources/wapi-2.13.7.ea-search-evidence.json";
const root = fileURLToPath(new URL("../../", import.meta.url));
export const prose = "For how to search extensible attributes, see the following information.";

export async function safeRead(repository, relative) {
  if (!relative || path.isAbsolute(relative) || relative.includes("\\") || relative.split("/").some(p => !p || p === "." || p === ".."))
    throw new Error("Unsafe repository path");
  let cursor = repository;
  if ((await fs.lstat(cursor)).isSymbolicLink()) throw new Error("Symlink repository");
  for (const part of relative.split("/")) {
    cursor = path.join(cursor, part);
    if ((await fs.lstat(cursor)).isSymbolicLink()) throw new Error(`Symlink path: ${relative}`);
  }
  return fs.readFile(cursor);
}

export function searchBlock(html, object) {
  const anchor = `${object}.extattrs`;
  const anchors = [...html.matchAll(/<dt\b[^>]*\bid="([^"]+)"[^>]*>/gi)].filter(m => m[1] === anchor);
  if (anchors.length !== 1) throw new Error("missing-or-duplicate-field-anchor");
  const candidates = sections(html).filter(s => s.start < anchors[0].index && s.start + s.html.length > anchors[0].index);
  const section = candidates.sort((a,b) => a.html.length - b.html.length)[0];
  if (!section) throw new Error("missing-field-section");
  const parsed = parseObject(html, object);
  const field = parsed.groups.fields.fields.filter(f => f.name === "extattrs");
  if (field.length !== 1 || parsed.gaps.some(g => g.group === "fields" && (!g.field || g.field === "extattrs")))
    throw new Error("unparsed-field");
  const signatureEnd = section.html.indexOf("</dt>");
  const dlEnd = section.html.indexOf("</dl>", signatureEnd);
  if (dlEnd < 0) throw new Error("missing-signature-end");
  const body = section.html.slice(dlEnd + 5).replace(/<\/section>\s*$/, "");
  const markers = [...body.matchAll(/<p>\s*<strong>(Type|Create|Search|Notes)<\/strong>\s*<\/p>/gi)];
  const searches = markers.map((m,i) => ({ m,i })).filter(({m}) => m[1].toLowerCase() === "search");
  if (searches.length !== 1) throw new Error("missing-or-duplicate-Search");
  const {m,i} = searches[0];
  const block = body.slice(m.index + m[0].length, markers[i+1]?.index ?? body.length);
  return { block, text: plainText(block), hrefs: [...block.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>/gi)].map(m => m[1]) };
}

export function targetPath(href, source) {
  if (typeof href !== "string" || /[%?\\:&]/.test(href) || href.startsWith("/") || !/^[a-zA-Z0-9_./-]+#[a-zA-Z0-9_-]+$/.test(href))
    throw new Error("blocked-href");
  const [file, anchor] = href.split("#");
  const relative = path.posix.normalize(path.posix.join(path.posix.dirname(source), file));
  if (relative.startsWith("../") || relative !== "additional/extattrsearch.html" || anchor !== "extattrs-search")
    throw new Error("unsupported-or-escaping-href");
  return { relative, anchor };
}

export function targetSection(bytes, anchor) {
  const html = bytes.toString("utf8");
  validateVersion(html);
  const matches = [...html.matchAll(/\bid=["']([^"']+)["']/g)].filter(m => m[1] === anchor);
  if (matches.length !== 1) throw new Error(matches.length ? "ambiguous-anchor" : "missing-anchor");
  const enclosing = sections(html).filter(s => s.start <= matches[0].index && s.start + s.html.length > matches[0].index)
    .sort((a,b) => a.html.length - b.html.length);
  if (!enclosing.length || enclosing.length > 1 && enclosing[0].html.length === enclosing[1].html.length) throw new Error("ambiguous-section");
  const section = enclosing[0];
  return { anchor, sectionId: section.id, fileSha256: hash(bytes), sectionSha256: hash(section.html),
    heading: plainText(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/i.exec(section.html)?.[1] || ""),
    sourceAuthoredText: plainText(section.html),
    samples: [...section.html.matchAll(/<(pre|code)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => ({
      label: "Illustrative source snippet; not ready-executable or wire-verified", text: plainText(m[2]) })) };
}

// Fixtures supply their own complete baseline binding; the CLI always pins the actual baseline.
export async function buildEvidence({ inventoryBytes, expectedHash, read }) {
  if (hash(inventoryBytes) !== expectedHash) throw new Error("Baseline hash drift");
  const inventory = JSON.parse(inventoryBytes);
  if (inventory.version !== "2.13.7") throw new Error("Baseline version drift");
  const label = inventory.source.label;
  if (!/^current\/[a-zA-Z0-9_.-]+\/wapidoc$/.test(label)) throw new Error("Unsafe snapshot label");
  const index = await read(`${label}/index.html`);
  if (inventory.source.index.sourcePath !== `${label}/index.html` || hash(index) !== inventory.source.index.sha256) throw new Error("Index hash drift");
  validateVersion(index.toString("utf8"));
  const entries = [], targets = {}, handled = new Set(), pages = new Set();
  for (const [gapIndex,gap] of inventory.gaps.entries()) {
    if (gap.reason !== "unrecognized-search-prose" || gap.group !== "fields" || gap.field !== "extattrs") continue;
    const object = inventory.objects.find(o => o.name === gap.object && o.sourcePath === gap.sourcePath);
    const field = object?.groups?.fields?.fields.find(f => f.name === "extattrs");
    if (field?.searchDocumentation !== prose) continue;
    handled.add(gapIndex);
    const relative = object.sourcePath.slice(label.length + 1);
    safeObjectPath(relative);
    if (object.sourcePath !== `${label}/${relative}`) throw new Error("Source binding drift");
    const bytes = await read(object.sourcePath);
    if (hash(bytes) !== object.sha256 || hash(bytes) !== gap.sha256 || hash(bytes) !== field.sourceSha256) throw new Error("Page hash drift");
    validateVersion(bytes.toString("utf8"));
    pages.add(object.sourcePath);
    const entry = { object: object.name, field: "extattrs", group: "fields", sourceAnchor: `${object.name}.extattrs`,
      sourcePath: object.sourcePath, sourceFileSha256: hash(bytes), searchBlockSha256: null,
      exactHrefs: [], resolutionStatus: "unresolved", targetKeys: [], gaps: [] };
    entries.push(entry);
    let search;
    try { search = searchBlock(bytes.toString("utf8"), object.name); }
    catch (error) { entry.gaps.push(error.message); continue; }
    if (search.text !== field.searchDocumentation) throw new Error("Search text drift");
    entry.searchBlockSha256 = hash(search.block);
    entry.exactHrefs = search.hrefs;
    if (!search.hrefs.length) entry.gaps.push("missing-search-href");
    for (const href of search.hrefs) {
      let destination;
      try { destination = targetPath(href, relative); }
      catch (error) { entry.gaps.push(`${error.message}: ${href}`); continue; }
      let targetBytes;
      try { targetBytes = await read(`${label}/${destination.relative}`); }
      catch (error) {
        if (error.code !== "ENOENT" && !/Symlink/.test(error.message)) throw error;
        entry.gaps.push(error.code === "ENOENT" ? "missing-target-file" : "blocked-symlink"); continue;
      }
      validateVersion(targetBytes.toString("utf8"));
      let definition;
      try { definition = targetSection(targetBytes, destination.anchor); }
      catch (error) { entry.gaps.push(error.message); continue; }
      const key = `${destination.relative}#${destination.anchor}@${definition.fileSha256}`;
      targets[key] = { sourcePath: `${label}/${destination.relative}`, ...definition };
      entry.targetKeys.push(key);
    }
    if (!entry.gaps.length && entry.targetKeys.length) entry.resolutionStatus = "documentation-reference-resolved";
  }
  const unresolved = entries.filter(e => e.resolutionStatus === "unresolved");
  return { formatVersion: 1, checkpoint: "CP-20-EA-01", version: "2.13.7",
    scope: "Supplemental documentation-reference resolution only; baseline gaps remain unchanged. No modifier, schema, SDK encoding, literal quote acceptance, or runtime support inference.",
    baseline: { sourcePath: inventoryPath, sha256: expectedHash, source: inventory.source },
    entries, targets, unhandledBaselineGaps: inventory.gaps.filter((_,i) => !handled.has(i)),
    stats: { totalEligible: entries.length, sourcePages: pages.size, hrefs: entries.reduce((n,e) => n+e.exactHrefs.length,0),
      targets: Object.keys(targets).length, resolved: entries.length-unresolved.length, unresolved: unresolved.length,
      missing: unresolved.filter(e => e.gaps.some(g => /missing/.test(g))).length,
      ambiguous: unresolved.filter(e => e.gaps.some(g => /ambiguous|duplicate/.test(g))).length,
      blocked: unresolved.filter(e => e.gaps.some(g => /blocked|unsupported|escaping/.test(g))).length,
      baselineGaps: inventory.gaps.length, unhandledBaselineGaps: inventory.gaps.length-handled.size } };
}

export async function writeEvidence(repository, bytes) {
  if ((await fs.lstat(repository)).isSymbolicLink()) throw new Error("Symlink repository");
  for (const relative of ["new", "new/sources", artifactPath]) {
    try { if ((await fs.lstat(path.join(repository, relative))).isSymbolicLink()) throw new Error("Symlink output"); }
    catch (error) { if (error.code !== "ENOENT" || relative !== artifactPath) throw error; }
  }
  await fs.writeFile(path.join(repository, artifactPath), bytes);
}
async function main() {
  if (process.argv.length !== 3 || !["--write", "--check"].includes(process.argv[2])) throw new Error("Use --write or --check");
  const inventoryBytes = await safeRead(root, inventoryPath);
  const result = await buildEvidence({ inventoryBytes, expectedHash: baselineSha256, read: relative => safeRead(root, relative) });
  if (result.stats.totalEligible !== 123) throw new Error("Eligible baseline population drift");
  const bytes = serialize(result);
  if (process.argv[2] === "--write") await writeEvidence(root, bytes);
  else if ((await safeRead(root, artifactPath)).toString("utf8") !== bytes) throw new Error("EA evidence drift; run --write");
  console.log(JSON.stringify({ stats: result.stats, bytes: Buffer.byteLength(bytes), sha256: hash(bytes) }, null, 2));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
