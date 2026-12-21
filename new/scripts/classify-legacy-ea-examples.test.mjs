import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { hash } from "./inventory-active-search.mjs";
import { extract, safePath, serialize } from "./inventory-documentation-examples.mjs";
import { reviewSelection, sourcePath, reviews } from "./classify-legacy-ea-examples.mjs";

function fixture() {
  const bodies = [
    '&quot;extattrs&quot;: {&quot;attr&quot;: {&quot;value&quot;: 1}}',
    '&quot;attr&quot;: {# description\n&quot;value&quot;: &lt;placeholder&gt;, DELETE}',
    '&quot;extattrs&quot;: {&quot;EAname&quot;: {&quot;value&quot;: &quot;x&quot;}}',
    "GET /wapi/v2.13.7/network?*Building:=&#39;Data Center&#39;",
    '&quot;extattrs-&quot;: {&quot;attr&quot;: {}}',
    '&quot;extattrs-&quot;: {&quot;attr&quot;: {&quot;value&quot;: &quot;x&quot;}}',
    '&quot;extattrs+&quot;: {&quot;attr&quot;: {&quot;value&quot;: &quot;x&quot;}}',
  ];
  const page = Buffer.from("Infoblox WAPI 2.13.7 documentation\n<p>é</p>\n" +
    bodies.map((body, i) => `<pre>${body}\n</pre>\n${i === 5 ? "<p>Returns an error.</p>\n" : ""}`).join(""));
  const records = extract(page.toString(), { sourcePath, population: "legacy-html" }).records;
  const mapping = records.map((r, i) => ({ ...reviews[i], id: r.id,
    start: r.locators.bodyStartLine, end: r.locators.bodyEndLine,
    contextStart: r.locators.containerStartLine, contextEnd: r.locators.containerEndLine }));
  const index = { records, stats: { extractedBlocks: 7, blockPopulations: { "legacy-html": 7, markdown: 0 } } };
  return { page, index, objects: [{ objectName: "network", slug: "network", sourcePath: "objects/network.html" }],
    options: { mapping, expectedSha256: hash(page) } };
}
const run = f => reviewSelection(f.index, f.page, f.objects, f.options);

test("seven exact reviewed forms, GET whitespace illustration and conservative unknowns", () => {
  const f = fixture(), result = run(f);
  assert.deepEqual(result.stats.selectedOnly.forms, { request: 1, "partial-or-other": 6, response: 0, unknown: 0 });
  assert.equal(result.records[3].requestKind, "source-authored-request-illustration");
  assert.equal(result.records[3].method.value, "GET");
  assert.equal(result.records[3].target.value, "network");
  assert.deepEqual(result.records[3].explicitRequestVersions, ["2.13.7"]);
  for (const [i, r] of result.records.entries()) {
    assert.equal(r.classification.runnable, "not-established");
    assert.equal(r.classification.invalid, "unknown");
    assert.equal(r.classification.validity, "not-assessed");
    assert.equal(r.classification.schema, "not-assessed");
    assert.equal(r.classification.body, "not-assessed");
    assert.equal(r.compatibility, "not-assessed");
    assert.equal(r.language.value, null);
    if (i !== 3) {
      assert.deepEqual(r.method, { value: null, status: "unknown" });
      assert.deepEqual(r.target, { value: null, status: "unknown", kind: null });
      assert.deepEqual(r.explicitRequestVersions, []);
    }
  }
  assert.equal(result.records[4].method.value, null, "removal is not DELETE");
  assert.equal(result.records[5].form, "partial-or-other", "error prose is not response");
  assert.ok(!serialize(result).includes("Data Center"));
  assert.equal(serialize(result), serialize(run(f)));
});

for (const [name, mutate, pattern] of [
  ["missing ID", f => f.index.records.pop(), /Missing or extra/],
  ["duplicate ID", f => f.index.records.push(f.index.records[0]), /duplicate/],
  ["extra ID", f => f.index.records.push({ ...f.index.records[0], id: "f".repeat(64) }), /Missing or extra/],
  ["invalid ID", f => { f.index.records[0].id = "bad"; }, /record IDs/],
  ["source hash", f => { f.page = Buffer.concat([f.page, Buffer.from("changed")]); }, /Source hash/],
  ["record file hash", f => { f.index.records[0].fileSha256 = "f".repeat(64); }, /binding mismatch/],
  ["body hash", f => { f.index.records[0].bodySha256 = "f".repeat(64); }, /Body hash/],
  ["offset bounds", f => { f.index.records[0].locators.bodyEndByte = f.page.length + 1; }, /bounds/],
  ["offset shift", f => { f.index.records[0].locators.bodyStartByte++; }, /Body hash/],
  ["UTF-8 offset split", f => {
    f.index.records[0].locators.bodyStartByte = f.page.indexOf(Buffer.from("é")) + 1;
  }, /encoded data/],
  ["line drift", f => { f.index.records[0].locators.bodyStartLine++; }, /Line\/offset/],
  ["record source version", f => { f.index.records[0].sourceVersion.value = "2.14"; }, /version drift/],
  ["banner version", f => {
    f.page = Buffer.from(f.page.toString().replace("2.13.7 documentation", "2.14.0 documentation"));
    f.options.expectedSha256 = hash(f.page);
  }, /Source version drift/],
  ["missing target", f => { f.objects = []; }, /target mismatch/],
  ["duplicate target", f => { f.objects.push(f.objects[0]); }, /target mismatch/],
  ["wrong target path", f => { f.objects[0].sourcePath = "objects/other.html"; }, /target mismatch/],
  ["request version drift", f => { f.index.records[3].explicitRequestVersions = ["2.14"]; }, /version drift/],
  ["language inference", f => { f.index.records[1].language.authoredLabel = "python"; }, /language drift/],
  ["inventory count drift", f => { f.index.stats.extractedBlocks++; }, /counts drift/],
  ["identity drift", f => { f.index.records[0].headingPath = ["changed"]; }, /identity mismatch/],
]) test(`rejects ${name}`, () => {
  const f = fixture(); mutate(f); assert.throws(() => run(f), pattern);
});

test("wrong explicit request target rejected even with internally consistent synthetic index", () => {
  const f = fixture();
  f.page = Buffer.from(f.page.toString().replace("/network?", "/otherxx?"));
  f.options.expectedSha256 = hash(f.page);
  const records = extract(f.page.toString(), { sourcePath, population: "legacy-html" }).records;
  f.index.records = records;
  f.options.mapping = f.options.mapping.map((m, i) => ({ ...m, id: records[i].id }));
  assert.throws(() => run(f), /target\/illustration mismatch/);
});

test("safe fixture paths refuse traversal and source symlinks", async () => {
  const directory = await fs.mkdtemp(path.join(process.env.TMPDIR || "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode", "ea-review-"));
  try {
    const f = fixture();
    await fs.writeFile(path.join(directory, "source.html"), f.page);
    assert.deepEqual(await fs.readFile(await safePath(directory, "source.html")), f.page);
    await fs.symlink(path.join(directory, "source.html"), path.join(directory, "redirect.html"));
    await assert.rejects(safePath(directory, "redirect.html"), /Symlink/);
    await assert.rejects(safePath(directory, "../source.html"), /Unsafe/);
    await assert.rejects(safePath(directory, "/source.html"), /Unsafe/);
  } finally { await fs.rm(directory, { recursive: true }); }
});
