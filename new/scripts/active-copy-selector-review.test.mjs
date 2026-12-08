import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readActiveEnumBaseline } from './active-enum-baseline.mjs';
import { createHash } from 'node:crypto';

// Review guards only: never import the generator or write a projected contract.
const root = new URL('../../', import.meta.url);
// Pending review evidence remains bound to the sealed historical contract.
const read = (path) => path === 'new/src/openapi.json' ? readActiveEnumBaseline('contract').toString('utf8')
  : path === 'new/scripts/generate-openapi.mjs' ? readActiveEnumBaseline('generator').toString('utf8')
    : readFileSync(new URL(path, root), 'utf8');
const sha = (text) => createHash('sha256').update(text).digest('hex');
const contractPath = 'new/src/openapi.json';
const generatorPath = 'new/scripts/generate-openapi.mjs';
const contractHash = 'cbc4aab7579480115a5d42dddea410d9e8043053651450c4d60816cfcc45f20a';
const generatorHash = '3dcfb61201c67c889edaa60151067c059f88dc6899fb9c3ea1ab909808d0d639';
const specs = [
  {
    object: 'zone_auth', functionName: 'copyzonerecords',
    pointer: '#/components/schemas/ZoneAuthCopyzonerecordsInput/properties/select_records',
    source: {
      path: 'current/10.113.21.71/wapidoc/objects/zone_auth.html',
      sha256: '08cf31b090b0e9f8da86b9a20542dd30f9f8482561eef060b7335923f8d51740',
      anchor: 'copyzonerecords', field: 'select_records', typing: 'String',
    },
    values: 'A AAAA CNAME MX PTR SRV TLSA TXT HOST BULK_HOST DNAME NAPTR CAA Unknown SVCB HTTPS'.split(' '),
  },
  {
    object: 'zone_rp', functionName: 'copy_rpz_records',
    pointer: '#/components/schemas/ZoneRpCopyRpzRecordsInput/properties/select_records',
    source: {
      path: 'current/10.113.21.71/wapidoc/objects/zone_rp.html',
      sha256: 'cedbe714986f80cfb3669bcbf20396f4276ade7b9b441bacb03d2e8c7fb65389',
      anchor: 'copy-rpz-records', field: 'select_records', typing: 'String',
    },
    values: ('PassthruIpaddr PassthruDomain BlockNxdomainIpaddr BlockNxdomainDomain ' +
      'BlockNoDataIpaddr BlockNoDataDomain SubstituteARecord SubstituteAAAARecord SubstituteCName ' +
      'SubstituteHTTPSRecord SubstituteMXRecord SubstituteNAPTRRecord SubstitutePTRRecord ' +
      'SubstituteSRVRecord SubstituteSVCBRecord SubstituteTXTRecord SubstituteIPv4AddressRecord ' +
      'SubstituteIPv6AddressRecord SubstituteIPAddressCname PassthruClientIpaddr ' +
      'BlockNxdomainClientIpaddr BlockNoDataClientIpaddr SubstituteClientIPAddressCname').split(' '),
  },
];
const blocks = [...read('ACTIVE_COPY_SELECTOR_REVIEW.md').matchAll(/```json\s*\n([\s\S]*?)\n```/g)];
assert.equal(blocks.length, 1, 'exactly one JSON review block');
const review = JSON.parse(blocks[0][1]);
const inputs = Object.fromEntries(
  [contractPath, generatorPath, ...specs.map((s) => s.source.path)].map((p) => [p, read(p)]),
);
const active = JSON.parse(inputs[contractPath]);
const at = (object, pointer) => pointer.slice(2).split('/').reduce((node, key) => node[key], object);
const keys = (object, expected) => assert.deepEqual(Object.keys(object).sort(), [...expected].sort());

