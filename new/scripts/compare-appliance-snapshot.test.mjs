import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { extractObject, compareFields, readSnapshot, assess, serialize } from "./compare-appliance-snapshot.mjs";

const html = (type = "String.") => `<h1>record:host : Host object.</h1><section id="fields"><h2>Fields</h2>
<section id="name"><h3>name</h3><p><strong>Type</strong></p><p>${type}</p>
<p><strong>Search</strong></p><p>Supports = and !=.</p></section></section>`;

test("extracts object identity, fields and metadata without inferring constraints", () => {
  const entry = extractObject(html());
  assert.equal(entry.name, "record:host");
  assert.equal(entry.fields["fields:name"].type, "String.");
  assert.equal(entry.fields["fields:name"].search, "Supports = and !=.");
  assert.equal(entry.functions, null);
  assert.equal(extractObject("<h1>Unknown</h1>").status, "unparsed");
});

test("field comparison distinguishes changes and absent/partial inputs", () => {
  const result = compareFields(extractObject(html()), extractObject(html("Integer.")));
  assert.equal(result.status, "parsed-text-comparison");
  assert(result.fields.changed.some(change => change.path.at(-1) === "type"));
  assert.equal(compareFields(null, extractObject(html())).status, "not-compared");
  assert.equal(compareFields(extractObject("<h1>request : Request.</h1>"), extractObject(html())).status, "not-compared");
});

test("nested object sections preserve BFD-style removals and default changes", () => {
  const page = (includeAuth, interval) => `<section id="bfdtemplate-object"><h1>bfdtemplate : BFD template.</h1>
    <section id="fields"><h2>Fields</h2>
    ${includeAuth ? `<section id="authentication-key"><h3>authentication_key</h3>
      <p><strong>Type</strong></p><p>String.</p><p><strong>Create</strong></p><p>The default value is empty.</p>
      <p><strong>Notes</strong></p><p>authentication_key is not readable.</p></section>` : ""}
    <section id="min-rx-interval"><h3>min_rx_interval</h3>
      <p><strong>Type</strong></p><p>Unsigned integer.</p>
      <p><strong>Create</strong></p><p>The default value is <em>${interval}</em>.</p>
      <p><strong>Search</strong></p><p>The field is not available for search.</p></section></section>
    <section id="functions"><h2>Functions</h2><section id="nested-function"><h3>reset</h3><p>Reset state.</p></section></section>
    </section>`;
  const before = extractObject(page(true, 100)), after = extractObject(page(false, 300));
  assert.deepEqual(Object.keys(before.fields), ["fields:authentication_key", "fields:min_rx_interval"]);
  assert.equal(after.fields["fields:min_rx_interval"].create, "The default value is 300 .");
  assert.equal(after.functions[0].anchor, "functions");
  const delta = compareFields(before, after).fields;
  assert(delta.removed.some(change => change.path.join(".") === "fields:authentication_key"));
  assert(delta.changed.some(change => change.path.join(".") === "fields:min_rx_interval.create" &&
    change.before === "The default value is 100 ." && change.after === "The default value is 300 ."));
});

test("offline assessment is deterministic, reports gaps, hashes source bytes and leaves sources immutable", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "appliance-assessment-"));
  try {
    await fs.mkdir(path.join(dir, "objects"));
    await fs.writeFile(path.join(dir, "index.html"), "<title>Infoblox WAPI 2.14 documentation</title>");
    await fs.writeFile(path.join(dir, "objects/host.html"), html());
    await fs.writeFile(path.join(dir, "objects/gap.html"), "<h1>Unrecognized</h1>");
    const initial = await readSnapshot(dir);
    assert.equal(initial.versions[0].version, "2.14");
    assert.equal(initial.gaps[0].status, "unparsed");
    assert.equal(Object.keys(initial.objects).join(), "record:host");
    assert.equal((await readSnapshot(path.join(dir, "missing"))).gaps[0].status, "missing");
    const options = { beforeDir: dir, afterDir: dir, official: { manifest: { commit: "fixture" }, sources: [] } };
    const first = await assess(options), second = await assess(options);
    assert.equal(serialize(first), serialize(second));
    assert.deepEqual(first.objectDifferences.versusOld, { added: [], removed: [] });
    assert.equal(first.snapshotComparison.identicalObjectFiles, 1);
    assert.equal(first.snapshotComparison.identicalNormalizedObjectText, 1);
    assert.deepEqual(first.snapshotComparison.meaningfulMetadataChanges, {});
    assert.deepEqual((await readSnapshot(dir)).files, initial.files);
    assert.equal(await fs.readFile(path.join(dir, "objects/host.html"), "utf8"), html());
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
});
