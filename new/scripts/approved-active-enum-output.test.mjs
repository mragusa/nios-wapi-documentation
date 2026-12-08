import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readActiveEnumBaseline } from './active-enum-baseline.mjs';
import { readSnmpVersionBaseline } from './snmp-version-baseline.mjs';
import { createHash } from 'node:crypto';

// Run after the normal build. These tests never generate or repair artifacts.
const read = p => readFileSync(new URL(p, import.meta.url), 'utf8');
const baseline = JSON.parse(readActiveEnumBaseline('contract'));
const proposal = JSON.parse(read('../sources/wapi-2.13.7.additional-enum-proposal.json'));
const dates = JSON.parse(read('../sources/wapi-2.13.7-date-enum-approval.json'));
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n[k.replace(/~1/g, '/').replace(/~0/g, '~')], o);
const expected = structuredClone(baseline);
for (const e of proposal.entries) at(expected, e.pointer).enum = e.source.documentedValues;
const snmpText = read('../sources/wapi-2.13.7.snmp-version-enum-proposal.json');
const snmp = JSON.parse(snmpText);
const approval = JSON.parse(read('../sources/wapi-2.13.7.snmp-version-enum-approval.json'));
const snmpBaseline = JSON.parse(readSnmpVersionBaseline());
const snmpExpected = structuredClone(snmpBaseline);
for (const e of snmp.entries) {
  assert.deepEqual(at(snmpBaseline, e.pointer), e.before);
  at(expected, e.pointer).enum = [...e.proposedAfter.enum];
  at(snmpExpected, e.pointer).enum = [...e.proposedAfter.enum];
}
for (const artifact of ['../src/openapi.json', '../dist/openapi.json']) {
  test(`${artifact}: exact approved20 plus approved3 projection and no other contract changes`, () => {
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

test('Explorer inline spec equals the exact approved20 plus approved3 projection', () => {
  const html = read('../dist/openapi/index.html');
  const matches = [...html.matchAll(/<script id="openapi-inline-spec" type="application\/json">([\s\S]*?)<\/script>/g)];
  assert.equal(matches.length, 1);
  assert.deepEqual(JSON.parse(matches[0][1]), expected);
});

test('independent current SNMP cohort: exact approval, exclusions, and unchanged other observations', () => {
  assert.equal(approval.status, 'approved-exact-enums');
  assert.equal(approval.baselineCommit, 'f56aa68e810cfc63ce512215acfba111c1b39e51');
  assert.equal(createHash('sha256').update(snmpText).digest('hex'), approval.proposal.sha256);
  assert.deepEqual(approval.targets, snmp.entries.map(({ pointer, context, changeKind }) => ({ pointer, context, changeKind })));
  assert.equal(snmp.entries.length, 3);
  const approved = new Set(snmp.entries.map(e => e.pointer));
  assert.equal(approved.size, 3);
  for (const e of snmp.entries) assert.deepEqual(e.proposedAfter, { ...e.before, enum: ['V1', 'V2C', 'V3'] });
  const excluded = [...proposal.entries.map(e => e.pointer), ...proposal.excluded.originalReviewPointers,
    ...proposal.excluded.nonStringPointers, ...dates.targets.map(e => e.pointer)];
  assert.ok(excluded.every(p => !approved.has(p)));
  assert.deepEqual(expected, snmpExpected, 'independent historical baselines agree on full current expectation');
  const comparison = JSON.parse(read('../sources/wapi-2.13.7.manual-enum-schema-comparison.json'));
  const html = read('../dist/openapi/index.html');
  const inline = [...html.matchAll(/<script id="openapi-inline-spec" type="application\/json">([\s\S]*?)<\/script>/g)];
  assert.equal(inline.length, 1);
  const artifacts = [JSON.parse(read('../src/openapi.json')), JSON.parse(read('../dist/openapi.json')), JSON.parse(inline[0][1])];
  for (const actual of artifacts) {
    assert.deepEqual(actual, snmpExpected);
    for (const node of comparison.rows.flatMap(r => r.nodes)) {
      assert.equal(at(actual, node.pointer).type, node.observedType);
      assert.deepEqual(at(actual, node.pointer).enum ?? null,
        approved.has(node.pointer) ? ['V1', 'V2C', 'V3'] : node.observedEnum, node.pointer);
    }
  }
});
