import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { catalog, pagePins, reviewSelection, generate, indexPath } from "./review-modern-read-examples.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
async function fixture() {
  const index = JSON.parse(await fs.readFile(path.join(root, indexPath)));
  const pages = new Map(await Promise.all(pagePins.map(async p =>
    [p.sourcePath, await fs.readFile(path.join(root, p.sourcePath))])));
  return { index, pages };
}
test("closed 16 by 6 catalog binds actual source and keeps independent stages unknown", async () => {
  const { index, pages } = await fixture();
  const result = reviewSelection(index, pages);
  assert.deepEqual(result, reviewSelection(index, pages));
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
    const index = structuredClone(base.index), pages = new Map(base.pages);
    mutate(index, pages);
    assert.throws(() => reviewSelection(index, pages));
  }
});
test("unrelated index changes do not invalidate scoped review", async () => {
  const { index, pages } = await fixture();
  const before = reviewSelection(index, pages);
  index.records.find(r => !pagePins.some(p => p.sourcePath === r.sourcePath)).bodySha256 = "unrelated";
  assert.deepEqual(reviewSelection(index, pages), before);
});
test("portable owned temporary repository uses the same closed pins without full-index binding", async () => {
  const child = await fs.mkdtemp(path.join(os.tmpdir(), "pass42-modern-review-"));
  try {
    for (const relative of [indexPath, "new/scripts/review-modern-read-examples.mjs", ...pagePins.map(p => p.sourcePath)]) {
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
