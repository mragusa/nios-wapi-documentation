import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { catalog, generate, indexPath, pagePins, reviewSelection, scriptPath } from "./review-legacy-record-examples.mjs";
import { hash } from "./inventory-active-search.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
async function fixture() {
  return { index: JSON.parse(await fs.readFile(path.join(root, indexPath))),
    pages: new Map(await Promise.all(pagePins.map(async p => [p.sourcePath, await fs.readFile(path.join(root, p.sourcePath))]))) };
}
test("ten exact records on five frozen pages distinguish six insertion fragments and four defaults", async () => {
  const { index, pages } = await fixture();
  const result = reviewSelection(index, pages);
  assert.deepEqual(result, reviewSelection(index, pages));
  assert.equal(result.records.length, 10);
  assert.equal(pagePins.length, 5);
  for (const p of pagePins) assert.equal(hash(pages.get(p.sourcePath)), p.sha256);
  assert.deepEqual(result.records.map(r => r.id), catalog.map(p => p.record.id));
  assert.deepEqual(result.stats.forms, { "insertion-object-function-fragment": 6, "property-default-illustration": 4 });
  for (const r of result.records) {
    assert.equal(r.role, "neither-request-nor-response");
    assert.equal(r.sourceVersion.value, "2.13.7");
    assert.equal(r.sourceVersion.status, "verified-banner");
    assert.deepEqual(r.explicitRequestVersions, []);
    assert.deepEqual(r.method, { value: null, status: "unknown" });
    assert.deepEqual(r.operationTarget, { value: null, status: "unknown" });
    assert.deepEqual(r.validation, { syntax: "unknown", completeness: "unknown", runtime: "unknown",
      runnable: "not-established", schema: "unknown", wireMethod: "unknown", wireEffects: "unknown",
      security: "unknown", humanApproval: "unknown", invalid: "unknown", compatibility: "not-assessed" });
    assert.equal(r.authoredCaveat.establishesInvalidity, false);
    if (r.form === "insertion-object-function-fragment") {
      assert.equal(r.authoredCaveat.status, "present");
      assert.ok(r.authoredCaveat.evidence.startByte >= r.locators.bodyEndByte);
    } else assert.equal(r.authoredCaveat.status, "not-applicable");
    assert.equal(r.context.endLine, r.locators.bodyStartLine);
    assert.equal("body" in r, false);
    assert.equal("snippet" in r, false);
  }
});
test("repeated body hashes retain all distinct indexed IDs and pinned occurrences", async () => {
  const { index, pages } = await fixture();
  const records = reviewSelection(index, pages).records;
  assert.equal(new Set(records.map(r => r.id)).size, 10);
  assert.ok(new Set(records.map(r => r.bodySha256)).size < 10);
  assert.equal(records[0].bodySha256, records[1].bodySha256);
  assert.notEqual(records[0].id, records[1].id);
  for (const pin of catalog)
    assert.equal(index.records.find(r => r.id === pin.record.id).occurrence, pin.record.occurrence);
});
test("source/body/context/caveat/version/locator/duplicate/missing/outside selection drift fails closed", async () => {
  const base = await fixture();
  const selected = index => index.records.find(r => r.id === catalog[0].record.id);
  const alterPage = (f, edit) => f.pages.set(pagePins[0].sourcePath,
    Buffer.from(edit(f.pages.get(pagePins[0].sourcePath).toString())));
  for (const mutate of [
    f => { f.pages.delete(pagePins[0].sourcePath); },
    f => alterPage(f, s => s + "\n"),
    f => { const page = Buffer.from(f.pages.get(pagePins[0].sourcePath)); page[catalog[0].record.locators.bodyStartByte] ^= 1;
      f.pages.set(pagePins[0].sourcePath, page); },
    f => alterPage(f, s => s.replace("The following example", "A request example")),
    f => alterPage(f, s => s.replace("Note this function call might not be valid", "This function call is always valid")),
    f => alterPage(f, s => s.replaceAll("Infoblox WAPI 2.13.7 documentation", "Infoblox WAPI 2.14 documentation")),
    f => { selected(f.index).bodySha256 = "f".repeat(64); },
    f => { selected(f.index).fileSha256 = "f".repeat(64); },
    f => { selected(f.index).locators.bodyStartByte++; },
    f => { selected(f.index).locators.bodyEndLine++; },
    f => { selected(f.index).locators.containerStartLine++; },
    f => { selected(f.index).headingPath[2] = "outsidefield"; },
    f => { selected(f.index).occurrence++; },
    f => { selected(f.index).sourceVersion.value = "2.14"; },
    f => { selected(f.index).explicitRequestVersions = ["2.13.7"]; },
    f => { selected(f.index).method = { value: "POST", status: "explicit" }; },
    f => { selected(f.index).id = "f".repeat(64); },
    f => { selected(f.index).sourcePath = "outside.html"; },
    f => { f.index.records = f.index.records.filter(r => r.id !== catalog[0].record.id); },
    f => { f.index.records.push(structuredClone(catalog[0].record)); },
    f => { const at = f.index.records.findIndex(r => r.id === catalog[0].record.id);
      const other = f.index.records.findIndex(r => r.id === catalog[1].record.id);
      [f.index.records[at], f.index.records[other]] = [f.index.records[other], f.index.records[at]]; },
  ]) {
    const f = { index: structuredClone(base.index), pages: new Map(base.pages) };
    mutate(f);
    assert.throws(() => reviewSelection(f.index, f.pages));
  }
});
test("unrelated index changes and other same-page IDs do not invalidate the exact ten-ID review", async () => {
  const { index, pages } = await fixture();
  const before = reviewSelection(index, pages);
  index.records.find(r => !pagePins.some(p => p.sourcePath === r.sourcePath)).bodySha256 = "unrelated";
  index.records.push({ ...structuredClone(catalog[0].record), id: "f".repeat(64) });
  assert.deepEqual(reviewSelection(index, pages), before);
});
test("portable owned temporary repository preserves frozen pins without full-index binding", async () => {
  const preferred = path.join(os.tmpdir(), "opencode");
  const temporaryRoot = await fs.stat(preferred).then(s => s.isDirectory() ? preferred : os.tmpdir()).catch(() => os.tmpdir());
  const child = await fs.mkdtemp(path.join(temporaryRoot, "pass44-record-forms-"));
  try {
    for (const relative of [indexPath, scriptPath, "new/scripts/review-legacy-dns-defaults.mjs", ...pagePins.map(p => p.sourcePath)]) {
      await fs.mkdir(path.dirname(path.join(child, relative)), { recursive: true });
      await fs.copyFile(path.join(root, relative), path.join(child, relative));
    }
    const output = await generate(child);
    assert.equal(output.records.length, 10);
    assert.equal(output.inputs.pages.length, 5);
    assert.equal(output.inputs.index.sha256, undefined);
  } finally {
    await fs.rm(child, { recursive: true, force: true });
  }
});
