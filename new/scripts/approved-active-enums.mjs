import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { sections } from './compare-appliance-snapshot.mjs';
import { plainText } from './render-appliance-field-reference.mjs';
import { validateVersion } from './inventory-active-search.mjs';

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n?.[k], o);
const canonical = o => JSON.stringify(o, null, 2) + '\n';
const proposalURL = new URL('../sources/wapi-2.13.7.additional-enum-proposal.json', import.meta.url);
const approvalURL = new URL('../sources/wapi-2.13.7.additional-enum-approval.json', import.meta.url);
const proposalHash = '4025f7749f48c0c9620e596b267008f31419201edc10c229cae743672fa18abc';
const approvalHash = '573a830e6f7e5d9ea097f4d62c3dbe918c5e88c7d48ecd99364764c1f1929462';
const baselineHash = 'cbc4aab7579480115a5d42dddea410d9e8043053651450c4d60816cfcc45f20a';

// A bounded approval, not a general patch engine. No CLI, Git, writes, or bypass.
export function applyApprovedActiveEnums(openapi, { legacyRoot, objects, parsedObjects }) {
  const proposalBytes = readFileSync(proposalURL);
  const approvalBytes = readFileSync(approvalURL);
  assert.equal(sha(proposalBytes), proposalHash, 'sealed pending proposal');
  assert.equal(sha(approvalBytes), approvalHash, 'sealed exact approval');
  const proposal = JSON.parse(proposalBytes);
  const approval = JSON.parse(approvalBytes);
  assert.equal(proposal.status, 'awaiting-exact-approval');
  assert.equal(approval.status, 'approved-exact-enums');
  assert.equal(proposal.version, '2.13.7');
  assert.equal(approval.version, '2.13.7');
  assert.equal(proposal.entries.length, 20);
  assert.deepEqual(approval.targets, proposal.entries.map(({ pointer, approvalGroup, changeKind }) => ({ pointer, approvalGroup, changeKind })));
  assert.equal(new Set(approval.targets.map(t => t.pointer)).size, 20);
  assert.equal(proposal.entries.filter(e => e.approvalGroup === 'additional-19-replacements' && e.changeKind === 'replace-existing-enum').length, 19);
  assert.equal(proposal.entries.filter(e => e.approvalGroup === 'key-type-addition' && e.changeKind === 'add-new-enum-constraint').length, 1);
  assert.equal(sha(canonical(openapi)), baselineHash, 'fresh complete pre-approval contract');
  const projected = JSON.parse(JSON.stringify(openapi));
  const assignments = [];
  for (const e of proposal.entries) {
    assert.match(e.pointer, /^#\/components\/schemas\/[A-Za-z0-9]+\/properties\/[a-z_]+$/);
    assert.ok(!approval.excludedPointers.includes(e.pointer));
    assert.equal(e.before.type, 'string');
    assert.ok(e.source.documentedValues.every(v => typeof v === 'string'));
    assert.deepEqual(e.proposedAfter, { ...e.before, enum: e.source.documentedValues });
    assert.deepEqual(JSON.parse(JSON.stringify(at(openapi, e.pointer))), e.before, `before ${e.pointer}`);
    assert.equal(sha(e.source.fieldText), e.source.fieldTextSha256);
    const relative = e.source.path.replace(/^current\/[^/]+\/wapidoc\//, '');
    assert.match(relative, /^objects\/[a-zA-Z0-9_.:-]+\.html$/);
    const metadata = objects.filter(o => o.objectName === e.object);
    assert.equal(metadata.length, 1, 'unique object metadata');
    assert.equal(metadata[0].sourcePath, relative, 'selected source association');
    assert.equal(objects.filter(o => o.sourcePath === relative).length, 1);
    const parsed = parsedObjects.filter(o => o.objectName === e.object);
    assert.equal(parsed.length, 1);
    assert.equal(parsed[0].sourcePath, relative);
    const funcs = parsed[0].functions.filter(f => f.name === e.functionName);
    assert.equal(funcs.length, 1, 'unique parsed function');
    assert.equal(funcs[0].id, e.source.anchor);
    assert.equal(parsed[0].functions.filter(f => f.id === e.source.anchor).length, 1);
    const fields = funcs[0][e.direction].filter(f => f.name === e.field);
    assert.equal(fields.length, 1, 'unique directional parsed field');
    assert.equal(fields[0].text, e.source.fieldText);
    const html = readFileSync(path.join(legacyRoot, relative), 'utf8');
    assert.equal(sha(html), e.source.sha256, 'selected root raw page');
    validateVersion(html);
    const leaves = sections(html).filter(s => s.id === e.source.anchor);
    assert.equal(leaves.length, 1, 'unique source anchor');
    let section = leaves[0].html;
    assert.equal(plainText(/<h3[^>]*>([\s\S]*?)<\/h3>/i.exec(section)?.[1] || '').replace(/^\([^)]*\)\s*/, ''), e.functionName);
    if (e.functionName === 'csv_export') {
      assert.equal(e.source.anchor, 'download-csv-export');
      assert.equal(e.source.fieldContainerAnchor, 'local-file-export');
      const children = sections(section).filter(s => s.start > 0);
      assert.equal(children.length, 1);
      assert.equal(children[0].id, 'local-file-export');
      section = children[0].html;
    } else {
      assert.equal(e.source.fieldContainerAnchor, undefined);
      assert.equal(sections(section).length, 1);
    }
    const markers = [...section.matchAll(/<p>\s*<strong>(Input fields|Output fields)<\/strong>\s*<\/p>/gi)];
    assert.deepEqual(markers.map(m => m[1]), ['Input fields', 'Output fields']);
    assert.ok(['input', 'output'].includes(e.direction));
    const marker = markers[e.direction === 'input' ? 0 : 1];
    const block = section.slice(marker.index + marker[0].length, markers.find(m => m.index > marker.index)?.index);
    const matches = [...block.matchAll(/<p>\s*<strong>([^<]+)<\/strong>\s*([\s\S]*?)<\/p>/gi)].filter(m => plainText(m[1]) === e.field);
    assert.equal(matches.length, 1, 'unique raw directional field');
    assert.equal(plainText(matches[0][2]), e.source.fieldText);
    const clause = /Valid values are:\s*((?:["'‘“][^"'’”]+["'’”](?:\s*,\s*(?:(?:and|or)\s+)?|\s+(?:and|or)\s+)?)+)/.exec(e.source.fieldText);
    assert.ok(clause, 'quoted documented clause');
    const values = [...clause[1].matchAll(/["'‘“]([^"'’”]+)["'’”]/g)].map(m => m[1]);
    assert.deepEqual(values, e.source.documentedValues, 'whole documented string list');
    const links = openapi.paths['/' + e.object].post['x-wapi-functions'].filter(f => f.name === e.functionName);
    assert.equal(links.length, 1);
    assert.equal(links[0][`${e.direction}Schema`], e.pointer.split('/properties/')[0]);
    at(projected, e.pointer).enum = [...e.source.documentedValues];
    assert.deepEqual(at(projected, e.pointer), e.proposedAfter);
    assignments.push([at(openapi, e.pointer), [...e.source.documentedValues]]);
  }
  // Prove the complete projection has exactly twenty atomic enum-root changes.
  const differences = [];
  function diff(a, b, p = '#') {
    if (JSON.stringify(a) === JSON.stringify(b)) return;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) { differences.push(p); return; }
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], `${p}/${k}`);
  }
  diff(openapi, projected);
  assert.deepEqual(differences.sort(), proposal.entries.map(e => `${e.pointer}/enum`).sort());
  // No input mutation occurs until every source and every target has passed.
  for (const [node, values] of assignments) node.enum = values;
  assert.equal(canonical(openapi), canonical(projected), 'complete approved contract equality');
  return openapi;
}
