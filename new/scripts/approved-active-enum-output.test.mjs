import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readActiveEnumBaseline } from './active-enum-baseline.mjs';
import { readSnmpVersionBaseline } from './snmp-version-baseline.mjs';
import { readSipTransportBaseline } from './sip-transport-baseline.mjs';
import { readTopologyRuleBaseline } from './topology-rule-baseline.mjs';
import { readRirStatusBaseline } from './rir-status-baseline.mjs';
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
  at(expected, e.pointer).enum = ['V1', 'V2C', 'V3'];
  at(snmpExpected, e.pointer).enum = ['V1', 'V2C', 'V3'];
}
const sipText = read('../sources/wapi-2.13.7.sip-transport-enum-proposal.json');
const sip = JSON.parse(sipText);
const sipApproval = JSON.parse(read('../sources/wapi-2.13.7.sip-transport-enum-approval.json'));
const sipBaseline = JSON.parse(readSipTransportBaseline());
const sipExpected = structuredClone(sipBaseline);
for (const e of sip.entries) {
  assert.deepEqual(at(sipBaseline, e.pointer), e.before);
  for (const projection of [expected, snmpExpected, sipExpected])
    at(projection, e.pointer).enum = ['SIPS', 'TCP', 'TLS', 'UDP'];
}
const topologyText = read('../sources/wapi-2.13.7.topology-rule-enum-proposal.json');
const topology = JSON.parse(topologyText);
const topologyApproval = JSON.parse(read('../sources/wapi-2.13.7.topology-rule-enum-approval.json'));
const topologyBaseline = JSON.parse(readTopologyRuleBaseline());
const topologyExpected = structuredClone(topologyBaseline);
// Independent fixed field values and pointers, never derived from the apply hook.
const topologyValues = new Map([
  ['#/components/schemas/DtcTopologyRuleResponse/properties/dest_type', ['POOL', 'SERVER']],
  ['#/components/schemas/DtcTopologyRuleUpdate/properties/dest_type', ['POOL', 'SERVER']],
  ['#/components/schemas/DtcTopologyRuleResponse/properties/return_type', ['NOERR', 'NXDOMAIN', 'REGULAR']],
  ['#/components/schemas/DtcTopologyRuleUpdate/properties/return_type', ['NOERR', 'NXDOMAIN', 'REGULAR']],
]);
for (const [pointer, values] of topologyValues)
  for (const projection of [expected, snmpExpected, sipExpected, topologyExpected])
    at(projection, pointer).enum = [...values];
const rirText = read('../sources/wapi-2.13.7.rir-status-enum-proposal.json');
const rir = JSON.parse(rirText);
const rirApproval = JSON.parse(read('../sources/wapi-2.13.7.rir-status-enum-approval.json'));
const rirBaseline = JSON.parse(readRirStatusBaseline());
const rirExpected = structuredClone(rirBaseline);
const rirStems = ['Network', 'Networkcontainer', 'Networktemplate', 'Ipv6network', 'Ipv6networkcontainer', 'Ipv6networktemplate'];
const rirPointers = rirStems.flatMap(s => ['Create', 'Response', 'Update']
  .map(c => `#/components/schemas/${s}${c}/properties/rir_registration_status`));
const rirValues = ['NOT_REGISTERED', 'REGISTERED'];
const actionPointers = rirStems.flatMap(s => (s.endsWith('template') ? ['Create', 'Response', 'Update'] : ['Create', 'Update'])
  .map(c => `#/components/schemas/${s}${c}/properties/rir_registration_action`));
for (const pointer of rirPointers)
  for (const projection of [expected, snmpExpected, sipExpected, topologyExpected, rirExpected])
    at(projection, pointer).enum = [...rirValues];
