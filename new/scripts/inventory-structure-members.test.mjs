import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { hash } from "./inventory-active-search.mjs";
import { serialize } from "./inventory-documentation-examples.mjs";
import { generate, inventory, memberIdentity, scanStructureHtml, sourcePath, sourceSha256 } from "./inventory-structure-members.mjs";

const escaped = s => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
function field(name, anchor, { label = name, extra = "", note = "" } = {}) {
  return `<section id="section-${escaped(anchor)}" data-note="${escaped(note)}">
<h2>${escaped(name)}</h2><dl class="wapi strattribute"><dt id="${escaped(anchor)}">
<span class="sig-name descname"><span class="pre">${escaped(label)}</span></span></dt><dd>${extra}</dd></dl></section>`;
}
function fixture(fields = [field("a", "Thing.a"), field("b", "Thing.b")], { count = fields.length, extra = "", name = "Thing" } = {}) {
  const page = Buffer.from(`<html><body><p>Infoblox WAPI 2.13.7 documentation</p>${extra}
<section id="thing"><span id="struct-thing"></span><h1>${escaped(name)} : Example structure.</h1>${fields.join("\n")}</section></body></html>`);
  const metadata = { total: 1, structures: [{ name, anchor: "struct-thing", fieldCount: count, nestedRefs: ["struct-other"] }] };
  return { page, metadata };
}
const run = f => inventory(f.page, f.metadata, { expectedSha256: hash(f.page), metadataSha256: hash(serialize(f.metadata)) });
test("balanced nested sections/DL/DT extract exact definitions, not nested reference/ordinary DT members", () => {
  const f = fixture([field("a", "Thing.a", {
    extra: '<dl class="simple"><dt id="ordinary.definition">Nested prose label</dt><dd><a href="#struct-other">Other structure</a></dd></dl>',
    note: 'quoted > <section id="not-real">',
  })], { extra: '<!-- <section><dl class="wapi strattribute"><dt id="fake"> -->\n<script>const x="<section>";</script>' });
  const before = serialize(f.metadata);
  const result = run(f);
  assert.deepEqual(result, run(f));
  assert.equal(result.stats.structures, 1);
  assert.equal(result.stats.nestedMemberSections, 1);
  assert.equal(result.stats.declaredOccurrenceCount, 1);
  assert.equal(result.stats.uniqueQualifiedNameCount, 1);
  const member = result.structures[0].members[0];
  assert.equal(member.definitionAnchor, "Thing.a");
  assert.equal(member.structuralParentAnchor, "struct-thing");
  assert.equal(member.fieldSectionAnchor, "section-Thing.a");
  assert.equal(member.memberSourceName, "a");
  assert.equal(member.definitionSha256, hash(f.page.subarray(member.locators.definitionStartByte, member.locators.definitionEndByte)));
  assert.equal(f.page.subarray(member.locators.dtStartByte, member.locators.dtEndByte).toString().startsWith('<dt id="Thing.a">'), true);
  assert.deepEqual(member.correspondence, { api: "unknown", schema: "unknown", live: "unknown", runnable: "not-established" });
  assert.equal(serialize(f.metadata), before);
  assert.equal("description" in member, false);
  assert.equal("html" in member, false);
});
test("duplicate authored names retain distinct anchored occurrences; label/prefix discrepancies remain explicit gaps", () => {
  const f = fixture([field("a", "Thing.a"), field("a", "Thing.a_second")]);
  const result = run(f), s = result.structures[0];
  assert.equal(s.members.length, 2);
  assert.equal(s.uniqueSourceMemberCount, 2);
  assert.equal(s.uniqueQualifiedNameCount, 1);
  assert.deepEqual(s.members.map(m => m.sourceNameOccurrence), [1, 2]);
  assert.notEqual(s.members[0].id, s.members[1].id);
  assert.equal(s.duplicateSourceNames[0].declaredOccurrenceCount, 2);
  assert.deepEqual(s.members[1].gaps, ["authored-descname-differs-from-DT-suffix"]);
  const prefix = run(fixture([field("source_name", "Other.anchor")])).structures[0].members[0];
  assert.equal(prefix.memberSourceName, "source_name");
  assert.deepEqual(prefix.gaps, ["DT-prefix-differs-from-structure-name"]);
  const ambiguous = fixture();
  ambiguous.page = Buffer.from(ambiguous.page.toString().replace('<span class="pre">a</span></span>',
    '<span class="pre">a</span></span><span class="sig-name descname">other</span>'));
  const unknown = run(ambiguous).structures[0].members[0];
  assert.equal(unknown.memberSourceName, null);
  assert.equal(unknown.sourceQualifiedName, null);
  assert.deepEqual(unknown.gaps, ["ambiguous-or-missing-authored-descname"]);
});
test("identity encoding is deterministic, delimiter-safe and case-preserving; authored entities and UTF8 byte locators remain exact", () => {
  assert.notEqual(memberIdentity("2.13.7", "A|B", "C"), memberIdentity("2.13.7", "A", "B|C"));
  assert.notEqual(memberIdentity("2.13.7", "Thing", "Thing.A"), memberIdentity("2.13.7", "Thing", "Thing.a"));
  assert.equal(memberIdentity("2.13.7", "A:/%", "A:/%.x"), "2.13.7|structure-member|A%3A%2F%25|A%3A%2F%25.x");
  const f = fixture([field("é&value", "Thing.é&value")], { extra: "<p>☃ non-ASCII preface</p>" });
  const m = run(f).structures[0].members[0];
  assert.equal(m.memberSourceName, "é&value");
  assert.equal(m.definitionAnchor, "Thing.é&value");
  assert.equal(hash(f.page.subarray(m.locators.definitionStartByte, m.locators.definitionEndByte)), m.definitionSha256);
});
test("malformed nesting, quotes/comments, duplicate/missing anchors, undeclared sections and metadata count/set drift fail closed", () => {
  for (const mutate of [
    f => { f.page = Buffer.from(f.page.toString().replace('</dt><dd>', '</dl><dd>')); },
    f => { f.page = Buffer.from(f.page.toString().replace('<section id="thing">', '<section id="thing>')); },
    f => { f.page = Buffer.from(f.page.toString() + "<!-- unclosed"); },
    f => { f.page = Buffer.from(f.page.toString().replace('id="Thing.b"', 'id="Thing.a"')); },
    f => { f.page = Buffer.from(f.page.toString().replace('id="Thing.a"', '')); },
    f => { f.page = Buffer.from(f.page.toString().replace('id="struct-thing"', '')); },
    f => { f.page = Buffer.from(f.page.toString().replace('<section id="section-Thing.a"', '<section')); },
    f => { f.page = Buffer.from(f.page.toString().replace('</body>', '<section id="undeclared"></section></body>')); },
    f => { f.page = Buffer.from(f.page.toString().replace('</body>', '<section id="empty"><span id="struct-empty"></span><h1>empty : Empty.</h1></section></body>')); },
    f => { f.metadata.total = 2; },
    f => { f.metadata.structures[0].fieldCount = 3; },
    f => { f.metadata.structures[0].anchor = "struct-missing"; },
    f => { f.metadata.structures[0].name = "Other"; },
    f => { f.page = Buffer.from(f.page.toString().replaceAll('class="wapi strattribute"', 'class="wapi other"')); },
  ]) {
    const f = fixture(); mutate(f);
    assert.throws(() => run(f));
  }
  assert.throws(() => scanStructureHtml("<dl><dt></dl></dt>"), /nesting/);
});
test("canonical source hash and documentation version are independent fail-closed bindings", () => {
  const f = fixture();
  assert.throws(() => inventory(f.page, f.metadata), /source hash drift/);
  assert.throws(() => inventory(f.page, f.metadata, { expectedSha256: "f".repeat(64) }), /source hash drift/);
  const changed = { ...f, page: Buffer.from(f.page.toString().replace("2.13.7 documentation", "2.14 documentation")) };
  assert.throws(() => run(changed), /documentation version drift/);
});
test("real canonical 254 structures reconcile all 1649 anchored source members and per-structure metadata, without schema inference", async () => {
  const result = await generate();
  const page = await fs.readFile(new URL("../../" + sourcePath, import.meta.url));
  const metadata = JSON.parse(await fs.readFile(new URL("../src/data/structures.json", import.meta.url)));
  assert.equal(hash(page), sourceSha256);
  assert.equal(page.length, 1645585);
  assert.equal(result.stats.structures, 254);
  assert.equal(result.stats.declaredOccurrenceCount, 1649);
  const members = result.structures.flatMap(s => s.members);
  assert.equal(new Set(members.map(m => m.id)).size, 1649);
  assert.equal(new Set(members.map(m => m.definitionAnchor)).size, 1649);
  assert.equal(result.stats.uniqueQualifiedNameCount, new Set(members.map(m => m.sourceQualifiedName).filter(Boolean)).size);
  for (const s of result.structures) {
    const declared = metadata.structures.find(m => m.name === s.structureName);
    assert.equal(s.structureAnchor, declared.anchor);
    assert.equal(s.members.length, declared.fieldCount);
    for (const m of s.members) assert.equal(m.definitionSha256,
      hash(page.subarray(m.locators.definitionStartByte, m.locators.definitionEndByte)));
  }
  assert.equal(result.structures.find(s => s.structureName === "ad_auth_server").members.length, 7);
  assert.ok(members.every(m => m.correspondence.api === "unknown" && m.correspondence.schema === "unknown"));
});
