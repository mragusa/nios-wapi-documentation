import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  extractRepresentativeReadGroup, classifyRepresentativeRead, languages, sha256, sourcePath,
} from './read-example-contract.mjs';

// Only read documentation/index inputs. No subprocess, SDK, network, credentials,
// runtime snippet execution, request mock, or transport projection is involved.
const markdown = readFileSync(new URL('../src/content/reference/objects/record-a.md', import.meta.url), 'utf8');
const inventory = JSON.parse(readFileSync(new URL('../sources/documentation-example-inventory.json', import.meta.url), 'utf8'));
const snippets = extractRepresentativeReadGroup(markdown);
const contracts = snippets.map(classifyRepresentativeRead);
const expectedIntent = {
  method: 'GET', version: '2.13.7',
  path: '/wapi/v2.13.7/record:a',
  query: [['_return_fields', 'ipv4addr,name,view'], ['_max_results', '25']],
};
const reject = (language, before, after) => {
  const snippet = snippets.find(s => s.language === language);
  assert.ok(snippet.body.includes(before), 'mutation must modify actual source');
  assert.throws(() => classifyRepresentativeRead({
    language, body: snippet.body.replace(before, after),
  }), /Unsupported representative read source shape/);
};

test('six reviewed tabs agree on default source intent only', t => {
  assert.deepEqual(snippets.map(s => s.language), languages);
  for (const contract of contracts) assert.deepEqual(contract.canonicalDefaultIntent, expectedIntent);
  t.diagnostic('6 tabs; default GET /wapi/v2.13.7/record:a; fields ipv4addr,name,view; max 25; source-contract-only; runtime executions 0');
});

test('each snippet joins inventory by whole-file hash, body hash, exact locators, and stable ID', () => {
  assert.equal(inventory.files.find(f => f.sourcePath === sourcePath).sha256, sha256(markdown));
  const ids = new Set();
  for (const snippet of snippets) {
    const records = inventory.records.filter(r =>
      r.sourcePath === sourcePath && r.fileSha256 === snippet.fileSha256 &&
      r.bodySha256 === snippet.bodySha256 &&
      JSON.stringify(r.locators) === JSON.stringify(snippet.locators));
    assert.equal(records.length, 1);
    const record = records[0];
    assert.match(record.id, /^[0-9a-f]{64}$/);
    assert.equal(record.occurrence, 1);
    const identity = JSON.stringify([sourcePath, ['Examples', 'Read or search example'], 'fence', snippet.bodySha256], null, 2) + '\n';
    assert.equal(record.id, sha256(identity + '1'));
    assert.equal(ids.has(record.id), false);
    ids.add(record.id);
    assert.equal(record.kind, 'fence');
    assert.equal(record.language.authoredLabel, snippet.language === 'curl' ? 'bash' : snippet.language);
    assert.deepEqual(record.headingPath, ['Examples', 'Read or search example']);
    const bytes = Buffer.from(markdown);
    assert.equal(bytes.subarray(snippet.locators.bodyStartByte, snippet.locators.bodyEndByte).toString(), snippet.body);
  }
  assert.equal(ids.size, 6);
});

test('override policies differ and do not establish SDK headers, TLS, or wire auth', t => {
  const python = contracts.find(c => c.language === 'python');
  const go = contracts.find(c => c.language === 'go');
  assert.deepEqual(python.policy.overrides, { WAPI_VERSION: '2.13.7', WAPI_CA_BUNDLE: true });
  assert.deepEqual(go.policy.overrides, { WAPI_VERSION: '2.13.7', WAPI_SCHEME: 'https', WAPI_PORT: '443', WAPI_SSL_VERIFY: 'true' });
  for (const c of contracts) {
    assert.equal(c.policy.credentials, 'environment');
    assert.equal(c.policy.wireAuth, 'unverified');
    assert.equal(c.policy.tlsRuntime, 'unverified');
    assert.equal(c.evidence.runtimeExecutions, 0);
    assert.equal(c.evidence.scope, 'source-contract-only');
    assert.equal(c.policy.acceptJson, ['python', 'go'].includes(c.language)
      ? 'not explicit in source; SDK behavior unverified' : 'explicit in source');
    if (!['python', 'go'].includes(c.language)) assert.deepEqual(c.policy.overrides, {});
  }
  assert.equal(go.evidence.newQueryParamsFirstArgument, false);
  assert.equal(go.evidence.argumentMeaning, 'authored only; wire meaning unverified');
  assert.match(go.evidence.parameterEvidence, /ReturnFields source array/);
  t.diagnostic('Python version/CA-bundle overrides; Go version/scheme/port/SSL-verify overrides; direct tabs literal version/HTTPS. SDK serialization, TLS runtime, wire auth unverified; not parity under all configurations.');
});

test('sanitized contract contains no bodies, hosts, credential values, or execution claims', () => {
  for (const c of contracts) {
    assert.equal(Object.hasOwn(c, 'body'), false);
    assert.equal(Object.hasOwn(c, 'host'), false);
    assert.equal(Object.hasOwn(c, 'username'), false);
    assert.equal(Object.hasOwn(c, 'password'), false);
    assert.equal(c.evidence.sdkWireSerialization, 'unverified');
  }
});

