import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { discoverSource, hash } from "./inventory-active-search.mjs";
import { plainText } from "./render-appliance-field-reference.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const artifact = "new/sources/documentation-example-inventory.json";
const script = "new/scripts/inventory-documentation-examples.mjs";
export const serialize = value => {
  if (!Array.isArray(value?.records)) return JSON.stringify(value, null, 2) + "\n";
  const { records, ...header } = value;
  const prefix = JSON.stringify(header, null, 2).slice(0, -2);
  return `${prefix},\n  "records": [${records.length ? "\n" + records.map(record => "    " + JSON.stringify(record)).join(",\n") + "\n  " : ""}]\n}\n`;
};
const unique = values => [...new Set(values)].sort();
const safeHeading = value => plainText(value).replace(/[`*_]/g, "").replace(/https?:\/\/\S+/gi, "[url]").replace(/[\u0000-\u001f]/g, " ").slice(0, 240);
const lineAt = (text, offset) => text.slice(0, offset).split("\n").length;

// Offsets are UTF-8 byte offsets (end exclusive); line numbers are 1-based.
// Only <=3-space fences and ATX headings are supported. Indented code,
// blockquotes, tables, inline code and other markup syntaxes are not examples.
export function extract(text, { sourcePath, population = "markdown", metadata = [], legacyLabel = "" } = {}) {
  const blocks = [], gaps = [], occupied = [], headings = [], preScopes = [];
  const lines = [...text.matchAll(/[^\n]*(?:\n|$)/g)].filter(m => m[0]);
  let fence = null, frontmatter = population === "markdown" && /^---\r?\n/.test(text);
  for (const [i, match] of lines.entries()) {
    const line = match[0].replace(/\r?\n$/, ""), offset = match.index;
    if (population !== "markdown") break;
    if (frontmatter) {
      if (i > 0 && /^(---|\.\.\.)\s*$/.test(line)) {
        frontmatter = false; occupied.push([0, offset + match[0].length]);
      }
      continue;
    }
    if (fence) {
      const close = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(line);
      if (close && close[1][0] === fence.marker[0] && close[1].length >= fence.marker.length) {
        blocks.push({ kind: "fence", start: fence.start, end: offset, containerStart: fence.offset, containerEnd: offset + match[0].length, label: fence.label });
        occupied.push([fence.offset, offset + match[0].length]); fence = null;
      }
      continue;
    }
    const open = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (open && !(open[1][0] === "`" && open[2].includes("`"))) {
      fence = { marker: open[1], label: open[2].trim().split(/\s+/)[0] || null, start: offset + match[0].length, offset }; continue;
    }
    const heading = /^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (heading) headings.push({ offset, level: heading[1].length, text: safeHeading(heading[2]) });
  }
  if (frontmatter) { occupied.push([0, text.length]); gaps.push({ reason: "unterminated-frontmatter", offset: 0 }); }
  if (fence) { occupied.push([fence.offset, text.length]); gaps.push({ reason: "unterminated-fence", offset: fence.offset }); }
  const excluded = offset => occupied.some(([a,b]) => offset >= a && offset < b);
  let pre = null;
  for (const tag of text.matchAll(/<\/?pre\b[^>]*>/gi)) {
    if (excluded(tag.index)) continue;
    if (!/^<\//.test(tag[0])) {
      if (pre) { pre.nested = true; gaps.push({ reason: "nested-pre", offset: tag.index }); }
      else pre = { start: tag.index + tag[0].length, offset: tag.index, nested: false };
    } else if (pre) {
      preScopes.push([pre.offset, tag.index + tag[0].length]);
      if (!pre.nested) {
        const prefix = text.slice(0, pre.offset);
        const div = /<div\b[^>]*class=["']([^"']*)["'][^>]*>\s*$/.exec(prefix);
        const own = /class=["']([^"']*)["']/.exec(text.slice(pre.offset, pre.start));
        const classes = [div?.[1], own?.[1]].filter(Boolean).join(" ");
        const label = /(?:highlight|language)-([\w+-]+)/.exec(classes)?.[1] || null;
        blocks.push({ kind: "pre", start: pre.start, end: tag.index, containerStart: pre.offset, containerEnd: tag.index + tag[0].length, label, classes: classes || null });
      }
      pre = null;
    } else gaps.push({ reason: "unmatched-pre-close", offset: tag.index });
  }
  if (pre) { preScopes.push([pre.offset, text.length]); gaps.push({ reason: "unterminated-pre", offset: pre.offset }); }
  // ATX-looking lines inside HTML pre are body data, not heading identity.
  for (let i = headings.length - 1; i >= 0; i--)
    if (preScopes.some(([start, end]) => headings[i].offset >= start && headings[i].offset < end)) headings.splice(i, 1);
  if (population === "legacy-html") for (const h of text.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    if (!blocks.some(b => h.index >= b.containerStart && h.index < b.containerEnd))
      headings.push({ offset: h.index, level: Number(h[1]), text: safeHeading(h[2]) });
  }
  headings.sort((a,b) => a.offset - b.offset);
  const banners = unique([...text.matchAll(/Infoblox WAPI ([0-9.]+) documentation/g)].map(m => m[1]));
  const sourceVersion = population === "legacy-html"
    ? { value: banners.length === 1 ? banners[0] : null, status: banners.length === 1 && banners[0] === "2.13.7" ? "verified-banner" : "error", evidence: "literal-documentation-banner" }
    : { value: null, status: "unknown", evidence: "mixed-manual-markdown-not-version-bound" };
  if (sourceVersion.status === "error") gaps.push({ reason: "legacy-version-banner-mismatch-or-missing" });
  const object = metadata.find(o => population === "legacy-html"
    ? sourcePath === `${legacyLabel}/${o.sourcePath}`
    : sourcePath === `new/src/content/reference/objects/${o.slug}.md`);
  const occurrences = new Map();
  const records = blocks.sort((a,b) => a.containerStart - b.containerStart).map(block => {
    const raw = text.slice(block.start, block.end);
    // Preserve authored start lines while removing syntax-highlighting markup.
    const body = block.kind === "pre" ? raw.replace(/<br\s*\/?>/gi, "\n").split("\n").map(line => plainText(line)).join("\n") : raw;
    const headingPath = [];
    for (const h of headings.filter(h => h.offset < block.containerStart)) { headingPath.length = h.level - 1; headingPath[h.level - 1] = h.text; }
    const context = headingPath.filter(Boolean), bodySha256 = hash(raw);
    const identity = serialize([sourcePath, context, block.kind, bodySha256]);
    const occurrence = (occurrences.get(identity) || 0) + 1; occurrences.set(identity, occurrence);
    const requests = [...body.matchAll(/^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+\S+(?:\s+HTTP\/[\d.]+)?\s*$/gm)].map(m => m[1]);
    const curl = /\bcurl\b/.test(body) ? [...body.matchAll(/(?:--request|-X)\s+['"]?(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\b/g)].map(m => m[1]) : [];
    const methods = unique([...requests, ...curl]);
    const explicitRequestVersions = unique([...body.matchAll(/\/wapi\/v(\d+\.\d+(?:\.\d+)?)/g)].map(m => m[1]));
    const cue = context.at(-1) || "";
    const response = /^HTTP\/[\d.]+\s+\d{3}\b/m.test(body);
    const role = requests.length && !response ? { value: "request", basis: "explicit-http-start-line" }
      : response && !requests.length ? { value: "response", basis: "explicit-http-status-line" }
      : /^(request|response)( example)?$/i.test(cue) ? { value: cue.toLowerCase().split(" ")[0], basis: "exact-heading" } : { value: "unknown", basis: "unreviewed" };
    const label = block.label;
    return { id: hash(identity + occurrence), sourcePopulation: population, sourcePath, fileSha256: hash(text),
      kind: block.kind, locators: { bodyStartByte: Buffer.byteLength(text.slice(0, block.start)), bodyEndByte: Buffer.byteLength(text.slice(0, block.end)), bodyStartLine: lineAt(text, block.start), bodyEndLine: lineAt(text, block.end), containerStartLine: lineAt(text, block.containerStart), containerEndLine: lineAt(text, block.containerEnd) },
      bodySha256, headingPath: context, occurrence,
      language: { status: label ? "authored" : "unknown", authoredLabel: label, containerClasses: block.classes || null },
      sourceVersion, explicitRequestVersions,
      versionFlags: { mixedExplicitVersions: explicitRequestVersions.length > 1, sourceMismatch: sourceVersion.value === null ? null : explicitRequestVersions.some(v => v !== sourceVersion.value), endpointCompatibility: "not-assessed" },
      objectContext: object ? { objectName: object.objectName, modernReferenceSlug: object.slug, legacyObjectPath: object.sourcePath, basis: "exact-source-path", operationTarget: "not-established" } : { status: "unknown", operationTarget: "not-established" },
      method: { value: methods.length === 1 ? methods[0] : null, status: methods.length === 1 ? "explicit" : "unknown" }, role,
      classification: { form: "partial/source-snippet", runnable: "not-established", invalid: /^(?:intentionally invalid|invalid (?:request|example)|negative (?:request|example))(?: example)?$/i.test(cue) ? "intentionally-invalid" : "unknown", review: "unreviewed", sdk: "not-assessed", endpoint: "not-assessed", body: "not-assessed", schema: "not-assessed", error: "not-assessed", parity: "not-assessed" } };
  });
  return { records, gaps, sourceVersion };
}

export async function safePath(repository, relative, allowMissing = false) {
  if (path.isAbsolute(relative) || relative.split(/[\\/]/).some(p => p === "..") || relative.includes("\\")) throw new Error("Unsafe path");
  let cursor = path.resolve(repository);
  for (const part of [null, ...relative.split("/")]) {
    if (part !== null) cursor = path.join(cursor, part);
    try { if ((await fs.lstat(cursor)).isSymbolicLink()) throw new Error("Symlink redirect refused"); }
    catch (e) { if (!(allowMissing && e.code === "ENOENT")) throw e; }
  }
  return cursor;
}
async function walk(repository, relative, extension) {
  const directory = await safePath(repository, relative), result = [];
  for (const entry of (await fs.readdir(directory, { withFileTypes: true })).sort((a,b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)) {
    const child = `${relative}/${entry.name}`;
    if (entry.isSymbolicLink()) throw new Error("Symlink input refused");
    if (entry.isDirectory()) result.push(...await walk(repository, child, extension));
    else if (entry.isFile() && entry.name.endsWith(extension)) result.push(child);
  }
  return result;
}
export async function generate(repository = root) {
  await safePath(repository, "current");
  const source = await discoverSource(repository);
  await safePath(repository, source.label);
  const metadataPath = "new/src/data/objects.json";
  const metadataBytes = await fs.readFile(await safePath(repository, metadataPath));
  const metadata = JSON.parse(metadataBytes);
  const files = [], records = [], gaps = [];
  for (const [population, directory, extension] of [["markdown", "new/src/content", ".md"], ["legacy-html", source.label, ".html"]]) {
    for (const sourcePath of await walk(repository, directory, extension)) {
      const bytes = await fs.readFile(await safePath(repository, sourcePath));
      const parsed = extract(bytes.toString("utf8"), { sourcePath, population, metadata, legacyLabel: source.label });
      files.push({ sourcePopulation: population, sourcePath, sha256: hash(bytes), blocks: parsed.records.length, sourceVersion: parsed.sourceVersion });
      records.push(...parsed.records); gaps.push(...parsed.gaps.map(g => ({ sourcePath, ...g })));
    }
  }
  const tally = values => Object.fromEntries(unique(values).map(v => [v, values.filter(x => x === v).length]));
  return { schemaVersion: 1, purpose: "Bounded locatable example index; not validation, deduplication, or executable coverage.",
    scope: { captured: ["content .md fences", "content .md embedded pre", "one preserved 2.13.7 snapshot .html pre"], excluded: ["2.14 snapshot", "inline code", "indented code", "blockquote/table fences", "non-ATX Markdown headings", "other formats", "outside populations"], bodyStorage: "raw UTF-8 hashes and locators only; no code bodies" },
    inputs: { scanner: { sourcePath: script, sha256: hash(await fs.readFile(await safePath(repository, script))) }, metadata: { sourcePath: metadataPath, sha256: hash(metadataBytes) }, snapshot: source.label },
    stats: { files: files.length, filePopulations: tally(files.map(f => f.sourcePopulation)), extractedBlocks: records.length, blockPopulations: tally(records.map(r => r.sourcePopulation)), kinds: tally(records.map(r => r.kind)), languages: tally(records.map(r => r.language.authoredLabel || "unknown")), sourceVersions: tally(files.map(f => f.sourceVersion.value || "unknown")), explicitRequestVersions: tally(records.flatMap(r => r.explicitRequestVersions)), extractionGaps: gaps.length, classificationGaps: { unreviewed: records.length, runnableNotEstablished: records.length, unknownLanguage: records.filter(r => r.language.status === "unknown").length }, filesWithoutBlocks: files.filter(f => !f.blocks).map(f => f.sourcePath) },
    files, gaps, records };
}
async function main() {
  if (process.argv.length !== 3 || !["--write", "--check"].includes(process.argv[2])) throw new Error("Use --write or --check");
  const target = await safePath(root, artifact, true);
  const bytes = serialize(await generate());
  if (process.argv[2] === "--write") await fs.writeFile(target, bytes, { flag: "w" });
  else if (await fs.readFile(target, "utf8") !== bytes) throw new Error("Inventory differs; run --write");
  console.log(`${process.argv[2]} ${artifact}`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(e => { console.error(e.message); process.exitCode = 1; });
