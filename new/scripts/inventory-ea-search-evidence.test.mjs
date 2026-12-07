import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { buildEvidence, prose, searchBlock, targetSection, targetPath, safeRead, writeEvidence } from "./inventory-ea-search-evidence.mjs";
import { hash } from "./inventory-active-search.mjs";
import { serialize } from "./compare-appliance-snapshot.mjs";

const version = "<title>Infoblox WAPI 2.13.7 documentation</title>";
const href = "../additional/extattrsearch.html#extattrs-search";
const example = "GET /wapi/v2.13.7/network?*Building:='Data Center'";
const target = `${version}<section id="outer"><section id="extensible-attributes-search"><span id="extattrs-search"></span><h1>EA search</h1><p>Prefix *</p><pre>GET /wapi/v2.13.7/network?*Building:=&#39;Data Center&#39;</pre></section><section id="update">Update</section></section>`;
function page(name, search = `<p><a href="${href}">${prose}</a></p>`) {
  return `${version}<h1>${name}: object</h1><section id="fields"><h2>Fields</h2><section id="extattrs"><h3>extattrs</h3><dl><dt class="sig-object" id="${name}.extattrs">extattrs</dt></dl><p><strong>Type</strong></p><p><a href="values">values</a></p><p><strong>Search</strong></p>${search}<p><strong>Notes</strong></p><a href="update">update</a></section></section>`;
}
function fixture(names = ["a"], transform = x => x) {
  const label = "current/fixture/wapidoc", files = { [`${label}/index.html`]: Buffer.from(version), [`${label}/additional/extattrsearch.html`]: Buffer.from(target) };
  const objects = [], gaps = [];
  for (const name of names) {
    const sourcePath = `${label}/objects/${name}.html`, bytes = Buffer.from(transform(page(name))), sha256 = hash(bytes);
    files[sourcePath] = bytes;
    objects.push({ name, sourcePath, sha256, groups: { fields: { fields: [{ name: "extattrs", sourceSha256: sha256, searchDocumentation: prose }] } } });
    gaps.push({ object: name, sourcePath, sha256, group: "fields", field: "extattrs", reason: "unrecognized-search-prose" });
  }
  const inventory = { version: "2.13.7", source: { label, index: { sourcePath: `${label}/index.html`, sha256: hash(files[`${label}/index.html`]) } }, objects, gaps };
  const bind = () => { const inventoryBytes = Buffer.from(JSON.stringify(inventory)); return { inventoryBytes, expectedHash: hash(inventoryBytes), read: async p => { if (!files[p]) throw Object.assign(new Error("missing"), {code:"ENOENT"}); return files[p]; } }; };
  return { files, inventory, bind, label };
}
test("Search links exclude values and updates", () => assert.deepEqual(searchBlock(page("a"), "a").hrefs, [href]));
test("span resolves nearest bounded section and preserves exact quote syntax", () => {
  const result = targetSection(Buffer.from(target), "extattrs-search");
  assert.equal(result.sectionId, "extensible-attributes-search");
  assert.equal(result.samples[0].text, example);
  assert.ok(!result.sourceAuthoredText.includes("Update"));
});
test("two independently audited pages deduplicate one target deterministically", async () => {
  const f = fixture(["a","b"]), first = await buildEvidence(f.bind());
  assert.equal(first.stats.resolved, 2); assert.equal(first.stats.targets, 1);
  assert.equal(serialize(first), serialize(await buildEvidence(f.bind())));
});
test("baseline hash drift fails closed", async () => {
  const f = fixture(); await assert.rejects(buildEvidence({...f.bind(), expectedHash:"wrong"}), /hash drift/);
});
test("baseline version drift fails closed", async () => {
  const f = fixture(); f.inventory.version = "2.14"; await assert.rejects(buildEvidence(f.bind()), /version drift/);
});
test("page hash drift fails closed", async () => {
  const f = fixture(); f.files[`${f.label}/objects/a.html`] = Buffer.from(page("a")+"changed");
  await assert.rejects(buildEvidence(f.bind()), /Page hash drift/);
});
test("destination version drift fails closed", async () => {
  const f = fixture(); f.files[`${f.label}/additional/extattrsearch.html`] = Buffer.from(target.replace("2.13.7 documentation","2.14 documentation"));
  await assert.rejects(buildEvidence(f.bind()), /Require exactly/);
});
for (const [name, html] of [
  ["missing anchor", target.replace('id="extattrs-search"', 'id="other"')],
  ["duplicate anchor", target+'<span id="extattrs-search"></span>'],
]) test(name, () => assert.throws(() => targetSection(Buffer.from(html), "extattrs-search"), /anchor/));
for (const [name, transform] of [
  ["missing Search", h => h.replace("<strong>Search</strong>", "<strong>Other</strong>")],
  ["duplicate Search", h => h.replace("<strong>Notes</strong>", "<strong>Search</strong>")],
  ["duplicate field anchor", h => h+'<dt id="a.extattrs"></dt>'],
]) test(name+" is a visible gap", async () => {
  const f = fixture(["a"], transform), result = await buildEvidence(f.bind());
  assert.equal(result.stats.unresolved,1); assert.ok(result.entries[0].gaps.length);
});
test("zero href remains unresolved", async () => {
  const f = fixture(["a"], h => h.replace(`href="${href}"`, 'name="no-link"'));
  const result = await buildEvidence(f.bind()); assert.equal(result.stats.missing,1);
});
test("multiple Search hrefs are individually audited", async () => {
  const f = fixture(["a"], h => h.replace("</a></p><p><strong>Notes", `</a><a href="https://example.invalid/"></a></p><p><strong>Notes`));
  const result = await buildEvidence(f.bind());
  assert.equal(result.stats.hrefs,2); assert.equal(result.stats.blocked,1);
  assert.equal(result.entries[0].targetKeys.length,1);
});
for (const unsafe of ["https://example.invalid/#extattrs-search", "../../../additional/extattrsearch.html#extattrs-search",
  "../additional/%2e%2e/extattrsearch.html#extattrs-search", "../additional/extattrsearch.html?q=1#extattrs-search",
  "/additional/extattrsearch.html#extattrs-search", "..\\additional\\extattrsearch.html#extattrs-search"]) {
  test(`blocks unsafe href ${unsafe}`, () => assert.throws(() => targetPath(unsafe,"objects/a.html")));
}
test("safe relative destination", () => assert.equal(targetPath(href,"objects/a.html").relative,"additional/extattrsearch.html"));
test("symlink file, ancestor, and output rejected", async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(),"ea-evidence-"));
  try {
    await fs.mkdir(path.join(directory,"real")); await fs.writeFile(path.join(directory,"real/file"),"data");
    await fs.symlink("real",path.join(directory,"alias"));
    await fs.symlink("real/file",path.join(directory,"link"));
    await assert.rejects(safeRead(directory,"alias/file"),/Symlink/);
    await assert.rejects(safeRead(directory,"link"),/Symlink/);
    await fs.symlink("real",path.join(directory,"new"));
    await assert.rejects(writeEvidence(directory,"data"),/Symlink/);
  } finally { await fs.rm(directory,{recursive:true,force:true}); }
});
test("other baseline prose retained as unhandled", async () => {
  const f = fixture(); f.inventory.objects[0].groups.fields.fields[0].searchDocumentation = "Other prose";
  const result = await buildEvidence(f.bind()); assert.equal(result.stats.totalEligible,0); assert.equal(result.unhandledBaselineGaps.length,1);
});
