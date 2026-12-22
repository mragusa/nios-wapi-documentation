import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { buildPopulations, generate, identity, reviewUnion } from "./inventory-coverage-populations.mjs";
import { generate as generateDnsDefaults } from "./review-legacy-dns-defaults.mjs";
import { generate as generateRecordForms } from "./review-legacy-record-examples.mjs";

function fixture() {
  const record = { id: "old-id", sourcePath: "a", fileSha256: "file", bodySha256: "body",
    sourceVersion: { value: null }, sourcePopulation: "markdown", explicitRequestVersions: ["1.0"] };
  return {
    sources: { examples: { sha256: "index" }, objects: { sha256: "objects" } },
    data: {
      openapi: { info: { version: "2.13.7" }, paths: {
        "/thing": { post: { operationId: "dispatch", "x-wapi-functions": [
          { name: "run", inputFields: ["a"], outputFields: [], inputSchema: "#/a" },
        ] } },
        "/{object_reference}": { get: { operationId: "read", "x-wapi-supported-objects": ["thing"] },
          post: { "x-wapi-functions": [{ name: "run" }] } },
        "/": { get: {} },
      }, "x-wapi-source": { functionCount: 1, objectCount: 1 } },
      objects: [{ objectName: "thing", canCreate: false }],
      structures: { total: 1, structures: [{ name: "nested", fieldCount: 4 }] },
      search: { version: "2.13.7", stats: { generatedObjects: 1, eligibleFields: 1, fieldsByGroup: { fields: 1 } },
        source: { generatedObjects: { sha256: "objects" } }, objects: [{ name: "thing", groups: {
        fields: { fields: [{ id: "2.13.7:thing:fields:a", name: "a" }] },
      } }], gaps: [{ reason: "unparsed" }], exclusions: [] },
      examples: { records: [record], stats: { extractedBlocks: 1, blockPopulations: { markdown: 1 } }, scope: { excluded: [] } },
      ea: { stats: { selected: 1 }, inputs: { index: { sha256: "index" } }, records: [{ ...record }] },
      historical: { stats: { selectedBlocks: 0 }, baselineIndex: { sha256: "index" }, entries: [] },
      modern: { stats: { selected: 0 }, records: [] },
      gridDnsDefaults: { stats: { selected: 0 }, records: [] },
      recordForms: { stats: { selected: 0 }, records: [] },
      preview: { version: "2.14", commit: "a".repeat(40), categories: [{ category: "x", expectedObjects: ["thing"] }] },
      historicalSchema: { scope: { liveWapiVersion: "2.14", caseIds: [] },
        denominators: { blockedRootObjectNames: 16 } },
    },
  };
}
test("deterministic source-scoped contexts, POST functions, missing struct members and unknown eligibility", () => {
  const { data, sources } = fixture();
  const result = buildPopulations(data, sources);
  assert.deepEqual(result, buildPopulations(data, sources));
  const get = d => result.populations.find(p => p.dimension === d);
  assert.equal(get("path-method-entries").count, 4);
  assert.deepEqual(new Set(get("path-method-entries").records.map(r => r.context)), new Set(["generic", "reference", "collection"]));
  assert.equal(get("query-dispatched-functions").count, 1);
  assert.equal(get("function-field-entries").records[0].direction, "input");
  assert.equal(get("query-dispatched-functions").records[0].outputSchemaPointer, null);
  assert.equal(get("structures").records[0].memberIds, null);
  assert.equal(get("documented-object-field-entries").parseGapCount, 1);
  for (const p of result.populations) assert.equal(p.eligibleForValidationLevels.liveWrite, null);
  assert.equal(get("historical-schema-summary").count, null);
  assert.equal(get("preview-manifest-categories").version, "2.14");
});
test("version qualified keys cannot collide at delimiters", () => {
  assert.notEqual(identity("2.14", "a|b"), identity("2.14|a", "b"));
  assert.notEqual(identity("2.14", "thing"), identity("2.13.7", "thing"));
  const { data, sources } = fixture();
  data.search.version = "2.14";
  assert.throws(() => buildPopulations(data, sources), /version drift/);
});
test("fileop.creategcpuser repeated input user_name preserves occurrences without inventing members", () => {
  const { data, sources } = fixture();
  data.openapi.paths["/thing"].post["x-wapi-functions"] = [{
    name: "creategcpuser", inputFields: ["user_name", "user_name"], outputFields: [],
    inputSchema: "#/components/schemas/FileopCreategcpuserInput",
  }];
  data.openapi.paths["/fileop"] = data.openapi.paths["/thing"];
  delete data.openapi.paths["/thing"];
  const pop = buildPopulations(data, sources).populations.find(p => p.dimension === "function-field-entries");
  assert.equal(pop.declaredOccurrenceCount, 2);
  assert.equal(pop.uniqueQualifiedMemberCount, 1);
  assert.equal(pop.records.length, 1);
  assert.deepEqual(pop.sourceOccurrenceGaps[0], {
    functionId: identity("2.13.7", "fileop", "function", "creategcpuser", "collection-post"),
    object: "fileop", function: "creategcpuser", context: "collection-post", direction: "input",
    name: "user_name", schemaPointer: "#/components/schemas/FileopCreategcpuserInput",
    declaredOccurrenceCount: 2, uniqueQualifiedMemberCount: 1,
    reason: "source-declared-duplicate-member-occurrence; not repaired",
  });
});
test("review union supports zero and nonzero overlap without changing stage classifications", () => {
  const { data } = fixture();
  const run = () => reviewUnion(data.examples.records, data.ea, data.historical, data.modern, data.gridDnsDefaults, data.recordForms, "index");
  assert.equal(run().intersection, 0);
  data.historical.entries.push({ ...data.examples.records[0] });
  assert.equal(run().intersection, 1);
  assert.equal(run().union.size, 1);
  data.modern.records.push({ ...data.examples.records[0] });
  assert.equal(run().modern.size, 1);
  assert.deepEqual(run().intersections, { eaHistorical: 1, eaModern: 1, historicalModern: 1, allThree: 1,
    eaGridDnsDefaults: 0, historicalGridDnsDefaults: 0, modernGridDnsDefaults: 0, allFour: 0,
    eaRecordForms: 0, historicalRecordForms: 0, modernRecordForms: 0, gridDnsDefaultsRecordForms: 0, allFive: 0 });
  data.gridDnsDefaults.records.push({ ...data.examples.records[0] });
  assert.equal(run().gridDnsDefaults.size, 1);
  assert.equal(run().intersections.allFour, 1);
  assert.equal(run().intersections.eaGridDnsDefaults, 1);
  assert.equal(run().intersections.historicalGridDnsDefaults, 1);
  assert.equal(run().intersections.modernGridDnsDefaults, 1);
  data.recordForms.records.push({ ...data.examples.records[0] });
  assert.equal(run().recordForms.size, 1);
  assert.equal(run().union.size, 1);
  for (const key of ["eaRecordForms", "historicalRecordForms", "modernRecordForms", "gridDnsDefaultsRecordForms", "allFive"])
    assert.equal(run().intersections[key], 1);
});
test("five disjoint named ledgers retain independent booleans, counts and unknown eligibility", () => {
  const { data, sources } = fixture();
  const base = data.examples.records[0];
  const historical = { ...base, id: "historical", sourcePopulation: "legacy-html" };
  const modern = { ...base, id: "modern" };
  data.examples.records.push(historical, modern, { ...base, id: "not-listed" });
  data.examples.stats = { extractedBlocks: 4, blockPopulations: { markdown: 3, "legacy-html": 1 } };
  data.historical.entries = [historical];
  data.historical.stats.selectedBlocks = 1;
  data.modern.records = [modern];
  data.modern.stats.selected = 1;
  const pop = buildPopulations(data, sources).populations.find(p => p.dimension === "documentation-examples");
  assert.equal(pop.sourceReviewCounts.ea, 1);
  assert.equal(pop.sourceReviewCounts.historical, 1);
  assert.equal(pop.sourceReviewCounts.modern, 1);
  assert.equal(pop.sourceReviewCounts.hasAnySourceReview, 3);
  assert.deepEqual(pop.sourceReviewCounts.intersections,
    { eaHistorical: 0, eaModern: 0, historicalModern: 0, allThree: 0,
      eaGridDnsDefaults: 0, historicalGridDnsDefaults: 0, modernGridDnsDefaults: 0, allFour: 0,
      eaRecordForms: 0, historicalRecordForms: 0, modernRecordForms: 0, gridDnsDefaultsRecordForms: 0, allFive: 0 });
  assert.deepEqual(pop.sourceReviewCounts.unionByPopulation, { markdown: 2, "legacy-html": 1 });
  assert.deepEqual(pop.sourceReviewCounts.notInListedReviewsByPopulation, { markdown: 1 });
  const r = pop.records.find(r => r.originalId === "modern");
  assert.equal(r.modernFormSourceReview, true);
  assert.equal(r.eaFormSourceReview, false);
  assert.equal(r.historicalContextSourceReview, false);
  assert.equal(pop.globallyUnreviewedCount, null);
  assert.equal(pop.eligibleForValidationLevels.runnable, null);
  assert.equal(pop.reviewIsSemanticValidationOrRunnable, false);
  const defaults = { ...base, id: "grid-default", sourcePopulation: "legacy-html" };
  data.examples.records.push(defaults);
  data.examples.stats.extractedBlocks++;
  data.examples.stats.blockPopulations["legacy-html"]++;
  data.gridDnsDefaults.records = [defaults];
  data.gridDnsDefaults.stats.selected = 1;
  const four = buildPopulations(data, sources).populations.find(p => p.dimension === "documentation-examples");
  assert.equal(four.sourceReviewCounts.hasAnySourceReview, 4);
  assert.equal(four.sourceReviewCounts.modern, 1);
  assert.equal(four.sourceReviewCounts.gridDnsDefaults, 1);
  const d = four.records.find(r => r.originalId === "grid-default");
  assert.equal(d.gridDnsDefaultsSourceReview, true);
  assert.equal(d.modernFormSourceReview, false);
  assert.equal(d.eaFormSourceReview, false);
  assert.equal(d.historicalContextSourceReview, false);
  assert.equal(four.eligibleForValidationLevels.runnable, null);
  const record = { ...base, id: "record-form", sourcePopulation: "legacy-html" };
  data.examples.records.push(record);
  data.examples.stats.extractedBlocks++;
  data.examples.stats.blockPopulations["legacy-html"]++;
  data.recordForms.records = [record];
  data.recordForms.stats.selected = 1;
  const five = buildPopulations(data, sources).populations.find(p => p.dimension === "documentation-examples");
  assert.equal(five.sourceReviewCounts.hasAnySourceReview, 5);
  for (const name of ["ea", "historical", "modern", "gridDnsDefaults", "recordForms"])
    assert.equal(five.sourceReviewCounts[name], 1);
  assert.ok(Object.values(five.sourceReviewCounts.intersections).every(n => n === 0));
  const e = five.records.find(r => r.originalId === "record-form");
  assert.equal(e.recordFormsSourceReview, true);
  for (const flag of ["eaFormSourceReview", "historicalContextSourceReview", "modernFormSourceReview", "gridDnsDefaultsSourceReview"])
    assert.equal(e[flag], false);
  assert.equal(five.globallyUnreviewedCount, null);
  assert.equal(five.eligibleForValidationLevels.runnable, null);
});
test("real four-ledger integration retains all 96 modern reviews and the exact 132 union", async () => {
  const defaults = await generateDnsDefaults();
  const result = await generate(relative => relative === "new/sources/legacy-dns-default-review.json"
    ? Buffer.from(JSON.stringify(defaults))
    : relative === "new/sources/legacy-record-example-review.json" ? Buffer.from(JSON.stringify({ stats: { selected: 0 }, records: [] }))
      : fs.readFile(new URL("../../" + relative, import.meta.url)));
  const pop = result.populations.find(p => p.dimension === "documentation-examples");
  const c = pop.sourceReviewCounts;
  assert.equal(c.ea, 7);
  assert.equal(c.historical, 7);
  assert.equal(c.modern, 96);
  assert.equal(c.gridDnsDefaults, 22);
  assert.equal(c.hasAnySourceReview, 132);
  assert.deepEqual(c.unionByPopulation, { markdown: 97, "legacy-html": 35 });
  assert.deepEqual(c.notInListedReviewsByPopulation, { markdown: 16341, "legacy-html": 459 });
  assert.ok(Object.values(c.intersections).every(n => n === 0));
  assert.equal(pop.records.filter(r => r.modernFormSourceReview).length, 96);
  assert.equal(pop.records.filter(r => r.gridDnsDefaultsSourceReview).length, 22);
  assert.equal(pop.globallyUnreviewedCount, null);
  assert.equal(pop.reviewIsSemanticValidationOrRunnable, false);
});
test("real five-ledger integration retains 7/7/96/22 plus ten record forms and exact 142 union", async () => {
  const recordForms = await generateRecordForms();
  const result = await generate(relative => relative === "new/sources/legacy-record-example-review.json"
    ? Buffer.from(JSON.stringify(recordForms)) : fs.readFile(new URL("../../" + relative, import.meta.url)));
  const pop = result.populations.find(p => p.dimension === "documentation-examples");
  const c = pop.sourceReviewCounts;
  for (const [name, count] of Object.entries({ ea: 7, historical: 7, modern: 96, gridDnsDefaults: 22, recordForms: 10 }))
    assert.equal(c[name], count);
  assert.equal(c.hasAnySourceReview, 142);
  assert.deepEqual(c.unionByPopulation, { markdown: 97, "legacy-html": 45 });
  assert.deepEqual(c.notInListedReviewsByPopulation, { markdown: 16341, "legacy-html": 449 });
  assert.ok(Object.values(c.intersections).every(n => n === 0));
  assert.equal(pop.records.filter(r => r.modernFormSourceReview).length, 96);
  assert.equal(pop.records.filter(r => r.gridDnsDefaultsSourceReview).length, 22);
  assert.equal(pop.records.filter(r => r.recordFormsSourceReview).length, 10);
  assert.deepEqual(recordForms.stats.forms, { "insertion-object-function-fragment": 6, "property-default-illustration": 4 });
  assert.equal(pop.globallyUnreviewedCount, null);
  assert.equal(pop.eligibleForValidationLevels.runnable, null);
});
test("duplicate IDs, missing IDs and hash drift fail closed", () => {
  for (const mutation of [
    d => d.examples.records.push({ ...d.examples.records[0] }),
    d => { d.ea.records[0].id = "missing"; },
    d => { d.ea.records[0].fileSha256 = "drift"; },
    d => { d.ea.inputs.index.sha256 = "drift"; },
    d => d.ea.records.push({ ...d.ea.records[0] }),
    d => { d.modern.records = [{ ...d.examples.records[0], sourcePath: "drift" }]; d.modern.stats.selected = 1; },
    d => { d.modern.records = [{ ...d.examples.records[0], bodySha256: "drift" }]; d.modern.stats.selected = 1; },
    d => { d.modern.records = [{ ...d.examples.records[0], id: "missing" }]; d.modern.stats.selected = 1; },
    d => { d.modern.records = [d.examples.records[0], d.examples.records[0]]; d.modern.stats.selected = 2; },
    d => { delete d.modern; },
    d => { delete d.modern.records; },
    d => { delete d.gridDnsDefaults; },
    d => { delete d.gridDnsDefaults.records; },
    d => { delete d.recordForms; },
    d => { delete d.recordForms.records; },
    d => { d.recordForms.records = [{ ...d.examples.records[0], fileSha256: "drift" }]; d.recordForms.stats.selected = 1; },
    d => { d.recordForms.records = [{ ...d.examples.records[0], bodySha256: "drift" }]; d.recordForms.stats.selected = 1; },
    d => { d.recordForms.records = [{ ...d.examples.records[0], sourcePath: "drift" }]; d.recordForms.stats.selected = 1; },
    d => { d.recordForms.records = [{ ...d.examples.records[0], id: "missing" }]; d.recordForms.stats.selected = 1; },
    d => { d.recordForms.records = [d.examples.records[0], d.examples.records[0]]; d.recordForms.stats.selected = 2; },
    d => { d.gridDnsDefaults.records = [{ ...d.examples.records[0], fileSha256: "drift" }]; d.gridDnsDefaults.stats.selected = 1; },
    d => { d.gridDnsDefaults.records = [{ ...d.examples.records[0], bodySha256: "drift" }]; d.gridDnsDefaults.stats.selected = 1; },
    d => { d.gridDnsDefaults.records = [{ ...d.examples.records[0], sourcePath: "drift" }]; d.gridDnsDefaults.stats.selected = 1; },
    d => { d.gridDnsDefaults.records = [{ ...d.examples.records[0], id: "missing" }]; d.gridDnsDefaults.stats.selected = 1; },
    d => { d.gridDnsDefaults.records = [d.examples.records[0], d.examples.records[0]]; d.gridDnsDefaults.stats.selected = 2; },
    d => d.objects.push({ ...d.objects[0] }),
    d => { d.search.objects[0].groups.fields.fields[0].id = "wrong"; },
  ]) {
    const { data, sources } = fixture();
    mutation(data);
    assert.throws(() => buildPopulations(data, sources));
  }
});
test("declared totals, exact sets, version and upstream bindings fail closed", () => {
  for (const mutate of [
    d => { d.openapi["x-wapi-source"].objectCount = 2; },
    d => { d.search.stats.generatedObjects = 2; },
    d => { d.search.objects[0].name = "different"; },
    d => { d.search.stats.eligibleFields = 2; },
    d => { d.search.stats.fieldsByGroup.fields = 2; },
    d => { d.structures.total = 2; },
    d => { d.structures.structures[0].fieldCount = -1; },
    d => { d.examples.stats.extractedBlocks = 2; },
    d => { d.examples.stats.blockPopulations.markdown = 2; },
    d => { d.ea.stats.selected = 2; },
    d => { d.historical.stats.selectedBlocks = 2; },
    d => { d.modern.stats.selected = 2; },
    d => { d.gridDnsDefaults.stats.selected = 2; },
    d => { d.recordForms.stats.selected = 2; },
    d => { d.search.source.generatedObjects.sha256 = "stale"; },
    d => { delete d.search.stats; },
    d => { d.historicalSchema.scope.liveWapiVersion = "2.13.7"; },
    d => { delete d.preview.commit; },
    d => { d.openapi.paths["/thing"].post["x-wapi-functions"].push(
      { ...d.openapi.paths["/thing"].post["x-wapi-functions"][0] }); },
  ]) {
    const { data, sources } = fixture();
    mutate(data);
    assert.throws(() => buildPopulations(data, sources));
  }
});
test("missing declared member lists remain unknown and review union is scoped", () => {
  const { data, sources } = fixture();
  delete data.openapi.paths["/thing"].post["x-wapi-functions"][0].inputFields;
  const result = buildPopulations(data, sources);
  const fields = result.populations.find(p => p.dimension === "function-field-entries");
  assert.equal(fields.declaredOccurrenceCount, null);
  assert.equal(fields.completeMemberPopulation, false);
  assert.equal(fields.missingMemberLists.length, 1);
  const examples = result.populations.find(p => p.dimension === "documentation-examples");
  assert.match(examples.reviewUnionScope, /not all repository reviews/);
  assert.deepEqual(examples.sourceReviewCounts.unionByPopulation, { markdown: 1 });
  assert.deepEqual(examples.sourceReviewCounts.notInListedReviewsByPopulation, {});
  assert.equal(examples.globallyUnreviewedCount, null);
});
