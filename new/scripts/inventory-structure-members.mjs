import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";
import { plainText } from "./render-appliance-field-reference.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const scriptPath = "new/scripts/inventory-structure-members.mjs";
export const artifactPath = "new/sources/wapi-2.13.7.structure-members.json";
export const sourcePath = "current/10.113.21.71/wapidoc/additional/structs.html";
export const sourceSha256 = "e782c87f5043159c5c9f118a3c599c24d94258af936859d9a887642537f5d04d";
export const metadataPath = "new/src/data/structures.json";
const insist = (ok, message) => { if (!ok) throw new Error(message); };
const identity = (...parts) => parts.map(p => encodeURIComponent(String(p))).join("|");
export const memberIdentity = (version, structure, anchor) => identity(version, "structure-member", structure, anchor);
const tracked = new Set(["section", "dl", "dt", "dd", "span", "h1", "h2", "h3", "h4", "h5", "h6"]);
const classes = node => (node.attrs.class ?? "").split(/\s+/);
const textOf = node => node.content.map(p => typeof p === "string" ? p : textOf(p)).join("");
const nearest = (node, tag) => { for (let p = node.parent; p; p = p.parent) if (p.tag === tag) return p; return null; };
const within = (node, ancestor) => { for (let p = node.parent; p; p = p.parent) if (p === ancestor) return true; return false; };

