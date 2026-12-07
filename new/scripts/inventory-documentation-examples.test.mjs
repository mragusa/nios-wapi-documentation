import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { extract, safePath, serialize } from "./inventory-documentation-examples.mjs";
const scan = (text, options = {}) => extract(text, { sourcePath: "fixture.md", ...options });
const code = body => "```text\n" + body + "\n```\n";
test("backtick closing length", () => assert.equal(scan("````py\nx\n```\ny\n````\n").records.length, 1));
test("tilde fences", () => assert.equal(scan("~~~python\nx\n~~~~\n").records[0].language.authoredLabel, "python"));
test("mismatched marker does not close", () => assert.equal(scan("```\nx\n~~~\n").gaps[0].reason, "unterminated-fence"));
test("closing suffix does not close", () => assert.equal(scan("```\nx\n```suffix\n").records.length, 0));
test("unterminated fence gap", () => assert.equal(scan("```\nx").gaps.length, 1));
test("pre inside fence not counted", () => assert.equal(scan(code("<pre>x</pre>")).records.length, 1));
test("nested pre is a gap not valid block", () => { const r = scan("<pre><pre>x</pre></pre>"); assert.equal(r.records.length, 0); assert.ok(r.gaps.length); });
test("unterminated pre", () => assert.equal(scan("<pre>x").gaps[0].reason, "unterminated-pre"));
test("embedded pre class and decoded entities", () => { const r = scan('<div class="highlight-python"><pre>GET /wapi/v2.14/foo HTTP/1.1&#10;</pre></div>').records[0]; assert.equal(r.language.authoredLabel, "python"); assert.deepEqual(r.explicitRequestVersions, ["2.14"]); assert.equal(r.method.value, "GET"); });
test("fenced headings do not become context", () => assert.deepEqual(scan("# Real\n" + code("# Fake") + code("x")).records[1].headingPath, ["Real"]));
test("frontmatter not headings", () => assert.deepEqual(scan("---\n# Nope\n---\n" + code("x")).records[0].headingPath, []));
test("embedded pre headings do not pollute their own or following identity", () => {
  const r = scan("# Real\n<pre>\n# Fake\nx\n</pre>\n" + code("y"));
  assert.deepEqual(r.records.map(record => record.headingPath), [["Real"], ["Real"]]);
});
test("invalid pre scope excludes fake headings", () => {
  const r = scan("# Real\n<pre>\n# Fake\n<pre>x</pre>\n</pre>\n" + code("y"));
  assert.deepEqual(r.records[0].headingPath, ["Real"]);
});
test("unterminated frontmatter is an explicit gap without examples", () => {
  const r = scan("---\ntitle: fixture\n" + code("x") + "<pre>y</pre>");
  assert.deepEqual(r.records, []);
  assert.equal(r.gaps[0].reason, "unterminated-frontmatter");
});
test("closed frontmatter excludes embedded pre", () => {
  const r = scan("---\n<pre>x</pre>\n---\n" + code("y"));
  assert.equal(r.records.length, 1);
  assert.equal(r.records[0].kind, "fence");
});
test("stable identity after unrelated block insertion", () => assert.equal(scan(code("x")).records[0].id, scan(code("other") + code("x")).records[1].id));
test("duplicate blocks get distinct stable occurrences", () => { const r = scan(code("x") + code("x")).records; assert.notEqual(r[0].id, r[1].id); assert.deepEqual(r.map(x => x.occurrence), [1,2]); });
test("unknown language explicit", () => assert.equal(scan("```\nx\n```\n").records[0].language.status, "unknown"));
test("manual markdown not version bound", () => { const r = scan(code("GET /wapi/v2.14/foo")).records[0]; assert.equal(r.sourceVersion.value, null); assert.equal(r.versionFlags.sourceMismatch, null); });
test("legacy source version separate from request version", () => { const r = scan("Infoblox WAPI 2.13.7 documentation<pre>GET /wapi/v2.10/foo</pre>", { population: "legacy-html" }).records[0]; assert.equal(r.sourceVersion.value, "2.13.7"); assert.equal(r.versionFlags.sourceMismatch, true); });
test("legacy bad banner exposed", () => assert.equal(scan("<pre>x</pre>", { population: "legacy-html" }).sourceVersion.status, "error"));
test("no durable body credentials", () => { const r = scan(code("Authorization: SECRET_COOKIE\nhttps://private.example?secret=foo")); const out = serialize(r); assert.ok(!out.includes("SECRET_COOKIE")); assert.ok(!out.includes("private.example")); assert.equal(r.records[0].classification.runnable, "not-established"); });
test("explicit methods and ambiguity", () => { assert.equal(scan(code('curl -X POST /wapi/v2.14/foo')).records[0].method.value, "POST"); assert.equal(scan(code("GET /x\nPOST /y")).records[0].method.status, "unknown"); assert.equal(scan(code("client.post(x)")).records[0].method.status, "unknown"); });
test("exact source context not operation target", () => { const r = scan(code("DELETE /other"), { sourcePath: "new/src/content/reference/objects/foo.md", metadata: [{ slug: "foo", objectName: "foo", sourcePath: "objects/foo.html" }] }).records[0]; assert.equal(r.objectContext.objectName, "foo"); assert.equal(r.objectContext.operationTarget, "not-established"); });
test("generic errors heading not invalid", () => assert.equal(scan("# Errors\n" + code("x")).records[0].classification.invalid, "unknown"));
test("explicit invalid example heading", () => assert.equal(scan("# Invalid example\n" + code("x")).records[0].classification.invalid, "intentionally-invalid"));
test("byte locators reconstruct multibyte body", () => { const text = "# é\n" + code("λ"); const r = scan(text).records[0]; assert.equal(Buffer.from(text).subarray(r.locators.bodyStartByte, r.locators.bodyEndByte).toString(), "λ\n"); });
test("deterministic serialization", () => assert.equal(serialize(scan(code("x"))), serialize(scan(code("x")))));
test("compact record rows round trip deterministically", () => {
  const value = scan(code("x") + code("y")), bytes = serialize(value);
  assert.deepEqual(JSON.parse(bytes), value);
  assert.equal(serialize(JSON.parse(bytes)), bytes);
  assert.equal(bytes.split("\n").filter(line => line.startsWith('    {"id":')).length, 2);
  assert.deepEqual(JSON.parse(serialize(scan(""))), scan(""));
});
test("indented fences excluded", () => assert.equal(scan("    ```\n    x\n    ```\n").records.length, 0));
test("unsafe path and symlink refused", async () => {
  const base = await fs.mkdtemp("/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode/example-index-");
  try { await fs.symlink(base, path.join(base, "redirect")); await assert.rejects(safePath(base, "../outside")); await assert.rejects(safePath(base, "redirect/file", true)); }
  finally { await fs.rm(base, { recursive: true }); }
});
