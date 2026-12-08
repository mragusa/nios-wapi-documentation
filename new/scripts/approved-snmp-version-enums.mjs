import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { validateVersion } from './inventory-active-search.mjs';

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const canonical = o => JSON.stringify(o, null, 2) + '\n';
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n?.[k], o);
const proposalURL = new URL('../sources/wapi-2.13.7.snmp-version-enum-proposal.json', import.meta.url);
const approvalURL = new URL('../sources/wapi-2.13.7.snmp-version-enum-approval.json', import.meta.url);

// Sealed, bounded approval only: no Git, writes, CLI, or configurable bypass.
export function applyApprovedSnmpVersionEnums(openapi, { legacyRoot, objects, parsedObjects }) {
  const proposalBytes = readFileSync(proposalURL);
  const approvalBytes = readFileSync(approvalURL);
  assert.equal(sha(proposalBytes), '5972af111ec09817c997fa2171981fb969574d351902c99e33b125417df46672', 'sealed pending proposal');
  assert.equal(sha(approvalBytes), '718b8de12e641e1fe9cd9967088510c62298733fff6b150acb24293c2052178b', 'sealed exact approval');
  const proposal = JSON.parse(proposalBytes), approval = JSON.parse(approvalBytes);
  assert.equal(proposal.status, 'awaiting-exact-approval');
  assert.equal(approval.userResponse, 'Approve exact three enums');
  assert.equal(approval.status, 'approved-exact-enums');
  assert.equal(proposal.version, '2.13.7');
  assert.equal(approval.version, '2.13.7');
  assert.equal(proposal.entries.length, 3);
  assert.deepEqual(approval.targets, proposal.entries.map(({ pointer, context, changeKind }) => ({ pointer, context, changeKind })));
  assert.equal(new Set(approval.targets.map(t => t.pointer)).size, 3);
  assert.equal(sha(canonical(openapi)), '6c29f44c5949248ca0d8ab1ebbf99e1bae0c23f7516fcc9e8ed0a1c394386663', 'fresh complete post-active-enum contract');

  const relative = 'objects/dtc.monitor.snmp.html';
  for (const list of [objects, parsedObjects]) {
    const matches = list.filter(o => o.objectName === proposal.source.object);
    assert.equal(matches.length, 1, 'unique selected object identity');
    assert.equal(matches[0].sourcePath, relative, 'selected source association');
    assert.equal(list.filter(o => o.sourcePath === relative).length, 1, 'unique selected source association');
  }
  const parsed = parsedObjects.find(o => o.objectName === proposal.source.object);
  const fields = parsed.fields.filter(f => f.name === 'version');
  assert.equal(fields.length, 1, 'unique parsed version field');
  assert.equal(fields[0].mode, 'field');
  assert.equal(fields[0].type, 'String. Valid values are: V1 V2C V3');
  assert.equal(fields[0].description, proposal.entries[0].before.description);
  assert.deepEqual({ ...fields[0].schema, description: fields[0].description }, proposal.entries[0].before);
  const html = readFileSync(path.join(legacyRoot, relative), 'utf8');
  assert.equal(sha(html), proposal.bindings.primary.sha256, 'selected root raw page');
  validateVersion(html);
  assert.equal(sections(html).filter(s => s.id === 'fields').length, 1, 'unique source field group');
  assert.equal(sections(html).filter(s => s.id === 'version').length, 1, 'unique source field section');
  const proof = reviewField(html, proposal.source);
  assert.equal(proof.structuralReason, 'recognized-strict-source-profile');
  assert.equal(proof.fieldSectionAnchor, proposal.source.sectionAnchor);
  assert.equal(proof.signatureAnchor, 'dtc:monitor:snmp.version');
  assert.equal(proof.typeBlockSha256, proposal.source.typeBlockSha256);
  assert.deepEqual(proof.sourceLiteralTexts, ['V1', 'V2C', 'V3']);

  const operation = openapi.paths['/dtc:monitor:snmp'];
  assert.equal(operation.post.requestBody.content['application/json'].schema.$ref, '#/components/schemas/DtcMonitorSnmpCreate');
  assert.equal(operation.get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref, '#/components/schemas/DtcMonitorSnmpResponse');
  assert.ok(openapi.paths['/{object_reference}'].put.requestBody.content['application/json'].schema.oneOf.some(s => s.$ref === '#/components/schemas/DtcMonitorSnmpUpdate'));
  const projected = structuredClone(openapi), assignments = [];
  for (const e of proposal.entries) {
    assert.match(e.pointer, /^#\/components\/schemas\/DtcMonitorSnmp(Create|Response|Update)\/properties\/version$/);
    assert.equal(e.changeKind, 'replace-existing-enum');
    assert.deepEqual(e.before.enum, ['V1', 'V2C', 'V3', 'SNMP']);
    assert.deepEqual(at(openapi, e.pointer), e.before, `complete before ${e.pointer}`);
    assert.deepEqual(e.proposedAfter, { ...e.before, enum: proof.sourceLiteralTexts });
    at(projected, e.pointer).enum = [...proof.sourceLiteralTexts];
    assignments.push(at(openapi, e.pointer));
  }
  const differences = [];
  function diff(a, b, p = '#') {
    if (JSON.stringify(a) === JSON.stringify(b)) return;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) { differences.push(p); return; }
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], `${p}/${k}`);
  }
  diff(openapi, projected);
  assert.deepEqual(differences.sort(), proposal.entries.map(e => `${e.pointer}/enum`).sort());
  // All validation precedes the first mutation.
  for (const node of assignments) node.enum = [...proof.sourceLiteralTexts];
  assert.equal(canonical(openapi), canonical(projected), 'complete approved contract equality');
  return openapi;
}
