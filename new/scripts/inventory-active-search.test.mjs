import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { buildInventory, classifySearch, discoverSource, hash, readSafe, safeObjectPath, validateVersion, writeInventory } from "./inventory-active-search.mjs";
import { serialize } from "./compare-appliance-snapshot.mjs";

const banner = "Infoblox WAPI 2.13.7 documentation";
const field = (name = "comment", search = "The field is available for search via ‘~=’ (regular expression) ‘=’ (exact equality) ‘:=’ (case insensitive search)") =>
  `<section id="${name}"><h3>${name}</h3><dl><dt class="sig-object" id="record:a.${name}">${name}</dt></dl><p><strong>Type</strong></p><p>string</p>${search === null ? "" : `<p><strong>Search</strong></p><p>${search}</p>`}</section>`;
const page = (body = `<section id="fields">${field()}</section>`) => Buffer.from(`${banner}<h1>record:a: A record</h1>${body}`);
function fixture(overrides = {}) {
  return { label: "current/fixture/wapidoc", indexBytes: Buffer.from(`${banner}<a href="objects/record.a.html#fields">A</a>`),
    metadataBytes: Buffer.from(JSON.stringify([{ objectName: "record:a", sourcePath: "objects/record.a.html" }])),
    pages: { "objects/record.a.html": page() }, diskPaths: ["objects/record.a.html"], ...overrides };
}
const first = result => result.objects[0].groups.fields.fields[0];
test("quoted documented spellings and labels, not URL operators", () => {
  const f = first(buildInventory(fixture()));
  assert.deepEqual(f.documentedOperators.map(o => o.spelling), ["~=", "=", ":="]);
  assert.equal(f.documentedOperators[2].label, "case insensitive search");
  assert.equal(f.regexStatus, "supported");
});
test("explicit unavailable", () => {
  const r = classifySearch("The field is not available for search.", "fields");
  assert.equal(r.searchStatus, "unavailable"); assert.equal(r.regexStatus, "unavailable");
});
test("absent search section remains absent", () => {
  const f = first(buildInventory(fixture({ pages: { "objects/record.a.html": page(`<section id="fields">${field("comment", null)}</section>`) } })));
  assert.equal(f.searchDocumentation, null); assert.equal(f.searchStatus, "unestablished");
});
test("conflicting prose retained", () => {
  assert.equal(classifySearch("The field is not available for search. The field is available for search via ‘~=’ (regular expression)", "fields").searchStatus, "conflicting");
});
test("unknown prose is a gap", () => assert.equal(classifySearch("Ask the server.", "fields").gaps[0].reason, "unrecognized-search-prose"));
test("unknown quoted modifier is a gap; quoted prose is not an operator", () => {
  const r = classifySearch("The field is available for search via ‘LIKE’ (custom). ‘words’ are prose.", "fields");
  assert.equal(r.operators.length, 0); assert.ok(r.gaps.some(g => g.reason === "unknown-quoted-modifier"));
});
test("regex denial is not support", () => assert.equal(classifySearch("Regular expressions are not supported.", "fields").regexStatus, "unavailable"));
test("mixed comparison and regex modifiers preserve regex support in either order", () => {
  for (const clauses of [
    "‘<=’ (less than or equal) ‘~=’ (regular expression) ‘!=’ (not equal) ‘>=’ (greater than or equal)",
    "‘<=’ (less than or equal) ‘>=’ (greater than or equal) ‘~=’ (regular expression) ‘!=’ (not equal)",
  ]) {
    const r = classifySearch(`The field is available for search via ${clauses}`, "search-only-fields");
    assert.equal(r.regexStatus, "supported");
    assert.equal(r.operators.length, 4);
  }
});
test("search-only unavailable evidence always emits conflict gap", () => {
  const r = classifySearch("The field is not available for search.", "search-only-fields");
  assert.equal(r.searchStatus, "conflicting");
  assert.ok(r.gaps.some(g => g.reason === "conflicting-search-evidence"));
});
test("explicit regex clause plus explicit denial is not support and exposes conflict", () => {
  const r = classifySearch("The field is available for search via ‘~=’ (regular expression). Regular expressions are not supported.", "fields");
  assert.equal(r.regexStatus, "not-established");
  assert.ok(r.gaps.some(g => g.reason === "conflicting-search-evidence"));
});
test("group distinction and search-only evidence without implicit modifier", () => {
  const r = buildInventory(fixture({ pages: { "objects/record.a.html": page(`<section id="fields">${field("comment", null)}</section><section id="search-only-fields">${field("comment", null)}</section><section id="delete-arguments">${field("comment", null)}</section>`) } }));
  const fields = Object.values(r.objects[0].groups).flatMap(g => g.fields);
  assert.equal(new Set(fields.map(f => f.id)).size, 3);
  assert.equal(fields[1].searchStatus, "supported"); assert.deepEqual(fields[1].documentedOperators, []);
});
test("duplicate fields are recorded", () => {
  const r = buildInventory(fixture({ pages: { "objects/record.a.html": page(`<section id="fields">${field()}${field()}</section>`) } }));
  assert.ok(r.gaps.some(g => g.reason === "duplicate-field"));
});
test("duplicate metadata retained as gap", () => {
  const html = page().toString().replace("</section>", "<p><strong>Search</strong></p><p>Duplicate</p></section>");
  assert.ok(buildInventory(fixture({ pages: { "objects/record.a.html": Buffer.from(html) } })).gaps.some(g => g.reason === "duplicate-metadata-search"));
});
test("nested and malformed evidence not silently lost", () => {
  const html = page(`<section id="fields"><section id="nested">${field()}</section><h3>orphan</h3></section>`);
  const r = buildInventory(fixture({ pages: { "objects/record.a.html": html } }));
  assert.ok(r.gaps.some(g => g.reason === "unrecognized-or-nested-field-section"));
  assert.ok(r.gaps.some(g => g.reason === "unmatched-field-evidence"));
});
test("wrong version rejected in index and page", () => {
  assert.throws(() => validateVersion("Infoblox WAPI 2.14 documentation"));
  assert.throws(() => buildInventory(fixture({ indexBytes: Buffer.from("bad") })));
  const r = buildInventory(fixture({ pages: { "objects/record.a.html": Buffer.from(page().toString().replaceAll("2.13.7", "2.14")) } }));
  assert.equal(r.objects[0].status, "unparsed");
});
test("wrong object name is unparsed", () => {
  const r = buildInventory(fixture({ pages: { "objects/record.a.html": Buffer.from(page().toString().replace("<h1>record:a", "<h1>record:aaaa")) } }));
  assert.equal(r.stats.parsedPages, 0);
});
test("missing page and index/disk differences recorded", () => {
  const r = buildInventory(fixture({ pages: {}, diskPaths: [] }));
  assert.ok(r.gaps.some(g => g.reason === "missing-object-page"));
  assert.deepEqual(r.differences.generatedNotonDisk, ["objects/record.a.html"]);
});
test("deterministic bytes and source hash drift", () => {
  const a = buildInventory(fixture()), b = buildInventory(fixture());
  assert.equal(serialize(a), serialize(b));
  const c = buildInventory(fixture({ pages: { "objects/record.a.html": Buffer.from(`${page()}\n`) } }));
  assert.notEqual(a.objects[0].sha256, c.objects[0].sha256);
  assert.equal(a.objects[0].sha256, hash(page()));
});
test("fragment dedup and metadata ordering", () => {
  const f = fixture(); f.indexBytes = Buffer.from(`${banner}<a href="objects/record.a.html#a"></a><a href="objects/record.a.html#b"></a>`);
  assert.equal(buildInventory(f).stats.sourceIndexedObjects, 1);
  const rows = [{ objectName: "z", sourcePath: "objects/z.html" }, ...JSON.parse(f.metadataBytes)];
  assert.equal(serialize(buildInventory({ ...f, metadataBytes: Buffer.from(JSON.stringify(rows)) }).objects),
    serialize(buildInventory({ ...f, metadataBytes: Buffer.from(JSON.stringify(rows.reverse())) }).objects));
});
test("unsafe paths rejected", () => {
  for (const p of ["/objects/a.html", "objects/../a.html", "objects/a/other.html", "objects/a.html?x", "objects\\a.html"])
    assert.throws(() => safeObjectPath(p));
});
test("discovery requires exactly one version and rejects symlinks", async () => {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), "search-inventory-"));
  try {
    await fs.mkdir(path.join(temp, "current/a/wapidoc/objects"), { recursive: true });
    await fs.writeFile(path.join(temp, "current/a/wapidoc/index.html"), banner);
    assert.equal((await discoverSource(temp)).label, "current/a/wapidoc");
    await fs.symlink(path.join(temp, "current/a/wapidoc/index.html"), path.join(temp, "current/a/wapidoc/objects/link.html"));
    await assert.rejects(readSafe(path.join(temp, "current/a/wapidoc"), "objects/link.html"), /Symlink/);
    await fs.mkdir(path.join(temp, "current/b/wapidoc"), { recursive: true });
    await fs.writeFile(path.join(temp, "current/b/wapidoc/index.html"), banner);
    await assert.rejects(discoverSource(temp), /found 2/);
    await fs.rm(path.join(temp, "current"), { recursive: true });
    await fs.mkdir(path.join(temp, "current"));
    await assert.rejects(discoverSource(temp), /found 0/);
  } finally { await fs.rm(temp, { recursive: true, force: true }); }
});
test("output target and local parent symlinks are rejected; normal fixed output works", async () => {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), "search-output-"));
  const target = "wapi-2.13.7.search-inventory.json";
  try {
    await fs.mkdir(path.join(temp, "new/sources"), { recursive: true });
    await writeInventory(temp, "first");
    assert.equal(await fs.readFile(path.join(temp, "new/sources", target), "utf8"), "first");
    await fs.writeFile(path.join(temp, "outside"), "unchanged");
    await fs.unlink(path.join(temp, "new/sources", target));
    await fs.symlink(path.join(temp, "outside"), path.join(temp, "new/sources", target));
    await assert.rejects(writeInventory(temp, "bad"), /Symlink/);
    assert.equal(await fs.readFile(path.join(temp, "outside"), "utf8"), "unchanged");
    await fs.rm(path.join(temp, "new/sources"), { recursive: true });
    await fs.mkdir(path.join(temp, "alternate"));
    await fs.symlink(path.join(temp, "alternate"), path.join(temp, "new/sources"));
    await assert.rejects(writeInventory(temp, "bad"), /Symlink/);
    await fs.rm(path.join(temp, "new"), { recursive: true });
    await fs.symlink(path.join(temp, "alternate"), path.join(temp, "new"));
    await assert.rejects(writeInventory(temp, "bad"), /Symlink/);
  } finally { await fs.rm(temp, { recursive: true, force: true }); }
});
test("standalone source root and current root symlinks are rejected", async () => {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), "search-root-"));
  try {
    await fs.mkdir(path.join(temp, "actual"));
    await fs.writeFile(path.join(temp, "actual/index.html"), banner);
    await fs.symlink(path.join(temp, "actual"), path.join(temp, "linked"));
    await assert.rejects(readSafe(path.join(temp, "linked"), "index.html"), /Symlink/);
    await fs.symlink(path.join(temp, "actual"), path.join(temp, "current"));
    await assert.rejects(discoverSource(temp), /Symlink/);
  } finally { await fs.rm(temp, { recursive: true, force: true }); }
});
