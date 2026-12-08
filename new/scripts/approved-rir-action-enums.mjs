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
const proposalURL = new URL('../sources/wapi-2.13.7.rir-action-enum-proposal.json', import.meta.url);
const approvalURL = new URL('../sources/wapi-2.13.7.rir-action-enum-approval.json', import.meta.url);
const groups = ['ipv4-concrete', 'ipv4-template', 'ipv6-concrete', 'ipv6-template'];
const specs = [
  ['network', 'Network', 0], ['networkcontainer', 'Networkcontainer', 0],
  ['networktemplate', 'Networktemplate', 1], ['ipv6network', 'Ipv6network', 2],
  ['ipv6networkcontainer', 'Ipv6networkcontainer', 2], ['ipv6networktemplate', 'Ipv6networktemplate', 3],
];
const field = 'rir_registration_action';
const contexts = ['Create', 'Response', 'Update'];
const pointersFor = (schema, name = field, cs = contexts) => cs.map(c => `#/components/schemas/${schema}${c}/properties/${name}`);
const actionContexts = object => object.endsWith('template') ? contexts : ['Create', 'Update'];

// Fixed fourteen-node transition: validate every source and target before assigning.
export function applyApprovedRirActionEnums(openapi, { legacyRoot, objects, parsedObjects }) {
  const proposalBytes = readFileSync(proposalURL), approvalBytes = readFileSync(approvalURL);
  assert.equal(sha(proposalBytes), '5f8c01014b8acaa619255b9635a9439c370fd4acb319f5ea176c05d2309b5c89', 'sealed pending proposal');
  assert.equal(sha(approvalBytes), 'ef427981cf26ebc83eb9a3c99a2e165a7917087319e8bbebe98bfec9c3dbc934', 'sealed exact approval');
  const proposal = JSON.parse(proposalBytes), approval = JSON.parse(approvalBytes);
  assert.equal(proposal.status, 'awaiting-exact-approval');
  assert.equal(proposal.version, '2.13.7');
  assert.equal(approval.version, '2.13.7');
  assert.equal(approval.status, 'approved-exact-enums');
  assert.equal(approval.decisionRecord, 'RIR_ACTION_ENUM_APPROVAL.md');
  assert.equal(approval.baselineCommit, 'be8ca051702c5077ced24fa11e04332322890781');
  assert.deepEqual(approval.userResponses, ['Approve both IPv4 action groups', 'Approve both IPv6 action groups']);
  assert.deepEqual(approval.approvedGroups, groups);
  assert.deepEqual(proposal.approvalGroups.map(g => g.groupId), groups);
  assert.deepEqual(proposal.approvalGroups.map(g => g.entries.length), [4, 3, 4, 3]);
  assert.deepEqual(approval.proposal, { path: 'new/sources/wapi-2.13.7.rir-action-enum-proposal.json', sha256: sha(proposalBytes) });
  const entries = proposal.approvalGroups.flatMap(g => g.entries);
  const pointers = specs.flatMap(([object, schema]) => pointersFor(schema, field, actionContexts(object)));
  assert.equal(new Set(entries.map(e => e.pointer)).size, 14);
  assert.deepEqual(entries.map(e => e.pointer), pointers);
  const statuses = specs.flatMap(([, schema]) => pointersFor(schema, 'rir_registration_status'));
  const controls = specs.flatMap(([object, schema]) => pointersFor(schema, 'send_rir_request', actionContexts(object)));
  assert.deepEqual(proposal.excludedStatusPointers, statuses);
  assert.deepEqual(proposal.excludedControlPointers, controls);
  assert.deepEqual(proposal.excludedNodes.map(e => e.pointer), [...statuses, ...controls]);
  assert.equal(proposal.excludedResizeInputs.length, 2);
  for (const [i, excluded] of proposal.excludedResizeInputs.entries()) {
    assert.equal(excluded.object, specs[i][0]);
    assert.equal(excluded.function, 'resize');
    const functions = openapi.paths['/' + excluded.object].post['x-wapi-functions'].filter(f => f.name === 'resize');
    assert.equal(functions.length, 1);
    assert.deepEqual(functions[0], excluded.metadata);
    assert.equal(excluded.pointer, functions[0].inputSchema + '/properties/send_rir_request');
  }
  const excludedNodes = [...proposal.excludedNodes, ...proposal.excludedResizeInputs];
  for (const e of excludedNodes) {
    assert.ok(!pointers.includes(e.pointer));
    assert.deepEqual(at(openapi, e.pointer), e.before, 'complete excluded before node');
  }
  assert.deepEqual(approval.targets, proposal.approvalGroups.flatMap(g => g.entries.map(({ pointer, sourceId, context, changeKind }) => ({ groupId: g.groupId, pointer, sourceId, context, changeKind }))));
  assert.equal(sha(canonical(openapi)), 'aee88a7dbb908ee90ed449442a3da69c391adc10d03c322af8ff0233c9e1bdb8', 'fresh complete pre-action contract');
  const projected = structuredClone(openapi), assignments = [];
  for (const [object, schema, groupIndex] of specs) {
    const template = object.endsWith('template');
    const values = template ? ['CREATE', 'NONE'] : ['CREATE', 'DELETE', 'MODIFY', 'NONE'];
    const group = proposal.approvalGroups[groupIndex];
    assert.equal(group.status, 'awaiting-exact-approval');
    assert.equal(group.independentApproval, true);
    const sources = group.sources.filter(s => s.object === object);
    assert.equal(sources.length, 1);
    const source = sources[0], relative = `objects/${object}.html`;
    assert.equal(source.field, field);
    assert.equal(source.group, 'fields');
    assert.equal(source.sourceReference, `current/10.113.21.71/wapidoc/${relative}#${object}.${field}`);
    for (const list of [objects, parsedObjects]) {
      const matches = list.filter(o => o.objectName === object);
      assert.equal(matches.length, 1, 'unique selected object');
      assert.equal(matches[0].sourcePath, relative);
      assert.equal(list.filter(o => o.sourcePath === relative).length, 1, 'unique selected source');
    }
    const parsed = parsedObjects.find(o => o.objectName === object);
    const fields = parsed.fields.filter(f => f.name === field);
    assert.equal(fields.length, 1);
    assert.equal(fields[0].mode, 'field');
    assert.equal(fields[0].type, 'String. Valid values are: ' + values.join(' '));
    const html = readFileSync(path.join(legacyRoot, relative), 'utf8');
    assert.equal(sha(html), source.primary.sha256, 'selected raw page');
    validateVersion(html);
    const all = sections(html);
    const bounded = (id, lines) => {
      const matches = all.filter(s => s.id === id);
      assert.equal(matches.length, 1);
      assert.equal(sections(matches[0].html).length, 1);
      assert.equal(html.split('\n').slice(lines[0] - 1, lines[1]).join('\n'), matches[0].html.trimEnd());
      return matches[0].html;
    };
    const proof = reviewField(html, source);
    assert.equal(proof.structuralReason, 'recognized-strict-source-profile');
    assert.equal(proof.fieldSectionAnchor, 'rir-registration-action');
    assert.equal(proof.signatureAnchor, `${object}.${field}`);
    assert.equal(proof.typeBlockSha256, template ? 'e22b5ad6ba3e1f2cceaa1ec0968e754844881584813f223e007f2ad1b3ff4d5c' : '98509da80fb14de660ddc2e204ed97ad5784ca5b2b58c4501b2f8df182d83219');
    assert.equal(proof.typeBlockSha256, source.typeBlockSha256);
    assert.deepEqual(proof.sourceLiteralTexts, values);
    const action = plainText(bounded('rir-registration-action', source.lines)).replace(/\s+/g, ' ');
    assert.ok(action.includes(`The default value is ${template ? 'NONE' : 'undefined'}.`));
    assert.ok(action.includes('The field is not available for search.'));
    assert.equal(action.includes('rir_registration_action is not readable.'), !template);
    const tables = all.filter(s => s.id === 'fields-list');
    assert.equal(tables.length, 1);
    const rows = [...tables[0].html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map(m => [...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c => plainText(c[1])));
    assert.deepEqual(rows[0], ['Field', 'Type', 'Req', 'R/O', 'Base', 'Search']);
    assert.deepEqual(rows.filter(r => r[0] === field), [[field, 'String', 'N', 'N', 'N', 'N/A']]);
    assert.ok(html.split('\n').slice(source.fieldsListLines[0] - 1, source.fieldsListLines[1]).join('\n').includes(`<p>${field}</p>`));
    const control = plainText(bounded('send-rir-request', source.requestControl.lines)).replace(/\s+/g, ' ');
    assert.ok(control.includes(`The default value is ${template ? 'False' : 'undefined'}.`));
    assert.ok(control.includes('The field is not available for search.'));
    assert.equal(control.includes('send_rir_request is not readable.'), !template);
    for (const name of [field, 'send_rir_request']) {
      assert.equal(Object.hasOwn(openapi.components.schemas[schema + 'Response'].properties, name), template);
    }
    const restrictions = all.filter(s => s.id === 'restrictions');
    assert.equal(restrictions.length, object.endsWith('network') ? 0 : 1);
    if (restrictions.length) {
      assert.deepEqual([...restrictions[0].html.matchAll(/<li><p>(.*?)<\/p><\/li>/g)].map(m => plainText(m[1])), template ? ['Scheduling', 'CSV export'] : ['CSV export']);
      assert.equal(plainText(restrictions[0].html).includes('The object cannot be managed on Cloud Platform members.'), template);
    }
    const operation = openapi.paths['/' + object];
    const post = operation.post.requestBody.content['application/json'].schema;
    assert.equal((post.oneOf ?? [post]).filter(s => s.$ref === `#/components/schemas/${schema}Create`).length, 1);
    assert.equal(operation.get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref, `#/components/schemas/${schema}Response`);
    assert.ok(!operation.get['x-wapi-searchable-fields'].includes(field));
    const put = openapi.paths['/{object_reference}'].put;
    assert.equal(put.operationId, 'updateObjectReference');
    assert.ok(put['x-wapi-supported-objects'].includes(object));
    assert.equal(put.requestBody.content['application/json'].schema.oneOf.filter(s => s.$ref === `#/components/schemas/${schema}Update`).length, 1);
    for (const [i, pointer] of pointersFor(schema, field, actionContexts(object)).entries()) {
      const matches = group.entries.filter(e => e.pointer === pointer);
      assert.equal(matches.length, 1);
      const e = matches[0];
      assert.equal(e.sourceId, source.id);
      assert.equal(e.context, actionContexts(object)[i]);
      assert.equal(e.changeKind, 'replace-existing-enum');
      assert.deepEqual(e.before.enum, [...values, 'RIR']);
      assert.deepEqual(at(openapi, pointer), e.before, 'complete before node');
      assert.deepEqual({ ...fields[0].schema, description: fields[0].description }, e.before);
      assert.deepEqual(e.proposedAfter, { ...e.before, enum: values });
      at(projected, pointer).enum = [...values];
      assignments.push([at(openapi, pointer), values]);
    }
  }
  const differences = [];
  function diff(a, b, p = '#') {
    if (JSON.stringify(a) === JSON.stringify(b)) return;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) { differences.push(p); return; }
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], `${p}/${k}`);
  }
  diff(openapi, projected);
  assert.deepEqual(differences.sort(), pointers.map(p => p + '/enum').sort());
  for (const e of excludedNodes) assert.deepEqual(at(projected, e.pointer), e.before);
  assert.deepEqual(projected.paths, openapi.paths);
  assert.equal(sha(canonical(projected)), 'd04e1d95b2a49f525b8a4b23e911c1a316eb863257385d787d7149250d54765f', 'independent complete projected contract');
  for (const [node, next] of assignments) node.enum = [...next];
  assert.equal(canonical(openapi), canonical(projected));
  return openapi;
}