function sourceField(html, spec) {
  const sections = [...html.matchAll(new RegExp(`<section id="${spec.source.anchor}">([\\s\\S]*?)</section>`, 'g'))];
  assert.equal(sections.length, 1, 'unique anchored leaf section');
  const section = sections[0][1];
  assert.ok(!section.includes('<section'), 'leaf section only');
  const inputMarker = '<strong>Input fields</strong>';
  const outputMarker = '<strong>Output fields</strong>';
  assert.equal(section.split(inputMarker).length, 2);
  assert.equal(section.split(outputMarker).length, 2);
  assert.ok(section.indexOf(inputMarker) < section.indexOf(outputMarker));
  const input = section.split(inputMarker)[1].split(outputMarker)[0];
  const paragraphs = [...input.matchAll(/<p><strong>select_records<\/strong>([\s\S]*?)<\/p>/g)];
  assert.equal(paragraphs.length, 1, 'unique exact input field paragraph');
  const description = paragraphs[0][1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  const list = description.match(/^\( String\. Valid values are: (.*?) \)/);
  assert.ok(list, 'documented String and valid-values clause');
  const tokens = list[1].split(', ');
  assert.ok(tokens.every((token) => /^“[A-Za-z][A-Za-z0-9_]*”$/.test(token)));
  return { description, values: tokens.map((token) => token.slice(1, -1)) };
}

function validate(data, files = inputs, contract = active) {
  keys(data, ['version', 'status', 'activeContract', 'generator', 'entries']);
  assert.equal(data.version, '2.13.7');
  assert.equal(data.status, 'awaiting-exact-approval');
  assert.deepEqual(data.activeContract, { path: contractPath, sha256: contractHash });
  assert.deepEqual(data.generator, {
    path: generatorPath, sha256: generatorHash, globalImpact: 'not-assessed',
  });
  assert.equal(sha(files[contractPath]), contractHash, 'active contract digest');
  assert.equal(sha(files[generatorPath]), generatorHash, 'sealed historical generator digest');
  assert.deepEqual(contract, JSON.parse(files[contractPath]), 'parsed contract binding');
  assert.equal(contract.info.version, '2.13.7');
  assert.equal(data.entries.length, 2);
  data.entries.forEach((entry, i) => {
    const spec = specs[i];
    keys(entry, ['object', 'functionName', 'pointer', 'source', 'before', 'proposedAfter']);
    for (const key of ['object', 'functionName', 'pointer', 'source']) {
      assert.deepEqual(entry[key], spec[key]);
    }
    assert.equal(sha(files[spec.source.path]), spec.source.sha256, 'source digest');
    const source = sourceField(files[spec.source.path], spec);
    assert.deepEqual(source.values, spec.values);
    const node = at(contract, spec.pointer);
    assert.deepEqual(entry.before, node, 'complete before node');
    assert.equal(node.type, 'string');
    assert.equal(node.description, source.description);
    assert.deepEqual(entry.proposedAfter, { ...node, enum: spec.values }, 'enum-only proposal');
    const functions = contract.paths[`/${spec.object}`].post['x-wapi-functions'];
    const matches = functions.filter((fn) => fn.name === spec.functionName);
    assert.equal(matches.length, 1);
    assert.equal(matches[0].inputSchema, spec.pointer.split('/properties/')[0]);
    assert.equal(matches[0].inputFields.filter((field) => field === 'select_records').length, 1);
    assert.deepEqual(at(contract, `${matches[0].inputSchema}/properties/select_records`), node);
  });
}

// Arrays are atomic: only the two complete enum arrays may differ.
function diffPaths(before, after, path = '#') {
  if (JSON.stringify(before) === JSON.stringify(after)) return [];
  if (!before || !after || typeof before !== 'object' || typeof after !== 'object' ||
      Array.isArray(before) || Array.isArray(after)) return [path];
  return [...new Set([...Object.keys(before), ...Object.keys(after)])]
    .flatMap((key) => diffPaths(before[key], after[key], `${path}/${key}`));
}
function assertCandidateScope(before, candidate) {
  assert.deepEqual(diffPaths(before, candidate).sort(), specs.map((s) => `${s.pointer}/enum`).sort());
}
function projection() {
  const candidate = structuredClone(active);
  review.entries.forEach((entry) => {
    at(candidate, entry.pointer).enum = [...entry.proposedAfter.enum];
  });
  return candidate;
}

test('exact pending review binds source, historical generator/contract nodes and function inputs', () => validate(review));
test('in-memory projection changes exactly two enum nodes, preserving all other contexts', () => {
  validate(review);
  assertCandidateScope(active, projection());
});

const mutations = [
  ['version', (r) => { r.version = '2.14'; }],
  ['status', (r) => { r.status = 'approved'; }],
  ['pointer', (r) => { r.entries[0].pointer += '/items'; }],
  ['additional entry', (r) => { r.entries.push(r.entries[0]); }],
  ['extra metadata', (r) => { r.authorized = true; }],
  ['source anchor', (r) => { r.entries[0].source.anchor = 'other'; }],
  ['source path', (r) => { r.entries[0].source.path = r.entries[1].source.path; }],
  ['source SHA', (r) => { r.entries[0].source.sha256 = '0'.repeat(64); }],
  ['active SHA', (r) => { r.activeContract.sha256 = '0'.repeat(64); }],
  ['before node', (r) => { r.entries[0].before.description += ' changed'; }],
  ['enum value', (r) => { r.entries[0].proposedAfter.enum[0] = 'INVALID'; }],
  ['enum order', (r) => { r.entries[0].proposedAfter.enum.reverse(); }],
  ['enum casing', (r) => { r.entries[1].proposedAfter.enum[8] = 'SubstituteCNAME'; }],
  ['missing A', (r) => { r.entries[0].proposedAfter.enum.shift(); }],
  ['missing Unknown', (r) => { r.entries[0].proposedAfter.enum.splice(13, 1); }],
  ['RPZ fragment', (r) => { r.entries[1].proposedAfter.enum[0] = 'IP'; }],
  ['array conversion', (r) => { r.entries[0].proposedAfter.type = 'array'; }],
  ['items addition', (r) => { r.entries[0].proposedAfter.items = { type: 'string' }; }],
  ['description change', (r) => { r.entries[0].proposedAfter.description += ' changed'; }],
];
for (const [name, mutate] of mutations) {
  test(`reject review drift: ${name}`, () => {
    const changed = structuredClone(review);
    mutate(changed);
    assert.throws(() => validate(changed));
  });
}
for (const path of Object.keys(inputs)) {
  test(`reject changed file bytes: ${path}`, () => {
    assert.throws(() => validate(review, { ...inputs, [path]: `${inputs[path]}\n` }));
  });
}
test('reject unrelated parsed contract changes', () => {
  const changed = structuredClone(active);
  changed.info.title += ' changed';
  assert.throws(() => validate(review, inputs, changed));
});
test('reject candidate edits outside the two enum roots', () => {
  const candidate = projection();
  candidate.info.title += ' changed';
  assert.throws(() => assertCandidateScope(active, candidate));
});
test('reject parent required-field changes in candidate', () => {
  const candidate = projection();
  at(candidate, specs[0].pointer.split('/properties/')[0]).required = [];
  assert.throws(() => assertCandidateScope(active, candidate));
});
