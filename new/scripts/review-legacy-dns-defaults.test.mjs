import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { catalog, generate, indexPath, reviewSelection, scriptPath, sourcePath, sourceSha256 } from "./review-legacy-dns-defaults.mjs";
import { hash } from "./inventory-active-search.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
async function fixture() {
  return { index: JSON.parse(await fs.readFile(path.join(root, indexPath))),
    page: await fs.readFile(path.join(root, sourcePath)) };
}
test("all 22 exact indexed field defaults bind the frozen page, bodies, locators and context", async () => {
  const { index, page } = await fixture();
  const result = reviewSelection(index, page);
  assert.equal(hash(page), sourceSha256);
  assert.equal(result.records.length, 22);
  assert.deepEqual(result.records.map(r => r.id), catalog.map(p => p.record.id));
  assert.deepEqual(result, reviewSelection(index, page));
  for (const r of result.records) {
    assert.equal(r.form, "property-default-illustration");
    assert.equal(r.role, "neither-request-nor-response");
    assert.equal(r.sourceVersion.value, "2.13.7");
    assert.equal(r.sourceVersion.status, "verified-banner");
    assert.deepEqual(r.explicitRequestVersions, []);
    assert.deepEqual(r.method, { value: null, status: "unknown" });
    assert.deepEqual(r.operationTarget, { value: null, status: "unknown" });
    assert.deepEqual(r.validation, { syntax: "unknown", completeness: "unknown", runtime: "unknown",
      runnable: "not-established", schema: "unknown", wireMethod: "unknown", wireEffects: "unknown",
      security: "unknown", humanApproval: "unknown", compatibility: "not-assessed" });
    assert.equal("body" in r, false);
    assert.equal("snippet" in r, false);
    assert.ok(r.context.startLine < r.locators.bodyStartLine);
    assert.equal(r.context.endLine, r.locators.bodyStartLine);
  }
  const rate = result.records.find(r => r.field === "response_rate_limiting");
  assert.equal(rate.role, "neither-request-nor-response");
});
test("repeated bodies retain distinct identities and all 22 reviews", async () => {
  const { index, page } = await fixture();
  const records = reviewSelection(index, page).records;
  assert.equal(new Set(records.map(r => r.id)).size, 22);
  assert.ok(new Set(records.map(r => r.bodySha256)).size < 22);
  assert.equal(records[0].bodySha256, records[1].bodySha256);
  assert.notEqual(records[0].id, records[1].id);
  assert.notEqual(records[0].context.sectionAnchor, records[1].context.sectionAnchor);
});
test("source, body, locator, field context, version, missing, duplicate and outside IDs fail closed", async () => {
  const base = await fixture();
  const selected = index => index.records.find(r => r.id === catalog[0].record.id);
  for (const mutate of [
    f => { f.page = Buffer.concat([f.page, Buffer.from("\n")]); },
    f => { const page = Buffer.from(f.page); page[catalog[0].record.locators.bodyStartByte] ^= 1; f.page = page; },
    f => { f.page = Buffer.from(f.page.toString().replace("The default value is:", "A request example is:")); },
    f => { f.page = Buffer.from(f.page.toString().replace('id="grid:dns.allow_query"', 'id="grid:dns.other_field"')); },
    f => { f.page = Buffer.from(f.page.toString().replaceAll("Infoblox WAPI 2.13.7 documentation", "Infoblox WAPI 2.14 documentation")); },
    f => { selected(f.index).bodySha256 = "f".repeat(64); },
    f => { selected(f.index).fileSha256 = "f".repeat(64); },
    f => { selected(f.index).locators.bodyStartByte++; },
    f => { selected(f.index).locators.bodyEndLine++; },
    f => { selected(f.index).locators.containerEndLine++; },
    f => { selected(f.index).headingPath[2] = "outsidefield"; },
    f => { selected(f.index).sourceVersion.value = "2.14"; },
    f => { selected(f.index).explicitRequestVersions = ["2.13.7"]; },
    f => { selected(f.index).method = { value: "POST", status: "explicit" }; },
    f => { selected(f.index).id = "f".repeat(64); },
    f => { selected(f.index).sourcePath = "outside.html"; },
    f => { f.index.records = f.index.records.filter(r => r.id !== catalog[0].record.id); },
    f => { f.index.records.push(structuredClone(catalog[0].record)); },
    f => { f.index.records.push({ ...structuredClone(catalog[0].record), id: "f".repeat(64) }); },
    f => { const at = f.index.records.findIndex(r => r.id === catalog[0].record.id);
      [f.index.records[at], f.index.records[at + 1]] = [f.index.records[at + 1], f.index.records[at]]; },
  ]) {
    const f = { index: structuredClone(base.index), page: base.page };
    mutate(f);
    assert.throws(() => reviewSelection(f.index, f.page));
  }
});
test("unrelated index drift does not invalidate the scoped ledger", async () => {
  const { index, page } = await fixture();
  const before = reviewSelection(index, page);
  index.records.find(r => r.sourcePath !== sourcePath).bodySha256 = "unrelated";
  assert.deepEqual(reviewSelection(index, page), before);
});
test("portable owned temporary repository keeps static trust pins and no full-index hash", async () => {
  const preferred = path.join(os.tmpdir(), "opencode");
  const temporaryRoot = await fs.stat(preferred).then(s => s.isDirectory() ? preferred : os.tmpdir()).catch(() => os.tmpdir());
  const child = await fs.mkdtemp(path.join(temporaryRoot, "pass43-dns-defaults-"));
  try {
    for (const relative of [indexPath, sourcePath, scriptPath]) {
      await fs.mkdir(path.dirname(path.join(child, relative)), { recursive: true });
      await fs.copyFile(path.join(root, relative), path.join(child, relative));
    }
    const output = await generate(child);
    assert.equal(output.records.length, 22);
    assert.equal(output.inputs.page.sha256, sourceSha256);
    assert.equal(output.inputs.index.sha256, undefined);
  } finally {
    await fs.rm(child, { recursive: true, force: true });
  }
});
