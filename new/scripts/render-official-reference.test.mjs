import test from "node:test";
import assert from "node:assert/strict";
import { indexDocument } from "./official-wapi-source.mjs";
import { renderReference, escapeText, regexEvidence, slug, validateClaimLedger } from "./render-official-reference.mjs";
import fs from "node:fs/promises";

function fixture(description = "A regex pattern", required) {
  const document = { paths: { "/record:test": {
    get: { description: "<script>[unsafe](javascript:x)</script>", parameters: [
      { name: "name", in: "query", description, schema: { type: "string", pattern: ".*" } }
    ], responses: { 200: { description: "response envelope", content: { "application/json": {
      schema: { properties: { result: { type: "array", items: { $ref: "#/components/schemas/Value" } } } }
    } } } } },
    post: { requestBody: { content: { "application/json": { schema: {
      oneOf: [{ properties: { flag: { type: "boolean", default: false } }, ...(required ? { required } : {}) },
        { required: [], properties: { flag: { readOnly: true, default: null }, zero: { default: 0 } } }]
    } } } }, responses: {} }
  } }, components: { schemas: { Value: { description: "Object text", properties: { use_flag: { description: "A flag" } } } } } };
  return { document, index: indexDocument(document, "fixture"), lock: { category: "fixture", url: "https://example.invalid/source.json" } };
}

test("variants, defaults, unknown required and response contexts stay separate", () => {
  const { pages, coverage } = renderReference([fixture()]);
  const text = pages.get("record-test.md");
  assert.match(text, /oneOf variant 1 &#40;independent&#41;/);
  assert.match(text, /Required: Not specified; readOnly: Not specified; default: false/);
  assert.match(text, /Required: false; readOnly: true; default: null/);
  assert.match(text, /default: 0/);
  assert.match(text, /Response 200: application\/json.result/);
  assert.match(text, /Unknown: target collection/);
  assert.doesNotMatch(text, /<script>|javascript:x\)/);
  assert.equal(coverage.gleanReviewed, 0);
  assert.equal(coverage.sourceDescribed + coverage.missingDescriptions, coverage.fieldOccurrences);
});

test("only explicit target query modifier evidence enables conditional text templates", () => {
  const source = fixture("The ~ modifier supports regular expression matching only for Unicode names, not CIDR.");
  const result = renderReference([source]);
  assert.match(result.pages.get("record-test.md"), /Unicode names, not CIDR/);
  assert.match(result.pages.get("record-test.md"), /wapi\/v2.14/);
  assert.equal(result.coverage.regexStates.conditional, 1);
  assert.equal(regexEvidence(fixture("Regex is not supported with the ~ modifier").index.operations)[0].state, "unsupported");
  assert.equal(regexEvidence(fixture().index.operations).length, 0);
});

test("source claims remain exact targets, not occurrence or use-flag review", async () => {
  const ledger = JSON.parse(await fs.readFile(new URL("../sources/nios-9.1-operational-claims.json", import.meta.url), "utf8"));
  const unrelated = renderReference([fixture()], ledger);
  assert.equal(unrelated.coverage.gleanReviewedClaims, 0);
  assert.doesNotMatch(unrelated.pages.get("record-test.md"), /TTL controls/);
  const source = fixture();
  source.document.paths["/record:a"] = source.document.paths["/record:test"];
  source.index = indexDocument(source.document, "fixture");
  const result = renderReference([source], ledger);
  assert.equal(result.coverage.gleanReviewedClaims, 3);
  assert.equal(result.coverage.gleanReviewedFieldTargets, 1);
  assert.equal(result.coverage.gleanReviewed, 0);
  const page = result.pages.get("record-a.md");
  assert.match(page, /layout: layouts\/page.njk/);
  assert.match(page, /TTL controls/);
  assert.match(page, /2\^31-1 seconds/);
  assert.match(page, /not human approval or live validation/);
  assert.match(page, /default: Not specified/);
  assert.doesNotMatch(page, /A DNS object can inherit the same/);
  const bad = structuredClone(ledger);
  bad.claims[0].sourceIds = ["missing"];
  assert.throws(() => validateClaimLedger(bad));
  bad.claims[0].sourceIds = ["ttl-nios91"];
  bad.scope.wapi = "2.13.7";
  assert.throws(() => validateClaimLedger(bad));
});

test("regex condition is not blanket unsupported; unrelated negatives stay unknown", () => {
  assert.equal(regexEvidence(fixture("Use the ~ modifier for regex; invalid regex is not supported for Unicode names.").index.operations)[0].state, "conditional");
  assert.equal(regexEvidence(fixture("Paging is not supported; field has a pattern.").index.operations).length, 0);
  assert.equal(regexEvidence(fixture("The ~ modifier supports regular expression matching.").index.operations)[0].state, "supported");
});

test("actual Unicode exclusion is conditional without positive operator evidence", () => {
  const source = fixture("Regular expression search is not supported for unicode values.");
  const evidence = regexEvidence(source.index.operations)[0];
  assert.equal(evidence.state, "conditional");
  assert.equal(evidence.disallowedScope, "for unicode values");
  assert.equal(evidence.executable, false);
  const page = renderReference([source]).pages.get("record-test.md");
  assert.doesNotMatch(page, /https:\/\/&#123;grid|encoded-pattern/);
  assert.match(page, /not a global prohibition/);
  assert.equal(regexEvidence(fixture("Regular expression search is not supported.").index.operations)[0].state, "unsupported");
  assert.equal(regexEvidence(fixture("An invalid regex is not supported.").index.operations).length, 0);
  assert.equal(regexEvidence(fixture("Regular expression search is not supported when values are Unicode.").index.operations)[0].state, "conditional");
});

test("required true is local; escaping and slug match existing convention", () => {
  assert.match(renderReference([fixture("", ["flag"])]).pages.get("record-test.md"), /Required: true/);
  assert.equal(slug("Record:Test.foo"), "record-test-foo");
  assert.equal(escapeText("<b>*{{x}}</b>"), "&#60;b&#62;&#42;&#123;&#123;x&#125;&#125;&#60;/b&#62;");
});
