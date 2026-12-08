import test from "node:test";
import assert from "node:assert/strict";
import { reviewField, buildReview, generate } from "./review-manual-enum-source.mjs";
import { serialize } from "./compare-appliance-snapshot.mjs";
import { hash } from "./inventory-active-search.mjs";

const sourcePath = "current/10.113.21.71/wapidoc/objects/example.html";
const row = { id: "example", object: "example", field: "value", group: "fields",
  sourceReference: `${sourcePath}#example.value`, classification: "manual-review",
  reasons: ["unquoted-or-ambiguous-list"], clauses: [{ text: "A" }], sourceTexts: ["String.\n A"] };
const list = values => `<dl class="simple"><dt>Valid values are:</dt><dd><ul class="simple">${values.map(v => `<li><p>${v}</p></li>`).join("")}</ul></dd></dl>`;
const body = `<p>String.</p>${list(["A", "None", "null", "123", "lowercase", "Full-duplex", "IPv4", "A&#95;B"])}`;
const html = (type = body, before = "", after = "") => `Infoblox WAPI 2.13.7 documentation
<section id="fields"><section id="value"><h3>value</h3><dl>
<dt class="sig sig-object wapi" id="example.value"><span>value</span></dt><dd></dd></dl>
${before}<p><strong>Type</strong></p>${type}<p><strong>Create</strong></p>${after}</section></section>`;
const review = (type, before, after, override = {}) => reviewField(html(type, before, after), { ...row, ...override });
test("strict source strings preserve spelling, order, entities and numeric-looking strings", () => {
  assert.deepEqual(review().sourceLiteralTexts, ["A", "None", "null", "123", "lowercase", "Full-duplex", "IPv4", "A_B"]);
});
test("creator-like prose and preceding descriptive DL are not literals", () => {
  assert.equal(review(undefined, `<p>SYSTEM is forbidden.</p><dl class="simple"><dt>Description</dt><dd>Other</dd></dl>`).sourceLiteralTexts.length, 8);
});
test("duplicate, empty, multiword and unsupported punctuation stay unresolved", () => {
  for (const values of [["A", "A"], [""], ["two words"], ["A+B"]])
    assert.equal(review(`<p>String.</p>${list(values)}`).sourceLiteralTexts, undefined);
});
test("nested markup and lists stay unresolved", () => {
  for (const value of ["<em>A</em>", "A<ul><li>B</li></ul>"])
    assert.equal(review(`<p>String.</p>${list([value])}`).sourceLiteralTexts, undefined);
});
test("wrong Type, trailing prose, multiple lists and unquoted prose stay unresolved", () => {
  for (const type of [body.replace("String.", "Integer."), `${body}<p>Other.</p>`, `${body}${list(["B"])}`, "<p>String. Valid values are: A, B.</p>"])
    assert.equal(review(type).sourceLiteralTexts, undefined);
});
test("multiple Type and valid-values headers stay unresolved", () => {
  assert.equal(review(`${body}<p><strong>Type</strong></p>${body}`).structuralReason, "type-marker-not-unique");
  assert.equal(review(body.replace("<dd>", "<dt>Valid values are:</dt><dd>")).sourceLiteralTexts, undefined);
});
test("conflicting historical clauses and additional description evidence stay unresolved", () => {
  assert.equal(review(undefined, "", "", { reasons: ["conflicting-clauses"] }).structuralReason, "historical-conflicting-clauses");
  assert.equal(review(undefined, "<p>Valid values are A or B.</p>").structuralReason, "additional-valid-values-evidence");
});
test("missing, duplicate, wrong signature and heading cannot recognize", () => {
  for (const value of [html().replace('id="example.value"', 'id="other"'),
    html().replace("</dd>", '</dd><dt id="example.value">value</dt>'),
    html().replace("<h3>value</h3>", "<h3>other</h3>")])
    assert.equal(reviewField(value, row).sourceLiteralTexts, undefined);
  assert.equal(review(undefined, "", "", { object: "other" }).sourceLiteralTexts, undefined);
});
test("wrong group or nonleaf section cannot recognize", () => {
  assert.equal(reviewField(html().replace("</section>", ""), row).structuralReason, "unbalanced-sections");
  assert.equal(reviewField(html().replace('id="fields"', 'id="other"'), row).sourceLiteralTexts, undefined);
  assert.equal(reviewField(html().replace("<h3>", '<section id="child"></section><h3>'), row).sourceLiteralTexts, undefined);
});
function fixture(rows = [row], page = html()) {
  const bytes = Buffer.from(page);
  const reportBytes = Buffer.from(JSON.stringify({ version: "2.13.7", source: { pages: [{ sourcePath, sha256: hash(bytes) }] }, occurrences: rows }));
  return { reportBytes, expectedReportHash: hash(reportBytes), pages: { [sourcePath]: bytes } };
}
test("sealed report, page SHA, missing page, version and traversal fail closed", () => {
  const f = fixture();
  assert.throws(() => buildReview({ ...f, expectedReportHash: "wrong" }), /SHA/);
  assert.throws(() => buildReview({ ...f, pages: {} }), /SHA/);
  assert.throws(() => buildReview({ ...f, pages: { [sourcePath]: Buffer.from("changed") } }), /SHA/);
  assert.throws(() => buildReview(fixture([row], html().replace("2.13.7", "2.14.0"))), /2.13.7/);
  assert.throws(() => buildReview(fixture([{ ...row, sourceReference: `${sourcePath}/../bad#x` }])), /Unsafe/);
  const wrong = JSON.parse(f.reportBytes); wrong.version = "2.14.0";
  const reportBytes = Buffer.from(JSON.stringify(wrong));
  assert.throws(() => buildReview({ ...f, reportBytes, expectedReportHash: hash(reportBytes) }), /version/);
});
test("all occurrences counted once independent of historical node denominator; deterministic drift evidence", () => {
  const second = { ...row, id: "second", nodes: [{ pointer: "one" }, { pointer: "two" }], reasons: ["conflicting-clauses"] };
  const f = fixture([row, second]), result = buildReview(f);
  assert.equal(result.rows.length, 2);
  assert.equal(result.totals.recognizedSourceCandidates, 1);
  assert.equal(result.totals.unresolvedSourceOccurrences, 1);
  assert.equal(result.totals.uniqueOrderedLiteralVocabularies, 1);
  assert.equal(serialize(result), serialize(buildReview(f)));
  assert.notEqual(hash(serialize(result)), hash(serialize({ ...result, status: "changed" })));
  assert.throws(() => buildReview(fixture([row, row])), /Duplicate/);
});
test("sealed actual source evidence accounts for 435 and recognizes both primary examples", async () => {
  const result = await generate();
  assert.equal(result.rows.length, 435);
  assert.deepEqual(result.totals.byGroup, { fields: 390, "search-only-fields": 45 });
  const creator = result.rows.find(r => r.object === "record:a" && r.field === "creator");
  assert.deepEqual(creator.sourceLiteralTexts, ["DYNAMIC", "STATIC", "SYSTEM"]);
  const mode = result.rows.find(r => r.object === "fixedaddress" && r.field === "discovered_data.vport_conf_mode");
  assert.deepEqual(mode.sourceLiteralTexts, ["Full-duplex", "Half-duplex", "Unknown"]);
});
