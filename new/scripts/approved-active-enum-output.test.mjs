import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readActiveEnumBaseline } from './active-enum-baseline.mjs';

// Run after the normal build. These tests never generate or repair artifacts.
const read = p => readFileSync(new URL(p, import.meta.url), 'utf8');
const baseline = JSON.parse(readActiveEnumBaseline('contract'));
const proposal = JSON.parse(read('../sources/wapi-2.13.7.additional-enum-proposal.json'));
const dates = JSON.parse(read('../sources/wapi-2.13.7-date-enum-approval.json'));
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n[k.replace(/~1/g, '/').replace(/~0/g, '~')], o);
const expected = structuredClone(baseline);
for (const e of proposal.entries) at(expected, e.pointer).enum = e.source.documentedValues;
for (const artifact of ['../src/openapi.json', '../dist/openapi.json']) {
  test(`${artifact}: exact approved20 projection and no other contract changes`, () => {
    const actual = JSON.parse(read(artifact));
    assert.deepEqual(actual, expected);
    for (const pointer of [
      '#/components/schemas/ZoneAuthCopyzonerecordsInput/properties/select_records',
      '#/components/schemas/ZoneRpCopyRpzRecordsInput/properties/select_records',
    ]) assert.deepEqual(at(actual, pointer), at(baseline, pointer), 'original two remain unapproved');
    assert.equal(dates.targets.length, 37);
    for (const target of dates.targets) {
      assert.equal(at(actual, target.pointer).type, 'string');
      assert.equal(Object.hasOwn(at(actual, target.pointer), 'format'), false);
    }
  });
}

test('Explorer inline spec equals the exact approved20 projection', () => {
  const html = read('../dist/openapi/index.html');
  const matches = [...html.matchAll(/<script id="openapi-inline-spec" type="application\/json">([\s\S]*?)<\/script>/g)];
  assert.equal(matches.length, 1);
  assert.deepEqual(JSON.parse(matches[0][1]), expected);
});
