import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { bindSelection } from "./validate-modern-read-syntax.mjs";
import { catalog, parseLiteralUrl, recognizeTemplate, renderTemplate, reviewContracts, verifyPairs } from "./review-shell-read-contracts.mjs";

let fixturePromise;
function fixture() {
  return fixturePromise ??= (async () => ({
    bound: await bindSelection(),
    index: JSON.parse(await fs.readFile(new URL("../sources/documentation-example-inventory.json", import.meta.url))),
    objects: JSON.parse(await fs.readFile(new URL("../src/data/objects.json", import.meta.url))),
  }))();
}
test("real 32-ID cohort has two complete closed templates and 16 exact source-construction pairs, not wire parity", async () => {
  const { bound, index, objects } = await fixture();
  const result = reviewContracts(bound, index, objects);
  assert.deepEqual(result, reviewContracts(bound, index, objects));
  assert.equal(result.records.length, 32);
  assert.equal(result.pairs.length, 16);
  assert.equal(new Set(result.records.map(r => r.id)).size, 32);
  assert.deepEqual(result.records.map(r => r.id), catalog.map(p => p.record.id));
  assert.deepEqual(result.stats.languages, { curl: 16, bash: 16 });
  assert.equal(result.stats.sourceReviewUnionChanged, false);
  for (const r of result.records) {
    assert.equal(r.sourceVersion.value, null);
    assert.equal(r.sourceVersion.status, "unknown");
    assert.deepEqual(r.explicitRequestVersions, ["2.13.7"]);
    assert.equal(r.contract.authoredMethodIntent.value, "GET");
    assert.equal(r.contract.explicitMethodOption, null);
    assert.equal(r.contract.wireMethod, "unknown");
    assert.deepEqual(r.contract.requiredVariables.map(v => v.name), ["WAPI_HOST", "WAPI_USERNAME", "WAPI_PASSWORD"]);
    assert.deepEqual(r.contract.authoredCliOptions.map(o => o.token), ["--fail-with-body", "--show-error", "--silent", "--user", "--header"]);
    assert.equal(r.contract.url.authoredVersionEnvironmentOverride, null);
    assert.equal(r.objectTarget.operationTarget, "unknown");
    assert.equal(r.objectTarget.schemaFieldValidity, "unknown");
    assert.deepEqual(r.independentStages, { syntax: "not-assessed-by-this-stage", completeness: "unknown", mockEligibility: "unknown",
      runnable: "not-established", schema: "unknown", runtime: "unknown", wireMethod: "unknown", wireEffects: "unknown",
      security: "unknown", humanApproval: "unknown", compatibility: "unknown" });
    assert.equal("body" in r, false);
  }
  assert.ok(result.pairs.every(p => p.sourceConstructionEquivalent === true && p.wireParity === "unknown"));
});
test("host curl/Bash URLs match with ipv4addrs,ipv6addrs,name,view after exactly one decoding pass", async () => {
  const { bound, index, objects } = await fixture();
  const host = reviewContracts(bound, index, objects).records.filter(r => r.objectTarget.objectName === "record:host");
  assert.equal(host.length, 2);
  assert.equal(host[0].contract.url.literalUrl, host[1].contract.url.literalUrl);
  for (const r of host) {
    assert.deepEqual(r.contract.url.returnFieldsSourceNames, ["ipv4addrs", "ipv6addrs", "name", "view"]);
    assert.deepEqual(r.contract.url.decodedOrderedQuery,
      [["_return_fields", "ipv4addrs,ipv6addrs,name,view"], ["_max_results", "25"]]);
  }
  const url = host[0].contract.url.literalUrl;
  for (const changed of [
    url.replace("%2C", "%252C"),
    url.replace("%2C", ","),
    url.replace("?_return_fields=", "?_max_results=25&_return_fields=").replace("&_max_results=25", ""),
    url + "&_max_results=25",
    url.replace("${WAPI_HOST}", "${OTHER_HOST}"),
    url.replace("2.13.7", "${WAPI_VERSION}"),
    url.replace("https://", "http://"),
  ]) assert.throws(() => parseLiteralUrl(changed));
});
test("closed templates reject unsafe additions, arbitrary expressions, redirects, flags, guards and language confusion", () => {
  const url = catalog[0].literalUrl;
  for (const language of ["curl", "bash"]) {
    const body = renderTemplate(language, url);
    assert.doesNotThrow(() => recognizeTemplate(language, body, url));
    for (const changed of [
      body + "extra-command\n",
      body + "> output.json\n",
      body.replace("--silent", "--silent -k"),
      body.replace("--silent", "--silent --request POST"),
      body.replace("--silent", "--silent --data payload"),
      body.replace("${WAPI_HOST:?Set WAPI_HOST}", "${WAPI_HOST:-fallback}"),
      body.replace("${WAPI_USERNAME}:${WAPI_PASSWORD}", "${WAPI_USERNAME}:$(other-command)"),
      body.replace(url, url + "$(other-command)"),
      body.replace(url, url.replace("2.13.7", "${WAPI_VERSION}")),
      body.replace("# Search the collection endpoint", "# Different source explanation"),
    ].filter(changed => changed !== body)) assert.throws(() => recognizeTemplate(language, changed, url));
  }
  assert.throws(() => recognizeTemplate("bash", renderTemplate("curl", url), url));
  assert.throws(() => recognizeTemplate("python", "", url));
});
test("missing/duplicate/outside IDs and frozen source/body/locator/index/object/version drift fail closed", async () => {
  const base = await fixture();
  const selected = f => f.bound.records.find(r => r.id === catalog[0].record.id);
  for (const mutate of [
    f => f.bound.records.pop(),
    f => { f.bound.records[1] = f.bound.records[0]; },
    f => { selected(f).id = "f".repeat(64); },
    f => { selected(f).sourcePath = "outside.md"; },
    f => { selected(f).fileSha256 = "f".repeat(64); },
    f => { selected(f).bodySha256 = "f".repeat(64); },
    f => { selected(f).locators.bodyStartByte++; },
    f => { selected(f).body += "extra-command\n"; },
    f => { selected(f).panelLanguage = "python"; },
    f => { selected(f).sourceVersion.value = "2.13.7"; },
    f => { selected(f).explicitRequestVersions = []; },
    f => { f.index.records.push(f.index.records[0]); },
    f => { f.index.records.find(r => r.id === catalog[0].record.id).objectContext.objectName = "record:other"; },
    f => { f.index.records.find(r => r.id === catalog[0].record.id).bodySha256 = "f".repeat(64); },
    f => { f.objects = f.objects.filter(o => o.slug !== catalog[0].objectMetadata.slug); },
    f => { f.objects.find(o => o.slug === catalog[0].objectMetadata.slug).objectName = "record:other"; },
  ]) {
    const f = structuredClone(base);
    mutate(f);
    assert.throws(() => reviewContracts(f.bound, f.index, f.objects));
  }
});
test("pair mismatches fail rather than becoming a defect claim, and unrelated metadata does not invalidate scope", async () => {
  const base = await fixture();
  const result = reviewContracts(base.bound, base.index, base.objects);
  const mismatch = structuredClone(result.records);
  mismatch[1].contract.url.literalUrl = mismatch[1].contract.url.literalUrl.replace("_max_results=25", "_max_results=26");
  assert.throws(() => verifyPairs(mismatch), /pair mismatch/);
  const query = structuredClone(result.records);
  query[1].contract.url.decodedOrderedQuery.reverse();
  assert.throws(() => verifyPairs(query), /pair mismatch/);
  const changed = structuredClone(base);
  changed.index.records.find(r => !catalog.some(p => p.record.id === r.id)).bodySha256 = "unrelated";
  changed.objects.find(o => !catalog.some(p => p.objectMetadata.slug === o.slug)).description = "unrelated";
  assert.deepEqual(reviewContracts(changed.bound, changed.index, changed.objects), result);
});
