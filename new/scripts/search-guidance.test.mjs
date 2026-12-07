import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { supportsRegexSearch, regexSearchGuidance, buildRegexURL } from "./search-guidance.mjs";

function assertRequest(raw, objectName, fieldName, pattern) {
  const url = new URL(raw); // Exactly one decoding pass, through URLSearchParams.
  assert.equal(url.origin, "https://grid_host");
  assert.equal(url.pathname, `/wapi/v2.13.7/${objectName}`);
  assert.equal(url.hash, "");
  assert.deepEqual([...url.searchParams], [[`${fieldName}~`, pattern], ["_max_results", "20"]]);
  assert.match(raw, /^[\x21-\x7e]+$/);
  assert.doesNotMatch(raw.split("?")[1], /[!'()*~]/);
}

test("reserved patterns round-trip exactly once without query injection", () => {
  const patterns = ["^", "$", ".", "*", "+", "?", "[]", "()", "{}", "|", "\\",
    "two words", "&_return_fields=name", "%", "/", "#", ":", "=", "\"'", "!", "~",
    "雪 café 😀", "%2B", "%2520", "%2B+%2520", "^(example1|example2)$"];
  // Compound and keyword-colon field names are encoding fixtures, not WAPI support claims.
  for (const field of ["name", "compound.faux:keyword", "faux &=#%+'雪"]) {
    for (const pattern of patterns) assertRequest(buildRegexURL("record:a", field, pattern), "record:a", field, pattern);
  }
  assert.equal(buildRegexURL("record:a", "name", "^(example1|example2)$"),
    "https://GRID_HOST/wapi/v2.13.7/record:a?name%7E=%5E%28example1%7Cexample2%29%24&_max_results=20");
  const encoded = buildRegexURL("record:a", "name", "%2B+%2520");
  assertRequest(encoded, "record:a", "name", "%2B+%2520");
  assert.deepEqual([...new URL(encoded).searchParams],
    [...new URL(encoded.replace("name%7E=", "name~=")).searchParams]);
});

test("capability comes only from affirmative Search evidence", () => {
  for (const searchHtml of [
    "<li>‘~=’ (regular expression)</li>",
    "<p>Supported modifiers: ‘~’</p>",
    "<p>Supported modifiers: &tilde;=</p>",
    "<p>Supported modifiers: &#126;=</p>",
    "<p>Supported modifiers: &#x7e;=</p>",
    "<p>Supports regular expressions</p>"
  ]) assert.equal(supportsRegexSearch({ searchHtml }), true, searchHtml);
  for (const searchHtml of [
    "", "<p>Exact match only</p>", "<p>Not available for search</p>",
    "<p>Regular expressions are not supported</p>",
    "<p>No regular expression support</p>", "<p>Unsupported ~ modifier</p>",
    "<p>Search example: user~name</p>",
    "<script>regular expression</script><p>Exact match</p>"
  ]) assert.equal(supportsRegexSearch({ searchHtml, searchable: true, type: "string", descriptionHtml: "regular expression" }), false, searchHtml);
});

test("regex request uses a verified field and encoded bounded pattern", () => {
  const output = regexSearchGuidance("record:a", [
    { name: "invented", searchable: true },
    { name: "name", searchHtml: "<p>‘~=’ (regular expression)</p>" }
  ], { collectionGet: true });
  assert.match(output, /record:a\?name%7E=%5E%28example1%7Cexample2%29%24&_max_results=20/);
  assert.doesNotMatch(output, /invented~/);
  for (const text of ["2.13.7 legacy", "2.14 has not yet been validated", "Never use regex as an unchecked mutation target", "explicit `_ref`", "not a cross-object-type search", "may be empty", "^example\\.com$", "/getting-started/search-and-inheritance/"]) {
    assert.ok(output.includes(text), text);
  }
});

test("objects without evidence get qualified guidance and no regex request", () => {
  const output = regexSearchGuidance("example", [{ name: "name", searchable: true }], { collectionGet: true });
  assert.match(output, /No regex-capable search field is established by this source snapshot/);
  assert.match(output, /documented read\/list example/);
  assert.doesNotMatch(output, /https:|NIOS does not support/);
});

test("no collection GET means no invented executable request", () => {
  const output = regexSearchGuidance("example", [{ name: "name", searchHtml: "regular expression" }]);
  assert.match(output, /Collection GET is not established/);
  assert.doesNotMatch(output, /https:/);
});

test("tracked source inventory joins every modern regex guidance page", async (t) => {
  const root = new URL("../", import.meta.url);
  const objects = JSON.parse(await readFile(new URL("src/data/objects.json", root), "utf8"));
  const inventory = JSON.parse(await readFile(new URL("sources/wapi-2.13.7.search-inventory.json", root), "utf8"));
  assert.equal(inventory.version, "2.13.7");
  assert.equal(objects.length, 282);
  assert.equal(new Set(objects.map((object) => object.objectName)).size, objects.length);
  assert.deepEqual(objects.map((object) => object.objectName).sort(), inventory.objects.map((object) => object.name).sort());
  const counts = { objects: 0, actualURLs: 0, positiveGuidance: 0, noSupportEstablished: 0, noCollectionGet: 0, sourceFieldJoins: 0 };
  for (const object of objects) {
    const source = inventory.objects.find((candidate) => candidate.name === object.objectName);
    const markdown = await readFile(new URL(`src/content/reference/objects/${object.slug}.md`, root), "utf8");
    const sections = [...markdown.matchAll(/^### Regular-expression search\n([\s\S]*?)(?=^#{1,3} |(?![\s\S]))/gm)];
    assert.equal(sections.length, 1, `${object.objectName}: exact guidance section`);
    const section = sections[0][1];
    const urls = [...section.matchAll(/^https:\/\/GRID_HOST\/[^\r\n]+$/gm)].map((match) => match[0]);
    const fields = Object.values(source.groups).flatMap((group) => group.fields);
    const positive = [...section.matchAll(/The Search section for `([^`]+)` documents regex support\./g)];
    const noSupport = section.includes("No regex-capable search field is established by this source snapshot.");
    const noGet = section.includes("Collection GET is not established for this object; no executable regex request is inferred.");
    assert.equal(positive.length + Number(noSupport), 1, object.objectName);
    assert.equal(fields.some((field) => field.regexStatus === "supported"), positive.length === 1, object.objectName);
    counts.objects++;
    counts.positiveGuidance += positive.length;
    counts.noSupportEstablished += Number(noSupport);
    counts.noCollectionGet += Number(noGet);
    if (!urls.length) {
      assert.ok(noSupport || noGet, `${object.objectName}: missing URL requires qualified evidence statement`);
      continue;
    }
    assert.equal(urls.length, 1, object.objectName);
    assert.equal(positive.length, 1, object.objectName);
    assert.equal(noGet, false, object.objectName);
    const fieldName = positive[0][1];
    const matches = fields.filter((field) => field.name === fieldName);
    assert.equal(matches.length, 1, `${object.objectName}.${fieldName}: ambiguous/missing inventory field groups: ${matches.map((field) => field.group).join(", ")}`);
    assert.equal(matches[0].regexStatus, "supported", object.objectName);
    assertRequest(urls[0], object.objectName, fieldName, "^(example1|example2)$");
    counts.actualURLs++;
    counts.sourceFieldJoins++;
  }
  assert.equal(counts.positiveGuidance, 216);
  assert.equal(counts.noSupportEstablished, 66);
  assert.equal(counts.objects, counts.actualURLs + counts.noSupportEstablished + counts.noCollectionGet);
  t.diagnostic(JSON.stringify(counts));
});