function attributes(rest) {
  const attrs = {};
  let i = 0;
  while (i < rest.length) {
    while (/\s/.test(rest[i] ?? "") && i < rest.length) i++;
    if (i === rest.length) break;
    const match = rest.slice(i).match(/^([A-Za-z_:][A-Za-z0-9:_.-]*)/);
    insist(match, "Malformed HTML attribute");
    const name = match[1].toLowerCase(); i += match[0].length;
    insist(!Object.hasOwn(attrs, name), "Duplicate HTML attribute");
    while (i < rest.length && /\s/.test(rest[i])) i++;
    let value = "";
    if (rest[i] === "=") {
      i++; while (i < rest.length && /\s/.test(rest[i])) i++;
      if (rest[i] === '"' || rest[i] === "'") {
        const quote = rest[i++], start = i;
        while (i < rest.length && rest[i] !== quote) i++;
        insist(i < rest.length, "Unclosed HTML attribute quote");
        value = rest.slice(start, i++);
      } else {
        const start = i;
        while (i < rest.length && !/\s/.test(rest[i])) i++;
        value = rest.slice(start, i);
        insist(value && !/[<>"'=]/.test(value), "Malformed unquoted HTML attribute");
      }
    }
    attrs[name] = plainText(value); // Decode text/entities only; structural parsing is the scanner below.
  }
  return attrs;
}
// Bounded structural grammar, not a general browser HTML parser. Section/DL/DT/DD,
// headings and spans are balanced explicitly; comments/quoted tags/raw-text blocks
// cannot manufacture structural nodes. Other presentation tags carry no identity.
export function scanStructureHtml(text) {
  insist(typeof text === "string" && Buffer.byteLength(text) <= 4 * 1024 * 1024, "HTML input bounds");
  const nodes = [], stack = [];
  let i = 0, tokens = 0;
  while (i < text.length) {
    if (text.startsWith("<!--", i)) {
      const end = text.indexOf("-->", i + 4);
      insist(end >= 0, "Unclosed HTML comment"); i = end + 3; continue;
    }
    if (text[i] !== "<") {
      const end = text.indexOf("<", i);
      const to = end < 0 ? text.length : end;
      if (stack.length) stack.at(-1).content.push(text.slice(i, to));
      i = to; continue;
    }
    insist(++tokens <= 250000, "HTML token bounds");
    let end = i + 1, quote = null;
    for (; end < text.length; end++) {
      const char = text[end];
      if (quote) { if (char === quote) quote = null; }
      else if (char === "'" || char === '"') quote = char;
      else if (char === ">") break;
    }
    insist(end < text.length && !quote, "Unclosed HTML tag");
    const raw = text.slice(i + 1, end);
    if (/^!doctype\b/i.test(raw)) { i = end + 1; continue; }
    const closing = raw.startsWith("/");
    const match = raw.match(closing ? /^\/([A-Za-z][A-Za-z0-9:-]*)\s*$/ : /^([A-Za-z][A-Za-z0-9:-]*)([\s\S]*)$/);
    insist(match, "Unsupported HTML tag grammar");
    const tag = match[1].toLowerCase();
    if (!closing && ["script", "style"].includes(tag)) {
      const tail = text.slice(end + 1);
      const close = new RegExp(`</${tag}\\s*>`, "i").exec(tail);
      insist(close, "Unclosed raw-text element"); i = end + 1 + close.index + close[0].length; continue;
    }
    if (tracked.has(tag)) {
      if (closing) {
        insist(stack.length && stack.at(-1).tag === tag, "Malformed structural tag nesting");
        stack.pop().end = end + 1;
      } else {
        const selfClosing = /\/\s*$/.test(match[2]);
        const attrs = attributes(selfClosing ? match[2].replace(/\/\s*$/, "") : match[2]);
        const node = { tag, attrs, start: i, openEnd: end + 1, end: selfClosing ? end + 1 : null,
          parent: stack.at(-1) ?? null, content: [] };
        if (node.parent) node.parent.content.push(node);
        nodes.push(node);
        if (!selfClosing) { stack.push(node); insist(stack.length <= 256, "Structural nesting bounds"); }
      }
    }
    i = end + 1;
  }
  insist(stack.length === 0, "Unclosed structural tags");
  return nodes;
}
function positions(text) {
  const bytes = new Uint32Array(text.length + 1), lines = new Uint32Array(text.length + 1);
  let byte = 0, line = 1;
  for (let i = 0; i < text.length;) {
    const cp = text.codePointAt(i), width = cp > 0xffff ? 2 : 1;
    bytes[i] = byte; lines[i] = line;
    if (width === 2) { bytes[i + 1] = byte; lines[i + 1] = line; }
    byte += cp <= 0x7f ? 1 : cp <= 0x7ff ? 2 : cp <= 0xffff ? 3 : 4;
    if (cp === 10) line++;
    i += width;
  }
  bytes[text.length] = byte; lines[text.length] = line;
  return { bytes, lines };
}
export function inventory(page, metadata, { expectedSha256 = sourceSha256, version = "2.13.7",
  metadataSha256 = hash(serialize(metadata)) } = {}) {
  insist(Buffer.isBuffer(page) && hash(page) === expectedSha256, "Structure source hash drift; renewed review required");
  const text = new TextDecoder("utf-8", { fatal: true }).decode(page);
  const banners = [...new Set([...text.matchAll(/Infoblox WAPI ([0-9.]+) documentation/g)].map(m => m[1]))];
  insist(banners.length === 1 && banners[0] === version && version === "2.13.7", "Structure source documentation version drift");
  insist(Array.isArray(metadata.structures) && metadata.total === metadata.structures.length &&
    new Set(metadata.structures.map(s => s.name)).size === metadata.total &&
    new Set(metadata.structures.map(s => s.anchor)).size === metadata.total &&
    metadata.structures.every(s => s.name && s.anchor && Number.isInteger(s.fieldCount) && s.fieldCount > 0),
  "Invalid declared structure identities/counts");
  const nodes = scanStructureHtml(text), pos = positions(text);
  const sections = nodes.filter(n => n.tag === "section");
  const roots = sections.filter(n => nearest(n, "section") === null);
  insist(roots.length === metadata.total && roots.every(n => n.attrs.id), "Top-level structure section count/anchor drift");
  const allDT = nodes.filter(n => n.tag === "dt" && n.attrs.id);
  insist(new Set(allDT.map(n => n.attrs.id)).size === allDT.length, "Duplicate definition DT IDs");
  const definitions = nodes.filter(n => n.tag === "dl" && classes(n).includes("wapi") && classes(n).includes("strattribute"));
  const rootMap = new Map();
  for (const node of roots) {
    const anchors = nodes.filter(n => n.tag === "span" && n.attrs.id?.startsWith("struct-") && nearest(n, "section") === node);
    const headings = nodes.filter(n => n.tag === "h1" && nearest(n, "section") === node);
    insist(anchors.length === 1 && headings.length === 1, "Ambiguous structure anchor/heading");
    const name = plainText(textOf(headings[0])).match(/^(.+?)\s+:\s/)?.[1];
    insist(name && !rootMap.has(name), "Missing or duplicate authored structure name");
    rootMap.set(name, { node, anchor: anchors[0].attrs.id });
  }
  insist(metadata.structures.every(s => rootMap.get(s.name)?.anchor === s.anchor), "Declared structure name/anchor set mismatch");
  const definitionOwners = new Map();
  for (const dl of definitions) {
    let parentRoot = nearest(dl, "section");
    while (parentRoot && nearest(parentRoot, "section")) parentRoot = nearest(parentRoot, "section");
    insist(parentRoot && roots.includes(parentRoot), "Ambiguous/orphan member parent");
    const parentDL = nearest(dl, "dl");
    insist(!parentDL || !definitions.includes(parentDL), "Nested member definitions are ambiguous");
    definitionOwners.set(dl, parentRoot);
  }
  for (const section of sections.filter(n => !roots.includes(n))) {
    insist(section.attrs.id && definitions.filter(dl => nearest(dl, "section") === section).length === 1,
      "Undeclared/empty/ambiguous nested member section");
  }
  const sourceVersion = { value: version, status: "verified-banner", evidence: "literal-documentation-banner" };
  const structures = metadata.structures.map(declared => {
    const { node, anchor } = rootMap.get(declared.name);
    const own = definitions.filter(dl => definitionOwners.get(dl) === node);
    insist(own.length === declared.fieldCount, "Per-structure declared member occurrence count drift");
    const names = new Map(), gaps = [];
    const members = own.map(dl => {
      const dt = nodes.filter(n => n.tag === "dt" && n.parent === dl);
      insist(dt.length === 1 && dt[0].attrs.id, "Missing/ambiguous anchored member DT");
      const definition = dt[0], definitionAnchor = definition.attrs.id, fieldSection = nearest(dl, "section");
      insist(fieldSection && fieldSection !== node && within(definition, node), "Member field/structure parent ambiguity");
      const labels = nodes.filter(n => n.tag === "span" && classes(n).includes("sig-name") &&
        classes(n).includes("descname") && within(n, definition));
      const label = labels.length === 1 ? plainText(textOf(labels[0])) : "";
      const memberSourceName = label && !/\s/.test(label) ? label : null;
      const memberGaps = [];
      if (!memberSourceName) memberGaps.push("ambiguous-or-missing-authored-descname");
      if (!definitionAnchor.startsWith(declared.name + ".")) memberGaps.push("DT-prefix-differs-from-structure-name");
      else if (memberSourceName && definitionAnchor.slice(declared.name.length + 1) !== memberSourceName)
        memberGaps.push("authored-descname-differs-from-DT-suffix");
      const id = memberIdentity(version, declared.name, definitionAnchor);
      const occurrence = memberSourceName ? (names.get(memberSourceName)?.length ?? 0) + 1 : null;
      if (memberSourceName) { if (!names.has(memberSourceName)) names.set(memberSourceName, []); names.get(memberSourceName).push(id); }
      gaps.push(...memberGaps.map(kind => ({ memberId: id, kind })));
      return {
        id, version, structureName: declared.name, structuralParentAnchor: anchor, fieldSectionAnchor: fieldSection.attrs.id,
        definitionAnchor, memberSourceName, sourceNameOccurrence: occurrence,
        sourceQualifiedName: memberSourceName ? identity(version, declared.name, memberSourceName) : null,
        sourcePath, fileSha256: expectedSha256, sourceVersion,
        definitionSha256: hash(page.subarray(pos.bytes[dl.start], pos.bytes[dl.end])),
        locators: { definitionStartByte: pos.bytes[dl.start], definitionEndByte: pos.bytes[dl.end],
          definitionStartLine: pos.lines[dl.start], definitionEndLine: pos.lines[dl.end],
          dtStartByte: pos.bytes[definition.start], dtEndByte: pos.bytes[definition.end],
          dtStartLine: pos.lines[definition.start], dtEndLine: pos.lines[definition.end],
          fieldSectionStartByte: pos.bytes[fieldSection.start], fieldSectionEndByte: pos.bytes[fieldSection.end] },
        gaps: memberGaps,
        correspondence: { api: "unknown", schema: "unknown", live: "unknown", runnable: "not-established" },
      };
    });
    return { id: identity(version, "structure", declared.name), structureName: declared.name, structureAnchor: anchor,
      sourceSectionAnchor: node.attrs.id, declaredFieldCount: declared.fieldCount, declaredOccurrenceCount: members.length,
      uniqueSourceMemberCount: members.length, uniqueQualifiedNameCount: names.size,
      duplicateSourceNames: [...names].filter(([, ids]) => ids.length > 1)
        .map(([name, memberIds]) => ({ name, declaredOccurrenceCount: memberIds.length, memberIds })),
      gaps, members };
  });
  const members = structures.flatMap(s => s.members);
  insist(members.length === definitions.length && members.length === metadata.structures.reduce((n, s) => n + s.fieldCount, 0) &&
    new Set(members.map(m => m.id)).size === members.length, "Structure/member identity reconciliation drift");
  return {
    schemaVersion: 1, version, checkpoint: "CP-03-STRUCT-MEMBERS-01",
    scope: "Exact anchored source-member definitions only; not API support, OpenAPI correspondence or a runtime denominator",
    completeSourceEnumeration: true,
    inputs: { source: { sourcePath, sha256: expectedSha256, byteLength: page.length, sourceVersion },
      metadata: { sourcePath: metadataPath, sha256: metadataSha256 } },
    stats: { structures: structures.length, nestedMemberSections: sections.length - roots.length,
      declaredOccurrenceCount: members.length, uniqueSourceMemberCount: new Set(members.map(m => m.id)).size,
      uniqueQualifiedNameCount: new Set(members.map(m => m.sourceQualifiedName).filter(Boolean)).size,
      duplicateSourceNameGroups: structures.reduce((n, s) => n + s.duplicateSourceNames.length, 0),
      sourceNameGapCount: structures.reduce((n, s) => n + s.gaps.length, 0) },
    limitations: ["Names, anchors and occurrences are source identities, not schema/property/type or API validity claims.",
      "Nested structure links and usedBy metadata are not flattened into members; existing relationships are unchanged.",
      "Hashes and byte/line references only; no raw HTML, descriptions or example bodies persisted.",
      "Mock/live/runnable eligibility and OpenAPI correspondence remain unestablished."],
    structures,
  };
}
export async function generate(repository = root) {
  const read = async relative => fs.readFile(await safePath(repository, relative));
  const [page, metadata, script] = await Promise.all([sourcePath, metadataPath, scriptPath].map(read));
  const result = inventory(page, JSON.parse(metadata), { metadataSha256: hash(metadata) });
  insist(page.length === 1645585 && result.stats.structures === 254 && result.stats.declaredOccurrenceCount === 1649,
    "Reviewed canonical structure population drift");
  return { ...result, inputs: { ...result.inputs, script: { sourcePath: scriptPath, sha256: hash(script) } } };
}
async function main() {
  const mode = process.argv[2] ?? "--check";
  insist(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check");
  const output = serialize(await generate());
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, output, { mode: 0o600 });
  else insist(await fs.readFile(target, "utf8") === output, "Structure-member inventory drift; inspect before --write");
  console.log(`${mode} ${artifactPath}: 254 structures, 1649 source-member occurrences; no API/schema/runtime correspondence inferred`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
