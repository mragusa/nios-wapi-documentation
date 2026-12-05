import test from "node:test";
import assert from "node:assert/strict";
import { supportsRegexSearch, regexSearchGuidance } from "./search-guidance.mjs";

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
