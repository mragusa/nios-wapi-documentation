import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { validateVersion } from './inventory-active-search.mjs';
import { plainText } from './render-appliance-field-reference.mjs';

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const canonical = o => JSON.stringify(o, null, 2) + '\n';
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n?.[k], o);
const proposalURL = new URL('../sources/wapi-2.13.7.topology-rule-enum-proposal.json', import.meta.url);
const approvalURL = new URL('../sources/wapi-2.13.7.topology-rule-enum-approval.json', import.meta.url);

// Bounded, sealed approval. No Git, writes, CLI or configurable bypass.
export function applyApprovedTopologyRuleEnums(openapi, { legacyRoot, objects, parsedObjects }) {
  const proposalBytes = readFileSync(proposalURL), approvalBytes = readFileSync(approvalURL);
  assert.equal(sha(proposalBytes), 'b5f796c4eb0a531dfc0664736010970e43bee8887241c4982bd88f13893849dd', 'sealed pending proposal');
  assert.equal(sha(approvalBytes), '6e7fccb55a40df6be866bf40849e7d6031ea54f8373269e7e8f5b48376fc0ee2', 'sealed exact approval');
  const proposal = JSON.parse(proposalBytes), approval = JSON.parse(approvalBytes);
  assert.equal(proposal.status, 'awaiting-exact-approval');
  assert.equal(approval.status, 'approved-exact-enums');
  assert.equal(approval.userResponse, 'Approve both exact groups');
  assert.equal(approval.decisionRecord, 'TOPOLOGY_RULE_ENUM_APPROVAL.md');
  assert.equal(approval.baselineCommit, 'ddec2fc463a2f6198557545922ffecf0b61767b0');
  assert.equal(approval.proposal.path, 'new/sources/wapi-2.13.7.topology-rule-enum-proposal.json');
  assert.equal(approval.proposal.sha256, sha(proposalBytes));
  assert.equal(proposal.version, '2.13.7');
  assert.equal(approval.version, '2.13.7');
  assert.deepEqual(approval.approvedGroups, ['dest-type', 'return-type']);
  assert.deepEqual(proposal.approvalGroups.map(g => g.groupId), approval.approvedGroups);
  const entries = proposal.approvalGroups.flatMap(g => g.entries);
  assert.equal(entries.length, 4);
  assert.equal(new Set(entries.map(e => e.pointer)).size, 4);
  assert.deepEqual(approval.targets, proposal.approvalGroups.flatMap(g => g.entries.map(({ pointer, context, changeKind }) => ({ groupId: g.groupId, pointer, context, changeKind }))));
  assert.equal(sha(canonical(openapi)), 'afb8a7b98a953a590dfa7036082433bfc4d9cee8c7f2b959d892f134d5af7565', 'fresh complete pre-topology contract');

  const relative = 'objects/dtc.topology.rule.html';
  for (const list of [objects, parsedObjects]) {
    const matches = list.filter(o => o.objectName === 'dtc:topology:rule');
    assert.equal(matches.length, 1, 'unique selected object identity');
    assert.equal(matches[0].sourcePath, relative, 'selected source association');
    assert.equal(list.filter(o => o.sourcePath === relative).length, 1, 'unique selected source association');
  }
  const parsed = parsedObjects.find(o => o.objectName === 'dtc:topology:rule');
  const html = readFileSync(path.join(legacyRoot, relative), 'utf8');
  assert.equal(sha(html), proposal.bindings.primary.sha256, 'selected raw page');
  validateVersion(html);
  const allSections = sections(html);
  for (const id of ['fields', 'fields-list', 'restrictions']) assert.equal(allSections.filter(s => s.id === id).length, 1, `unique ${id}`);
  const restrictions = allSections.find(s => s.id === 'restrictions').html;
  assert.deepEqual([...restrictions.matchAll(/<li><p>([\s\S]*?)<\/p><\/li>/g)].map(m => plainText(m[1])), proposal.sourceRestrictions.unsupportedOperations);
  assert.ok(plainText(restrictions).includes(proposal.sourceRestrictions.evidence));
  const table = allSections.find(s => s.id === 'fields-list').html;
  const rows = [...table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]
    .map(m => [...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c => plainText(c[1])));
  assert.deepEqual(rows[0], ['Field', 'Type', 'Req', 'R/O', 'Base', 'Search']);
  const operation = openapi.paths['/dtc:topology:rule'];
  assert.deepEqual(Object.keys(operation), ['get']);
  assert.equal(openapi.components.schemas.DtcTopologyRuleCreate, undefined);
  assert.equal(operation.get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref, '#/components/schemas/DtcTopologyRuleResponse');
  const put = openapi.paths['/{object_reference}'].put;
  assert.equal(put.operationId, 'updateObjectReference');
  assert.ok(put['x-wapi-supported-objects'].includes('dtc:topology:rule'));
  assert.equal(put.requestBody.content['application/json'].schema.oneOf.filter(s => s.$ref === '#/components/schemas/DtcTopologyRuleUpdate').length, 1);
  const projected = structuredClone(openapi), assignments = [];
  for (const [i, group] of proposal.approvalGroups.entries()) {
    const field = ['dest_type', 'return_type'][i];
    const values = i === 0 ? ['POOL', 'SERVER'] : ['NOERR', 'NXDOMAIN', 'REGULAR'];
    assert.equal(group.status, 'awaiting-exact-approval');
    assert.equal(group.independentApproval, true);
    assert.equal(group.source.object, 'dtc:topology:rule');
    assert.equal(group.source.field, field);
    assert.equal(group.source.group, 'fields');
    assert.equal(group.entries.length, 2);
    const fields = parsed.fields.filter(f => f.name === field);
    assert.equal(fields.length, 1, 'unique parsed field');
    assert.equal(fields[0].mode, 'field');
    assert.equal(fields[0].type, `String. Valid values are: ${values.join(' ')}`);
    assert.deepEqual({ ...fields[0].schema, description: fields[0].description }, group.entries[0].before);
    assert.equal(allSections.filter(s => s.id === group.groupId).length, 1, 'unique field section');
    const leaf = allSections.find(s => s.id === group.groupId);
    assert.equal(sections(leaf.html).length, 1);
    assert.ok(plainText(leaf.html).includes(group.source.createEvidence));
    assert.ok(plainText(leaf.html).includes(group.source.searchEvidence));
    assert.deepEqual(rows.filter(r => r[0] === field), [[field, 'String', group.source.fieldsList.required, 'N', 'N', 'N/A']]);
    assert.ok(!operation.get['x-wapi-searchable-fields'].includes(field));
    const proof = reviewField(html, group.source);
    assert.equal(proof.structuralReason, 'recognized-strict-source-profile');
    assert.equal(proof.fieldSectionAnchor, group.groupId);
    assert.equal(proof.signatureAnchor, `dtc:topology:rule.${field}`);
    assert.equal(proof.typeBlockSha256, group.source.typeBlockSha256);
    assert.deepEqual(proof.sourceLiteralTexts, values);
    for (const [j, e] of group.entries.entries()) {
      assert.equal(e.pointer, `#/components/schemas/DtcTopologyRule${['Response', 'Update'][j]}/properties/${field}`);
      assert.equal(e.context, ['response', 'update-request'][j]);
      assert.equal(e.changeKind, 'replace-existing-enum');
      assert.deepEqual(e.before.enum, [...values, i === 0 ? 'DTC' : 'DNS']);
      assert.deepEqual(at(openapi, e.pointer), e.before, `complete before ${e.pointer}`);
      assert.deepEqual(e.proposedAfter, { ...e.before, enum: values });
      at(projected, e.pointer).enum = [...values];
      assignments.push([at(openapi, e.pointer), values]);
    }
  }
  const differences = [];
  function diff(a, b, p = '#') {
    if (JSON.stringify(a) === JSON.stringify(b)) return;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) { differences.push(p); return; }
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], `${p}/${k}`);
  }
  diff(openapi, projected);
  assert.deepEqual(differences.sort(), entries.map(e => `${e.pointer}/enum`).sort());
  // Every check above precedes the first mutation.
  for (const [node, values] of assignments) node.enum = [...values];
  assert.equal(canonical(openapi), canonical(projected));
  return openapi;
}
