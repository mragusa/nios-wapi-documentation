import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { sections, readSnapshot, serialize } from "./compare-appliance-snapshot.mjs";
import { loadSources } from "./official-wapi-source.mjs";
import { escapeText, validateClaimLedger, slug } from "./render-official-reference.mjs";

const root = path.resolve(fileURLToPath(new URL("../../", import.meta.url)));
export const groups = ["fields", "search-only-fields", "delete-arguments"];
const metadataKeys = ["type", "create", "search", "notes"];
const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const decode = value => value.replace(/&#(x[0-9a-f]+|\d+);/gi, (_, n) => {
  const code = n[0].toLowerCase() === "x" ? parseInt(n.slice(1), 16) : Number(n);
  return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "\ufffd";
}).replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&amp;/g, "&");
export const plainText = html => decode(html.replace(/<a\b[^>]*class="headerlink"[^>]*>[\s\S]*?<\/a>/gi, "")
  .replace(/<\/(?:p|li|tr|div|blockquote)>|<br\s*\/?>/gi, "\n\n").replace(/<[^>]*>/g, ""))
  .split(/\n\s*\n/).map(p => p.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n\n");

export function validateVersion(html) {
  const versions = [...new Set([...html.matchAll(/Infoblox WAPI ([0-9.]+) documentation/g)].map(m => m[1]))];
  if (versions.length !== 1 || versions[0] !== "2.14") throw new Error("Appliance index version mismatch; require WAPI 2.14");
  return versions[0];
}

// Bounded Sphinx extraction, not a general HTML parser or schema join.
export function parseObject(html, expectedName, sourcePath = "", sha256 = hash(html)) {
  const name = /^([a-z0-9_:]+)\s*:/.exec(plainText(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i.exec(html)?.[1] || ""))?.[1];
  if (name !== expectedName) throw new Error(`Object h1 mismatch: ${expectedName}`);
  const headingEnd = /<\/h1>/i.exec(html);
  const introHtml = headingEnd ? html.slice(headingEnd.index + headingEnd[0].length).split(/<section\b|<h2\b/i)[0] : "";
  const all = sections(html), gaps = [], result = { name, sourcePath, sha256, description: plainText(introHtml), groups: {}, gaps };
  if ([...html.matchAll(/<section\b/gi)].length !== [...html.matchAll(/<\/section>/gi)].length)
    gaps.push({ reason: "unbalanced-sections" });
  for (const group of groups) {
    const containers = all.filter(s => s.id === group);
    const fields = [];
    result.groups[group] = { status: containers.length ? "parsed" : "not-documented", fields };
    if (containers.length !== 1) {
      gaps.push({ group, reason: containers.length ? "duplicate-group" : "group-not-documented" });
      continue;
    }
    const container = containers[0];
    const children = sections(container.html).filter(s => s.start > 0);
    const direct = children.filter(s => !children.some(parent => parent !== s && parent.start < s.start && parent.start + parent.html.length > s.start));
    const seen = new Set();
    for (const child of direct) {
      const heading = /<h3\b[^>]*>([\s\S]*?)<\/h3>/i.exec(child.html);
      const field = plainText(heading?.[1] || "");
      const signatures = [...child.html.matchAll(/<dt\b[^>]*class="[^"]*\bsig-object\b[^"]*"[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/dt>/gi)];
      if (!field || signatures.length !== 1 || signatures[0][1] !== `${name}.${field}` ||
          plainText(signatures[0][2]) !== field || sections(child.html).length !== 1) {
        gaps.push({ group, anchor: child.id, reason: "unrecognized-or-nested-field-section" }); continue;
      }
      if (seen.has(field)) { gaps.push({ group, field, reason: "duplicate-field" }); continue; }
      seen.add(field);
      const signatureEnd = signatures[0].index + signatures[0][0].length;
      const dlEnd = child.html.indexOf("</dl>", signatureEnd);
      if (dlEnd < 0) { gaps.push({ group, field, reason: "missing-signature-end" }); continue; }
      const body = child.html.slice(dlEnd + 5).replace(/<\/section>\s*$/, "");
      const markers = [...body.matchAll(/<p>\s*<strong>(Type|Create|Search|Notes)<\/strong>\s*<\/p>/gi)];
      const metadata = {};
      for (let i = 0; i < markers.length; i++) {
        const key = markers[i][1].toLowerCase();
        if (Object.hasOwn(metadata, key)) gaps.push({ group, field, reason: `duplicate-metadata-${key}` });
        else metadata[key] = plainText(body.slice(markers[i].index + markers[i][0].length, markers[i + 1]?.index ?? body.length));
      }
      const links = [...body.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)]
        .map(m => ({ href: decode(m[1]), text: plainText(m[2]) }));
      fields.push({ name: field, anchor: signatures[0][1], description: plainText(body.slice(0, markers[0]?.index ?? body.length)),
        metadata, defaultDocumentation: metadata.create ? { status: "unparsed-create-documentation-text", text: metadata.create } : null, links });
    }
    if (!fields.length) { result.groups[group].status = "unparsed-or-empty"; gaps.push({ group, reason: "unparsed-or-empty" }); }
  }
  return result;
}

export function exactClaims(object, field, ledger) {
  validateClaimLedger(ledger);
  return ledger?.claims.filter(c => c.targets.some(t => t.object === object && t.field === field)) || [];
}

export function renderObject(object, ledger = null) {
  const out = [`# ${escapeText(object.name)} — appliance field notes`, "",
    "Source: appliance documentation, WAPI 2.14 (source version, not appliance build). Offline prose only; no live behavior, inferred constraints, inheritance, or schema-context review.", "",
    `File: ${escapeText(object.sourcePath)}; SHA-256: ${object.sha256}`, "",
    "## Source-authored object introduction", "", object.description ? escapeText(object.description) : "Not documented.", ""];
  for (const group of groups) {
    out.push(`## ${group}`, "");
    if (!object.groups[group].fields.length) out.push(`Not documented or unparsed: ${object.groups[group].status}.`, "");
    for (const field of object.groups[group].fields) {
      out.push(`### ${escapeText(field.name)}`, "", `Source: ${escapeText(`${object.sourcePath}#${field.anchor}`)}; SHA-256: ${object.sha256}`, "",
        field.description ? escapeText(field.description) : "Description: Not documented.", "");
      for (const key of metadataKeys.filter(key => key !== "create")) out.push(`- ${key}: ${field.metadata[key] ? escapeText(field.metadata[key]) : "Not documented."}`, "");
      out.push(`- Create/default documentation (unparsed text, not a typed default): ${field.defaultDocumentation ? escapeText(field.defaultDocumentation.text) : "Not documented."}`, "");
      for (const link of field.links) out.push(`- Explicit source link: ${escapeText(link.text)} — ${escapeText(link.href)}`, "");
      for (const claim of group === "fields" ? exactClaims(object.name, field.name, ledger) : []) {
        out.push("#### Separately source-reviewed operational claim", "", `${escapeText(claim.id)}: ${escapeText(claim.description)}`, "",
          `Context: ${escapeText(claim.context)}`, "", `Limits: ${escapeText(claim.limits)}`, "");
        for (const id of claim.sourceIds) {
          const source = ledger.sources.find(s => s.id === id);
          out.push(`Source: ${escapeText(source.title)} — ${escapeText(source.url)}; ${escapeText(source.retrievedDate)}; ${escapeText(source.retrievedThrough)}.`, "");
        }
      }
    }
  }
  if (object.gaps.length) out.push("## Extraction gaps", "", escapeText(JSON.stringify(object.gaps, null, 2)), "");
  return out.join("\n");
}

export async function generate() {
  const directory = path.join(root, "current/10.113.21.86/wapidoc");
  validateVersion(await fs.readFile(path.join(directory, "index.html"), "utf8"));
  const snapshot = await readSnapshot(directory);
  const official = await loadSources();
  const ledger = validateClaimLedger(JSON.parse(await fs.readFile(path.join(root, "new/sources/nios-9.1-operational-claims.json"), "utf8")));
  const objects = [];
  for (const name of Object.keys(snapshot.objects).sort()) {
    const source = snapshot.objects[name], bytes = await fs.readFile(path.join(directory, source.path));
    if (hash(bytes) !== source.sha256) throw new Error(`Source changed during extraction: ${source.path}`);
    validateVersion(bytes.toString("utf8"));
    objects.push(parseObject(bytes.toString("utf8"), name, `current/10.113.21.86/wapidoc/${source.path}`, source.sha256));
  }
  if (objects.length !== 282 || snapshot.gaps.length) throw new Error("Expected complete 282-object appliance heading inventory");
  const officialNames = [...new Set(official.sources.flatMap(s => s.index.objects))].sort();
  const coverage = { version: "2.14", scope: "Source documentation only; missing groups and parse gaps are not assurance of completeness. No runtime validation.",
    htmlObjects: objects.length, selectedSwaggerObjects: officialNames.length,
    sourceOnlyObjects: objects.map(o => o.name).filter(n => !officialNames.includes(n)),
    objectsByGroup: {}, fieldsByGroup: {}, descriptionsPresent: 0, descriptionsMissing: 0, metadataPresent: Object.fromEntries(metadataKeys.map(k => [k, 0])),
    parseGaps: objects.flatMap(o => o.gaps.map(g => ({ object: o.name, ...g }))), snapshotGaps: snapshot.gaps,
    uniqueExactGleanClaimTargets: new Set(ledger.claims.flatMap(c => c.targets.map(t => `${t.object}\0${t.field}`))).size,
    sourceFieldTargetMatches: [], operationSchemaReviewed: 0, sourceHashes: snapshot.files,
    pinnedOfficialSources: official.sources.map(s => s.lock) };
  for (const group of groups) {
    coverage.objectsByGroup[group] = objects.filter(o => o.groups[group].fields.length).length;
    coverage.fieldsByGroup[group] = objects.reduce((n, o) => n + o.groups[group].fields.length, 0);
    for (const object of objects) for (const field of object.groups[group].fields) {
      coverage[field.description ? "descriptionsPresent" : "descriptionsMissing"]++;
      for (const key of metadataKeys) if (field.metadata[key]) coverage.metadataPresent[key]++;
      if (group === "fields" && exactClaims(object.name, field.name, ledger).length) coverage.sourceFieldTargetMatches.push({ object: object.name, group, field: field.name });
    }
  }
  coverage.gapSummary = {
    undocumentedGroups: coverage.parseGaps.filter(g => g.reason === "group-not-documented").length,
    unparsedOrEmptyGroups: coverage.parseGaps.filter(g => g.reason === "unparsed-or-empty").length,
    otherExtractionGaps: coverage.parseGaps.filter(g => !["group-not-documented", "unparsed-or-empty"].includes(g.reason)).length,
    descriptionCountScope: "Present/missing counts cover parsed fields only; unknown fields in absent or unparsed groups are not counted."
  };
  const output = path.join(root, "new/test-results/wapi214-preview/appliance-fields");
  // Refuse symlink redirection of the fixed ignored output or its parents.
  for (let current = output; current !== root; current = path.dirname(current)) {
    try { if ((await fs.lstat(current)).isSymbolicLink()) throw new Error("Output symlink refused"); }
    catch (error) { if (error.code !== "ENOENT") throw error; }
  }
  await fs.mkdir(output, { recursive: true });
  const pages = new Set();
  async function write(filename, text) {
    const target = path.join(output, filename);
    try { if (!(await fs.lstat(target)).isFile()) throw new Error("Nonregular output refused"); }
    catch (error) { if (error.code !== "ENOENT") throw error; }
    await fs.writeFile(target, text);
  }
  for (const object of objects) {
    const filename = `${slug(object.name)}.md`;
    if (pages.has(filename)) throw new Error("Object filename collision");
    pages.add(filename);
    await write(filename, renderObject(object, ledger));
  }
  await write("coverage.json", serialize(coverage));
  await write("index.md", ["# Appliance field documentation preview", "",
    "WAPI 2.14 appliance documentation only. HTML objects: 282; selected Swagger inventory is separate, not a field/schema join. No blanket Glean validation or live-behavior claims.",
    "", `HTML-only appliance-documented objects (not globally removed): ${coverage.sourceOnlyObjects.map(escapeText).join(", ")}`, "",
    ...objects.map(o => `- [${escapeText(o.name)}](${slug(o.name)}.md)`), ""].join("\n"));
  console.log(serialize({ objects: objects.length, fieldsByGroup: coverage.fieldsByGroup, descriptionsPresent: coverage.descriptionsPresent,
    descriptionsMissing: coverage.descriptionsMissing, metadataPresent: coverage.metadataPresent, parseGaps: coverage.parseGaps.length,
    uniqueExactGleanClaimTargets: coverage.uniqueExactGleanClaimTargets, sourceFieldTargetMatches: coverage.sourceFieldTargetMatches.length,
    sourceOnlyObjects: coverage.sourceOnlyObjects, selectedSwaggerObjects: officialNames.length }));
  return coverage;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length !== 2) { console.error("No arguments supported; fixed offline sources and ignored output only."); process.exitCode = 1; }
  else generate().catch(error => { console.error(error.message); process.exitCode = 1; });
}