test('common intent excludes connection defaults not established for all six sources', () => {
  for (const c of contracts) {
    assert.equal(Object.hasOwn(c.canonicalDefaultIntent, 'scheme'), false);
    assert.equal(Object.hasOwn(c.canonicalDefaultIntent, 'port'), false);
    const connection = c.policy.connectionEvidence;
    if (c.language === 'python') {
      assert.deepEqual(connection, {
        scheme: 'not explicit; SDK configuration unverified',
        port: 'not explicit; SDK configuration unverified',
      });
    } else if (c.language === 'go') {
      assert.deepEqual(connection, {
        scheme: { authoredFallback: 'https', override: 'WAPI_SCHEME' },
        port: { authoredFallback: '443', override: 'WAPI_PORT' },
      });
    } else {
      assert.deepEqual(connection, {
        scheme: 'explicit HTTPS literal',
        port: 'not explicit; environment host may contain port',
      });
    }
  }
});

test('changed bounds rejected in every language', () => {
  for (const s of snippets) reject(s.language, '25', '26');
});
test('field order changes rejected in every language', () => {
  for (const s of snippets) {
    const before = s.language === 'go' ? '"ipv4addr", "name"' :
      ['curl', 'bash', 'powershell'].includes(s.language) ? 'ipv4addr%2Cname' : 'ipv4addr,name';
    reject(s.language, before, before.replace('ipv4addr', 'TEMP').replace('name', 'ipv4addr').replace('TEMP', 'name'));
  }
});
test('changed versions rejected in every language', () => {
  for (const s of snippets) reject(s.language, '2.13.7', '2.14');
});
test('changed object paths rejected in every language', () => {
  for (const s of snippets) reject(s.language, 'record:a', 'record:aaaa');
});
test('curl implicit GET rejects explicit methods, data and appended commands', () => {
  for (const lang of ['curl', 'bash']) {
    for (const flag of ['-X POST', '--request GET', '--data "{}"', '-d "{}"']) {
      reject(lang, 'curl --fail-with-body', `curl ${flag} --fail-with-body`);
    }
    reject(lang, 'curl --fail-with-body', 'curl --fail-with-body; curl');
  }
});
test('explicit request APIs cannot change method', () => {
  reject('powershell', '-Method Get', '-Method Post');
  reject('python', 'wapi.get(', 'wapi.post(');
  reject('go', 'conn.GetObject(', 'conn.CreateObject(');
  reject('rust', '.get(url)', '.post(url)');
});
test('additional query parameters rejected across direct and SDK sources', () => {
  for (const lang of ['curl', 'bash', 'powershell']) reject(lang, '_max_results=25', '_max_results=25&_paging=1');
  reject('python', '"_max_results": 25', '"_max_results": 25, "_paging": 1');
  reject('go', '"_max_results": "25"', '"_max_results": "25", "_paging": "1"');
  reject('rust', '("_max_results", "25")', '("_max_results", "25"), ("_paging", "1")');
});
test('raw HTTP replacements cannot satisfy Python or maintained Go SDK policy', () => {
  reject('python', 'from ibx_sdk.nios.gift import Gift', 'import requests');
  reject('python', 'wapi.get(', 'requests.get(');
  reject('go', 'github.com/infobloxopen/infoblox-go-client/v2', 'net/http');
  reject('go', 'conn.GetObject(object, "", query, &result)', 'http.Get(url)');
});
test('SDK wrapper boolean and ReturnFields wiring are authored evidence, not guessed semantics', () => {
  reject('go', 'NewQueryParams(false,', 'NewQueryParams(true,');
  reject('go', 'return obj.returnFields', 'return nil');
  reject('go', '[]string{"ipv4addr", "name", "view"}', '[]string{"name"}');
});
test('override changes including TLS configuration fail closed', () => {
  reject('python', 'os.environ.get("WAPI_VERSION", "2.13.7")', '"2.13.7"');
  reject('python', 'os.environ.get("WAPI_CA_BUNDLE", True)', 'True');
  for (const [name, fallback] of [['WAPI_VERSION', '2.13.7'], ['WAPI_SCHEME', 'https'], ['WAPI_PORT', '443'], ['WAPI_SSL_VERIFY', 'true']]) {
    reject('go', `envDefault("${name}", "${fallback}")`, `"${fallback}"`);
  }
});
test('comments containing fake request calls cannot establish source evidence', () => {
  reject('python', 'response = wapi.get(', '# response = wapi.get(');
  reject('go', 'err = conn.GetObject(', '// err = conn.GetObject(');
  reject('rust', '.get(url)', '// .get(url)');
  reject('curl', 'curl --fail-with-body', '# curl --fail-with-body');
});
test('unknown language and arbitrary source are rejected without execution', () => {
  assert.throws(() => classifyRepresentativeRead({ language: 'javascript', body: '' }));
  for (const language of languages) assert.throws(() => classifyRepresentativeRead({ language, body: '// GET /wapi/v2.13.7/record:a\n' }));
});
test('missing and duplicated groups or panels are rejected', () => {
  for (const text of [
    markdown.replace('### Read or search example\n', ''),
    `${markdown}\n### Read or search example\n`,
    markdown.replace('data-language="rust">\n\n```rust', 'data-language="go">\n\n```rust'),
    markdown.replace('role="tabpanel" aria-labelledby="tabs-524-rust-tab"', 'role="other" aria-labelledby="tabs-524-rust-tab"'),
  ]) assert.throws(() => extractRepresentativeReadGroup(text));
});
test('extra or malformed fences and unknown group content are rejected', () => {
  for (const text of [
    markdown.replace('```python\nimport os', '```python\n```\n```python\nimport os'),
    markdown.replace('```python\nimport os', '```text\nimport os'),
    markdown.replace('<div class="code-tabs">\n<div class="tab-list" role="tablist" aria-label="Language examples">\n<button id="tabs-524', '<p>unexpected</p>\n<div class="code-tabs">\n<div class="tab-list" role="tablist" aria-label="Language examples">\n<button id="tabs-524'),
  ]) assert.throws(() => extractRepresentativeReadGroup(text));
});
