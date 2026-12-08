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
const proposalURL = new URL('../sources/wapi-2.13.7.rir-status-enum-proposal.json', import.meta.url);
const approvalURL = new URL('../sources/wapi-2.13.7.rir-status-enum-approval.json', import.meta.url);
const groups = ['ipv4-concrete', 'ipv4-template', 'ipv6-concrete', 'ipv6-template'];
const specs = [
  ['network', 'Network', 0], ['networkcontainer', 'Networkcontainer', 0],
  ['networktemplate', 'Networktemplate', 1], ['ipv6network', 'Ipv6network', 2],
  ['ipv6networkcontainer', 'Ipv6networkcontainer', 2], ['ipv6networktemplate', 'Ipv6networktemplate', 3],
];
const field = 'rir_registration_status';
const values = ['NOT_REGISTERED', 'REGISTERED'];
const contexts = ['Create', 'Response', 'Update'];
const pointersFor = (schema, name = field, cs = contexts) => cs.map(c => `#/components/schemas/${schema}${c}/properties/${name}`);

// Fixed eighteen-node transition: validate every source and target before assigning.
export function applyApprovedRirStatusEnums(openapi, { legacyRoot, objects, parsedObjects }) {
  const proposalBytes = readFileSync(proposalURL), approvalBytes = readFileSync(approvalURL);
  assert.equal(sha(proposalBytes), '51ca4cea96b1deac55f39e61bdd3c415801aa79aa265b7bb95a9a2553ab6c543', 'sealed pending proposal');
  assert.equal(sha(approvalBytes), '07f2d3102dceb27a1188b6162f6c372728a240764f7126c4995c40ca94139d5e', 'sealed exact approval');
  const proposal = JSON.parse(proposalBytes), approval = JSON.parse(approvalBytes);
  assert.equal(proposal.status, 'awaiting-exact-approval');
  assert.equal(proposal.version, '2.13.7');
  assert.equal(approval.version, '2.13.7');
  assert.equal(approval.status, 'approved-exact-enums');
  assert.equal(approval.decisionRecord, 'RIR_STATUS_ENUM_APPROVAL.md');
  assert.equal(approval.baselineCommit, '5628a891e8f17ca50c7926bcfc0f39afb1cb73e4');
  assert.deepEqual(approval.userResponses, ['Approve both IPv4 groups', 'Approve both IPv6 groups']);
  assert.deepEqual(approval.approvedGroups, groups);
  assert.deepEqual(proposal.approvalGroups.map(g => g.groupId), groups);
  assert.deepEqual(proposal.approvalGroups.map(g => g.entries.length), [6, 3, 6, 3]);
  assert.deepEqual(approval.proposal, { path: 'new/sources/wapi-2.13.7.rir-status-enum-proposal.json', sha256: sha(proposalBytes) });
  const entries = proposal.approvalGroups.flatMap(g => g.entries);
  const pointers = specs.flatMap(([, schema]) => pointersFor(schema));
  assert.equal(new Set(entries.map(e => e.pointer)).size, 18);
  assert.deepEqual(entries.map(e => e.pointer), pointers);
  const actions = specs.flatMap(([object, schema]) => pointersFor(schema, 'rir_registration_action', object.endsWith('template') ? contexts : ['Create', 'Update']));
  assert.equal(new Set(actions).size, 14);
  assert.deepEqual(proposal.excludedActionPointers, actions);
  assert.ok(actions.every(p => !pointers.includes(p)));
  assert.deepEqual(approval.targets, proposal.approvalGroups.flatMap(g => g.entries.map(({ pointer, sourceId, context, changeKind }) => ({ groupId: g.groupId, pointer, sourceId, context, changeKind }))));
  assert.equal(sha(canonical(openapi)), 'dc4f4229ac00fec534149abb8d602f7755cc2900cc55d4df243207e77da96a54', 'fresh complete pre-RIR contract');
  const projected = structuredClone(openapi), assignments = [];
  for (const [object, schema, groupIndex] of specs) {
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
    assert.equal(fields[0].type, 'String. Valid values are: NOT_REGISTERED REGISTERED');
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
    assert.equal(proof.fieldSectionAnchor, 'rir-registration-status');
    assert.equal(proof.signatureAnchor, `${object}.${field}`);
    assert.equal(proof.typeBlockSha256, 'ce6a440798a401c2a61b93bd033008b11964ab2b4094c317b34e70f826b4e834');
    assert.deepEqual(proof.sourceLiteralTexts, values);
    const status = plainText(bounded('rir-registration-status', source.lines)).replace(/\s+/g, ' ');
    assert.ok(status.includes('The default value is NOT_REGISTERED.'));
    assert.ok(status.includes('The field is not available for search.'));
    assert.ok(!status.includes('not readable'));
    const tables = all.filter(s => s.id === 'fields-list');
    assert.equal(tables.length, 1);
    const rows = [...tables[0].html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map(m => [...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c => plainText(c[1])));
    assert.deepEqual(rows[0], ['Field', 'Type', 'Req', 'R/O', 'Base', 'Search']);
    assert.deepEqual(rows.filter(r => r[0] === field), [[field, 'String', 'N', 'N', 'N', 'N/A']]);
    assert.ok(html.split('\n').slice(source.fieldsListLines[0] - 1, source.fieldsListLines[1]).join('\n').includes(`<p>${field}</p>`));
    const template = object.endsWith('template');
    const actionHtml = bounded('rir-registration-action', source.actionDistinction.lines);
    const action = plainText(actionHtml).replace(/\s+/g, ' ');
    assert.deepEqual([...actionHtml.matchAll(/<li><p>(.*?)<\/p><\/li>/g)].map(m => m[1]), template ? ['CREATE', 'NONE'] : ['CREATE', 'DELETE', 'MODIFY', 'NONE']);
    assert.ok(action.includes(`The default value is ${template ? 'NONE' : 'undefined'}.`));
    assert.ok(action.includes('The field is not available for search.'));
    assert.equal(action.includes('rir_registration_action is not readable.'), !template);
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
    for (const [i, pointer] of pointersFor(schema).entries()) {
      const matches = group.entries.filter(e => e.pointer === pointer);
      assert.equal(matches.length, 1);
      const e = matches[0];
      assert.equal(e.sourceId, source.id);
      assert.equal(e.context, ['create-request', 'response', 'update-request'][i]);
      assert.equal(e.changeKind, 'replace-existing-enum');
      assert.deepEqual(e.before.enum, [...values, ...(object.startsWith('ipv6') ? ['IP', 'RIR'] : ['RIR'])]);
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
  for (const p of actions) assert.deepEqual(at(projected, p), at(openapi, p));
  for (const [node, next] of assignments) node.enum = [...next];
  assert.equal(canonical(openapi), canonical(projected));
  return openapi;
}
