import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  generate, reviewSelection, closedCatalog, fieldReviewBasis, verifyRange,
  metadataPath, indexPath,
} from "./review-batch2-go-source-semantics.mjs";
import { serialize } from "./inventory-documentation-examples.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const load = relative => fs.readFile(path.join(root, relative));
let fixturePromise;
const fixture = () => fixturePromise ??= (async () => ({
  index: JSON.parse(await load(indexPath)),
  review: JSON.parse(await load("new/sources/modern-read-example-review-batch2.json")),
  metadata: JSON.parse(await load(metadataPath)),
  pages: new Map(await Promise.all(closedCatalog.map(async p => [p.record.sourcePath, await load(p.record.sourcePath)]))),
  preserved: new Map(await Promise.all(closedCatalog.map(async p => [p.preserved.sourcePath, await load(p.preserved.sourcePath)]))),
  old: JSON.parse(await load("new/sources/modern-read-example-review.json")),
  capture: JSON.parse(await load("new/sources/go-sdk-batch2-request-capture.json")),
}))();
const evaluate = f => reviewSelection(f.index, f.review, f.metadata, f.pages, f.preserved, f.old, f.capture);
const cloneFixture = base => {
  const f = structuredClone(base);
  for (const map of [f.pages, f.preserved]) for (const [p, b] of map) map.set(p, Buffer.from(b));
  return f;
};

test("16 exact existing-ID joins, 44 literal anchored fields and modern-only GET claims remain bounded", async () => {
  const f = await fixture();
  const records = evaluate(f);
  assert.equal(records.length, 16);
  assert.equal(records.reduce((n, r) => n + r.returnFields.length, 0), 44);
  assert.deepEqual(records.map(r => r.id), closedCatalog.map(p => p.record.id));
  assert.equal(new Set(records.map(r => r.id)).size, 16);
  assert.equal(records.some(r => f.old.records.some(old => old.id === r.id)), false);
  for (const r of records) {
    assert.equal(r.objectIdentifier.status, "exact-canonical-objectName-match");
    assert.equal(r.authoredIntent.objectType, r.canonical.objectName);
    assert.equal(r.collectionGET.status, "documented-on-modern-page-only");
    assert.equal(r.collectionGET.preservedMethodProof, "not-assessed");
    assert.equal(r.modernSourceVersion.status, "unknown");
    assert.equal(r.preservedSourceVersion.value, "2.13.7");
    assert.deepEqual(r.explicitRequestVersions, []);
    assert.equal(r.sdkVersionConfiguration.effectiveWireVersion, "unknown");
    assert.equal(r.authoredIntent.maxResults, "25");
    assert.equal(r.independentStages.fieldReadability, "unknown");
    assert.equal(r.independentStages.runnable, "not-established");
    for (const field of r.returnFields) {
      assert.equal(field.status, "exact-anchored-definition-presence");
      assert.equal(field.readability, "unknown");
      assert.equal(field.type, "unknown");
      assert.equal(field.locators.startLine, field.locators.endLine);
    }
  }
  assert.equal(records[0].authoredIntent.objectType, "ad_auth_service");
  assert.equal(records[0].canonical.slug, "ad-auth-service");
  assert.equal(records.filter(r => r.indirectSDKStage.status === "separate-historical-single-candidate-stage").length, 1);
  assert.equal(records.filter(r => r.indirectSDKStage.status === "not-established").length, 15);
});