for (const artifact of ['../src/openapi.json', '../dist/openapi.json']) {
  test(`${artifact}: exact approved20 plus SNMP3 plus SIP3 plus topology4 plus RIR18 projection and no other contract changes`, () => {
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

test('Explorer inline spec equals the exact approved20 plus SNMP3 plus SIP3 plus topology4 plus RIR18 projection', () => {
  const html = read('../dist/openapi/index.html');
  const matches = [...html.matchAll(/<script id="openapi-inline-spec" type="application\/json">([\s\S]*?)<\/script>/g)];
  assert.equal(matches.length, 1);
  assert.deepEqual(JSON.parse(matches[0][1]), expected);
});

test('independent current 676-node cohort: exact 28 later approvals, exclusions, and unchanged other observations', () => {
  assert.equal(approval.status, 'approved-exact-enums');
  assert.equal(approval.baselineCommit, 'f56aa68e810cfc63ce512215acfba111c1b39e51');
  assert.equal(createHash('sha256').update(snmpText).digest('hex'), approval.proposal.sha256);
  assert.deepEqual(approval.targets, snmp.entries.map(({ pointer, context, changeKind }) => ({ pointer, context, changeKind })));
  assert.equal(snmp.entries.length, 3);
  const approved = new Set(snmp.entries.map(e => e.pointer));
  assert.equal(approved.size, 3);
  assert.deepEqual(approved, new Set([
    '#/components/schemas/DtcMonitorSnmpCreate/properties/version',
    '#/components/schemas/DtcMonitorSnmpResponse/properties/version',
    '#/components/schemas/DtcMonitorSnmpUpdate/properties/version',
  ]));
  const sipApproved = new Set([
    '#/components/schemas/DtcMonitorSipCreate/properties/transport',
    '#/components/schemas/DtcMonitorSipResponse/properties/transport',
    '#/components/schemas/DtcMonitorSipUpdate/properties/transport',
  ]);
  assert.equal(sipApproval.status, 'approved-exact-enums');
  assert.equal(sipApproval.baselineCommit, '8eee24c473b0b145b855608cf8f4d34f99ea8464');
  assert.equal(createHash('sha256').update(sipText).digest('hex'), sipApproval.proposal.sha256);
  assert.deepEqual(sipApproval.targets, sip.entries.map(({ pointer, context, changeKind }) => ({ pointer, context, changeKind })));
  assert.equal(sip.entries.length, 3);
  assert.deepEqual(new Set(sipApproval.targets.map(e => e.pointer)), sipApproved);
  assert.ok([...sipApproved].every(p => !approved.has(p)));
  assert.equal(new Set([...approved, ...sipApproved]).size, 6);
  const topologyApproved = new Set(topologyValues.keys());
  assert.equal(topologyApproval.status, 'approved-exact-enums');
  assert.equal(topologyApproval.baselineCommit, 'ddec2fc463a2f6198557545922ffecf0b61767b0');
  assert.equal(topologyApproval.userResponse, 'Approve both exact groups');
  assert.deepEqual(topologyApproval.approvedGroups, ['dest-type', 'return-type']);
  assert.equal(createHash('sha256').update(topologyText).digest('hex'), topologyApproval.proposal.sha256);
  assert.deepEqual(new Set(topologyApproval.targets.map(t => t.pointer)), topologyApproved);
  assert.equal(topologyApproval.targets.length, 4);
  assert.deepEqual(topologyApproval.targets, topology.approvalGroups.flatMap(g =>
    g.entries.map(({ pointer, context, changeKind }) => ({ groupId: g.groupId, pointer, context, changeKind }))));
  assert.equal(new Set([...approved, ...sipApproved, ...topologyApproved]).size, 10);
  assert.equal(rirApproval.status, 'approved-exact-enums');
  assert.equal(rirApproval.baselineCommit, '5628a891e8f17ca50c7926bcfc0f39afb1cb73e4');
  assert.deepEqual(rirApproval.userResponses, ['Approve both IPv4 groups', 'Approve both IPv6 groups']);
  assert.deepEqual(rirApproval.approvedGroups, ['ipv4-concrete', 'ipv4-template', 'ipv6-concrete', 'ipv6-template']);
  assert.equal(createHash('sha256').update(rirText).digest('hex'), '51ca4cea96b1deac55f39e61bdd3c415801aa79aa265b7bb95a9a2553ab6c543');
  assert.equal(rirApproval.proposal.sha256, createHash('sha256').update(rirText).digest('hex'));
  assert.deepEqual(rir.approvalGroups.map(g => g.entries.length), [6, 3, 6, 3]);
  assert.deepEqual(new Set(rirApproval.targets.map(t => t.pointer)), new Set(rirPointers));
  assert.equal(rirApproval.targets.length, 18);
  assert.deepEqual(rirApproval.targets, rir.approvalGroups.flatMap(g =>
    g.entries.map(({ pointer, sourceId, context, changeKind }) => ({ groupId: g.groupId, pointer, sourceId, context, changeKind }))));
  const allLater = [...approved, ...sipApproved, ...topologyApproved, ...rirPointers];
  assert.equal(new Set(allLater).size, 28);
  assert.equal(new Set(actionPointers).size, 14);
  assert.deepEqual(new Set(rir.excludedActionPointers), new Set(actionPointers));
  for (const g of rir.approvalGroups) for (const e of g.entries) {
    assert.deepEqual(e.before, at(rirBaseline, e.pointer));
    assert.deepEqual(e.proposedAfter, { ...e.before, enum: rirValues });
  }
  for (const group of topology.approvalGroups) for (const e of group.entries) {
    assert.deepEqual(e.before, at(topologyBaseline, e.pointer));
    assert.deepEqual(e.proposedAfter, { ...e.before, enum: topologyValues.get(e.pointer) });
  }
  for (const e of sip.entries) assert.deepEqual(e.proposedAfter, { ...e.before, enum: ['SIPS', 'TCP', 'TLS', 'UDP'] });
  for (const e of snmp.entries) assert.deepEqual(e.proposedAfter, { ...e.before, enum: ['V1', 'V2C', 'V3'] });
  const excluded = [...proposal.entries.map(e => e.pointer), ...proposal.excluded.originalReviewPointers,
    ...proposal.excluded.nonStringPointers, ...dates.targets.map(e => e.pointer)];
  assert.ok(excluded.every(p => !approved.has(p) && !sipApproved.has(p) && !topologyApproved.has(p)));
  assert.ok(excluded.every(p => !rirPointers.includes(p)));
  assert.deepEqual(expected, snmpExpected, 'independent historical baselines agree on full current expectation');
  assert.deepEqual(expected, sipExpected, 'independent pre-SIP baseline plus exact SIP3 agrees');
  assert.deepEqual(expected, topologyExpected, 'independent pre-topology baseline plus exact topology4 agrees');
  assert.deepEqual(expected, rirExpected, 'independent pre-RIR baseline plus exact RIR18 agrees');
  const comparison = JSON.parse(read('../sources/wapi-2.13.7.manual-enum-schema-comparison.json'));
  assert.equal(comparison.rows.flatMap(r => r.nodes).length, 676);
  const html = read('../dist/openapi/index.html');
  const inline = [...html.matchAll(/<script id="openapi-inline-spec" type="application\/json">([\s\S]*?)<\/script>/g)];
  assert.equal(inline.length, 1);
  const artifacts = [JSON.parse(read('../src/openapi.json')), JSON.parse(read('../dist/openapi.json')), JSON.parse(inline[0][1])];
  for (const actual of artifacts) {
    assert.deepEqual(actual, snmpExpected);
    assert.equal(actual.components.schemas.DtcTopologyRuleCreate, undefined);
    assert.deepEqual(actual.paths, topologyBaseline.paths, 'all operations and no-Create restriction preserved');
    assert.deepEqual(actual.paths, rirBaseline.paths);
    for (const pointer of actionPointers) assert.deepEqual(at(actual, pointer), at(rirBaseline, pointer));
    for (const stem of rirStems) for (const context of ['Create', 'Response', 'Update']) {
      const name = stem + context;
      const before = structuredClone(rirBaseline.components.schemas[name]);
      const after = structuredClone(actual.components.schemas[name]);
      delete before.properties.rir_registration_status.enum;
      delete after.properties.rir_registration_status.enum;
      assert.deepEqual(after, before, 'RIR full required/default/nonenum metadata preserved');
    }
    for (const name of ['DtcTopologyRuleResponse', 'DtcTopologyRuleUpdate']) {
      const before = structuredClone(topologyBaseline.components.schemas[name]);
      const after = structuredClone(actual.components.schemas[name]);
      for (const field of ['dest_type', 'return_type']) {
        delete before.properties[field].enum;
        delete after.properties[field].enum;
      }
      assert.deepEqual(after, before, 'required/default and every non-enum schema property preserved');
    }
    for (const node of comparison.rows.flatMap(r => r.nodes)) {
      assert.equal(at(actual, node.pointer).type, node.observedType);
      assert.deepEqual(at(actual, node.pointer).enum ?? null,
         approved.has(node.pointer) ? ['V1', 'V2C', 'V3']
           : sipApproved.has(node.pointer) ? ['SIPS', 'TCP', 'TLS', 'UDP']
              : topologyValues.has(node.pointer) ? topologyValues.get(node.pointer)
                : rirPointers.includes(node.pointer) ? rirValues : node.observedEnum, node.pointer);
    }
  }
});
