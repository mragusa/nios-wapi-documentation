import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { catalog, pagePins, reviewSelection, generate, indexPath, priorPins, classifySourceForm, selectPages } from "./review-modern-read-examples-batch2.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
async function fixture() {
  const index = JSON.parse(await fs.readFile(path.join(root, indexPath)));
  const pages = new Map(await Promise.all(pagePins.map(async p =>
    [p.sourcePath, await fs.readFile(path.join(root, p.sourcePath))])));
  const priorLedgers = await Promise.all(priorPins.map(async p => JSON.parse(await fs.readFile(path.join(root, p.sourcePath)))));
  return { index, pages, priorLedgers };
}
test("closed 16 by 6 catalog binds actual source and keeps independent stages unknown", async () => {
  const { index, pages, priorLedgers } = await fixture();
  const result = reviewSelection(index, pages, priorLedgers);
  assert.deepEqual(result, reviewSelection(index, pages, priorLedgers));
  assert.equal(pagePins.length, 16);
  assert.equal(catalog.length, 96);
  assert.equal(new Set(catalog.map(r => r.id)).size, 96);
  assert.equal(result.stats.selected, 96);
  assert.deepEqual(Object.values(result.stats.forms), [16, 16, 16, 16, 16, 16]);
  assert.equal(result.stats.literalRequestVersionPresent, 64);
  assert.equal(result.stats.literalRequestVersionAbsent, 32);
  for (const r of result.records) {
    assert.equal(r.sourceVersion.value, null);
    assert.equal(r.form.status, "candidate-only");
    assert.deepEqual(r.validation, { syntax: "unknown", completeness: "unknown", runtime: "unknown",
      runnable: "not-established", wireMethod: "unknown", wireEffects: "unknown",
      sdkBehavior: "unknown", security: "unknown", humanApproval: "unknown", compatibility: "not-assessed" });
    assert.equal("body" in r, false);
    assert.equal("raw" in r, false);
  }
  const [curl, bash, python, , go] = result.records;
  assert.equal(curl.authoredFenceLanguage, bash.authoredFenceLanguage);
  assert.notEqual(curl.panelLanguage, bash.panelLanguage);
  assert.equal(curl.form.candidate, "curl-command");
  assert.equal(bash.form.candidate, "Bash-script");
  for (const r of [python, go]) {
    assert.deepEqual(r.explicitRequestVersions, []);
    assert.deepEqual(r.sdkVersionConfiguration, { authoredDefault: "2.13.7",
      environmentOverride: "WAPI_VERSION", effectiveWireVersion: "unknown" });
  }
});
test("source, body, locator, duplicate, missing, selection, label and order drift fail closed", async () => {
  const base = await fixture();
  const mutations = [
    (index, pages) => pages.set(pagePins[0].sourcePath, Buffer.concat([pages.get(pagePins[0].sourcePath), Buffer.from("\n")])),
    index => { index.records.find(r => r.id === catalog[0].id).bodySha256 = "0".repeat(64); },
    index => { index.records.find(r => r.id === catalog[0].id).fileSha256 = "0".repeat(64); },
    index => { index.records.find(r => r.id === catalog[0].id).locators.bodyStartByte++; },
    index => { index.records.find(r => r.id === catalog[0].id).locators.containerStartLine++; },
    index => index.records.push(structuredClone(catalog[0])),
    index => { index.records = index.records.filter(r => r.id !== catalog[0].id); },
    index => { index.records.find(r => r.id === catalog[0].id).id = "f".repeat(64); },
    index => { index.records.find(r => r.id === catalog[0].id).sourcePath = "outside.md"; },
    index => { index.records.find(r => r.id === catalog[0].id).language.authoredLabel = "curl"; },
    index => { const a = index.records.findIndex(r => r.id === catalog[0].id);
      [index.records[a], index.records[a + 1]] = [index.records[a + 1], index.records[a]]; },
    (index, pages) => pages.set(pagePins[0].sourcePath,
      Buffer.from(pages.get(pagePins[0].sourcePath).toString().replace(">cURL</button>", ">Bash</button>"))),
    (index, pages) => pages.set(pagePins[0].sourcePath,
      Buffer.from(pages.get(pagePins[0].sourcePath).toString().replace("response=$(curl", "response=$(other"))),
  ];
  for (const mutate of mutations) {
    const index = structuredClone(base.index), pages = new Map(base.pages), priorLedgers = base.priorLedgers;
    mutate(index, pages);
    assert.throws(() => reviewSelection(index, pages, priorLedgers));
  }
});
test("unrelated index changes do not invalidate scoped review", async () => {
  const { index, pages, priorLedgers } = await fixture();
  const before = reviewSelection(index, pages, priorLedgers);
  index.records.find(r => !pagePins.some(p => p.sourcePath === r.sourcePath)).bodySha256 = "unrelated";
  assert.deepEqual(reviewSelection(index, pages, priorLedgers), before);
});
test("portable owned temporary repository uses the same closed pins without full-index binding", async () => {
  const child = await fs.mkdtemp(path.join(os.tmpdir(), "pass50-modern-review-batch2-"));
  try {
    for (const relative of [indexPath, "new/scripts/review-modern-read-examples-batch2.mjs", ...priorPins.map(p => p.sourcePath), ...pagePins.map(p => p.sourcePath)]) {
      await fs.mkdir(path.dirname(path.join(child, relative)), { recursive: true });
      await fs.copyFile(path.join(root, relative), path.join(child, relative));
    }
    const result = await generate(child);
    assert.equal(result.records.length, 96);
    assert.equal(result.inputs.index.sha256, undefined);
    assert.equal(result.inputs.pages.length, 16);
  } finally {
    await fs.rm(child, { recursive: true, force: true });
  }
});
test("five prior ledgers join uniquely, exclude entire reviewed pages and reject overlap", async () => {
  const { index, pages, priorLedgers } = await fixture();
  const ids = priorLedgers.flatMap(j => (j.records ?? j.entries).map(r => r.id));
  assert.equal(ids.length, 142);
  assert.equal(new Set(ids).size, 142);
  assert.deepEqual(selectPages(index, priorLedgers), pagePins.map(p => p.sourcePath));
  assert.equal(catalog.some(r => ids.includes(r.id)), false);
  for (const mutate of [
    ledgers => ledgers[0].records.push({ id: catalog[0].id }),
    ledgers => { ledgers[0].records[0].id = "0".repeat(64); },
    ledgers => ledgers[0].records.push(ledgers[0].records[0]),
    ledgers => ledgers.pop(),
  ]) {
    const ledgers = structuredClone(priorLedgers);
    mutate(ledgers);
    assert.throws(() => reviewSelection(index, pages, ledgers));
  }
  const missing = structuredClone(index);
  missing.records = missing.records.filter(r => r.id !== ids[0]);
  assert.throws(() => reviewSelection(missing, pages, priorLedgers), /prior join/);
});
test("unknown source-form fixture cannot be promoted by language or familiar tokens", () => {
  const record = structuredClone(catalog[0]);
  assert.equal(classifySourceForm(record, record.bodySha256, "curl").status, "candidate-only");
  record.bodySha256 = "0".repeat(64);
  assert.deepEqual(classifySourceForm(record, record.bodySha256, "curl"),
    { candidate: null, status: "unknown", basis: "No exact closed source-form review applies" });
  assert.equal(classifySourceForm(catalog[0], catalog[0].bodySha256, "go").status, "unknown");
});
test("all selected metadata fields are exact original pins", async () => {
  const { index, pages, priorLedgers } = await fixture();
  for (const mutate of [
    r => r.headingPath.push("changed"),
    r => { r.sourceVersion.evidence = "changed"; },
    r => { r.explicitRequestVersions = []; },
    r => { r.versionFlags.endpointCompatibility = "changed"; },
    r => { r.objectContext.objectName = "changed"; },
    r => { r.locators.bodyEndLine++; },
  ]) {
    const changed = structuredClone(index);
    mutate(changed.records.find(r => r.id === catalog[0].id));
    assert.throws(() => reviewSelection(changed, pages, priorLedgers));
  }
});