test("index, canonical metadata, body and locator changes fail closed; slug normalization cannot create joins", async () => {
  const base = await fixture();
  for (const mutate of [
    f => { f.index.records.find(r => r.id === closedCatalog[0].record.id).bodySha256 = "0".repeat(64); },
    f => { f.index.records.find(r => r.id === closedCatalog[0].record.id).locators.bodyStartByte++; },
    f => { f.index.records.find(r => r.id === closedCatalog[0].record.id).locators.bodyEndLine++; },
    f => { f.index.records.find(r => r.id === closedCatalog[0].record.id).headingPath = ["changed"]; },
    f => { f.index.records = f.index.records.filter(r => r.id !== closedCatalog[0].record.id); },
    f => f.index.records.push(structuredClone(closedCatalog[0].record)),
    f => { f.metadata.find(o => o.objectName === "ad_auth_service").objectName = "ad-auth-service"; },
    f => { f.metadata.find(o => o.objectName === "ad_auth_service").sourcePath = "objects/ad-auth-service.html"; },
    f => { f.metadata.find(o => o.objectName === "ad_auth_service").slug = "ad_auth_service"; },
    f => f.metadata.push(structuredClone(f.metadata.find(o => o.objectName === "ad_auth_service"))),
    f => { f.review.records.find(r => r.id === closedCatalog[0].record.id).sdkVersionConfiguration.authoredDefault = "changed"; },
    f => { f.review.records = f.review.records.filter(r => r.id !== closedCatalog[0].record.id); },
  ]) {
    const f = cloneFixture(base); mutate(f);
    assert.throws(() => evaluate(f), /renewed review required/);
  }
});

test("preserved/source page and field/route anchor ranges are hash/byte/line bound", async () => {
  const base = await fixture();
  for (const key of ["pages", "preserved"]) {
    const f = cloneFixture(base), first = [...f[key].keys()][0];
    f[key].set(first, Buffer.concat([Buffer.from(f[key].get(first)), Buffer.from("\n")]));
    assert.throws(() => evaluate(f), /page hash/);
  }
  const pin = closedCatalog[0], field = pin.fields[0];
  const literal = `<dt class="sig sig-object wapi" id="${field.anchorID}">`;
  assert.doesNotThrow(() => verifyRange(base.preserved.get(pin.preserved.sourcePath), field, literal));
  for (const mutate of [
    p => { p.locators.startByte++; }, p => { p.locators.endByte--; },
    p => { p.locators.startLine++; }, p => { p.sha256 = "0".repeat(64); },
  ]) {
    const changed = structuredClone(field); mutate(changed);
    assert.throws(() => verifyRange(base.preserved.get(pin.preserved.sourcePath), changed, literal));
  }
  assert.throws(() => verifyRange(base.pages.get(pin.record.sourcePath), pin.modernRoute, "| GET | wrong |"));
});

test("absent or unreviewed field/record fixtures remain explicitly unknown, never readable by inference", () => {
  const known = closedCatalog[0].record;
  assert.equal(fieldReviewBasis(known, "name").status, "exact-anchored-definition-presence");
  const unknown = { status: "unknown", anchorID: null, basis: "no-closed-review-basis",
    readability: "unknown", type: "unknown" };
  assert.deepEqual(fieldReviewBasis(known, "unmapped_field"), unknown);
  assert.deepEqual(fieldReviewBasis({ ...known, id: "0".repeat(64) }, "name"), unknown);
});

test("generation is deterministic metadata-only, pinned helper/review/metadata drift rejects without refresh", async () => {
  const actual = await generate();
  assert.equal(serialize(actual), serialize(await generate()));
  assert.deepEqual(actual.stats, { candidates: 16, authoredReturnFieldEntries: 44 });
  const serialized = serialize(actual);
  for (const forbidden of ["package main", "func main()", "defer conn.Logout()", "wapiObject struct"])
    assert.equal(serialized.includes(forbidden), false);
  for (const sourcePath of [metadataPath, "new/sources/modern-read-example-review-batch2.json",
    "new/scripts/review-modern-read-examples-batch2.mjs", closedCatalog[0].preserved.sourcePath]) {
    await assert.rejects(generate(root, { read: async p => {
      const b = await fs.readFile(p);
      return p === path.join(root, sourcePath) ? Buffer.concat([b, Buffer.from("\n")]) : b;
    } }), /renewed review required/);
  }
});
