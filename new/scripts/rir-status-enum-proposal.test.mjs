import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { plainText } from './render-appliance-field-reference.mjs';
import { validateVersion } from './inventory-active-search.mjs';
import { readRirStatusBaseline } from './rir-status-baseline.mjs';

const read = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const sha = s => createHash('sha256').update(s).digest('hex');
const bindings = {
  contract: { path: 'new/src/openapi.json', sha256: 'dc4f4229ac00fec534149abb8d602f7755cc2900cc55d4df243207e77da96a54' },
  comparison: { path: 'new/sources/wapi-2.13.7.manual-enum-schema-comparison.json', sha256: '8323f985554aa75b6ab37a9019a4fc56d6928fb1a8eb509c9046d1d59de28213' },
  reviewer: { path: 'new/sources/wapi-2.13.7.manual-enum-source-review.json', sha256: 'f2ce7120c6e5fdbe8d1c4f37a4d5b3736a61d0296387a6930e35ba44e2af1039' },
  impact: { path: 'new/sources/wapi-2.13.7.enum-extraction-impact.json', sha256: '8d1ebd3dbe78ee2b9a8c479ffb11e1cff1e57a38d253a3007de3e336e17b2449' },
};
// Fixed independently of the proposal: object, schema, group, status/action/flag locations and raw hash.
const specs = [
  ['network', 'Network', 'ipv4-concrete', [1736,1757], [1710,1735], 3165, 'eee03289ffbce65dfde3fb8fb7253015eac6863d57ccfebe835407b2f7db85a2'],
  ['networkcontainer', 'Networkcontainer', 'ipv4-concrete', [1386,1407], [1360,1385], 2475, '926c5526920846a14ed6ea87919216d576f1789f02d66d7f99a93b620097bc32'],
  ['networktemplate', 'Networktemplate', 'ipv4-template', [946,967], [924,945], 1676, 'a33d5f0334d063dbc91e59a95c1c7aa8ee02afb701c9c7e71562f3c766bb500c'],
  ['ipv6network', 'Ipv6network', 'ipv6-concrete', [1241,1262], [1215,1240], 2255, '2dcdc83c9f76188213ec44042779b939f185c6b4cb477b41b9b85ffd5caa0c09'],
  ['ipv6networkcontainer', 'Ipv6networkcontainer', 'ipv6-concrete', [973,994], [947,972], 1715, '28cfd8e99f60a978174b3dc7546ac2941ba7232f80743aaa07e76cffc0fb81de'],
  ['ipv6networktemplate', 'Ipv6networktemplate', 'ipv6-template', [639,660], [617,638], 1118, 'cf1a6577b064812b3be948b0172e02cc954db14fa574e74cea58363ba831159c'],
].map(([object,schema,groupId,lines,actionLines,flagsLine,hash]) => ({
  object,schema,groupId,lines,actionLines,flagsLine,hash,
  path: `current/10.113.21.71/wapidoc/objects/${object}.html`,
}));
const inputs = Object.fromEntries(Object.entries(bindings).map(([k,b]) => [k,k === 'contract' ? readRirStatusBaseline().toString('utf8') : read(b.path)]));
const contract = JSON.parse(inputs.contract);
const cohorts = [JSON.parse(inputs.comparison).rows, JSON.parse(inputs.reviewer).rows, JSON.parse(inputs.impact).occurrences];
const values = ['NOT_REGISTERED','REGISTERED'];
const typeHash = 'ce6a440798a401c2a61b93bd033008b11964ab2b4094c317b34e70f826b4e834';
const field = 'rir_registration_status';
const contexts = ['Create','Response','Update'];
const at = (o,p) => p.slice(2).split('/').reduce((n,k) => n[k],o);
const pointersFor = s => contexts.map(c => `#/components/schemas/${s.schema}${c}/properties/${field}`);
const pointers = specs.flatMap(pointersFor);
const actionPointers = specs.flatMap(s => (s.object.endsWith('template') ? contexts : ['Create','Update'])
  .map(c => `#/components/schemas/${s.schema}${c}/properties/rir_registration_action`));
const identity = s => ({ object:s.object, field, group:'fields', sourceReference:`${s.path}#${s.object}.${field}` });
const idFor = s => `2.13.7:${s.object}:objects/${s.object}.html:${s.object}.${field}:fields:::${field}`;
const removed = s => s.object.startsWith('ipv6') ? ['IP','RIR'] : ['RIR'];
const bounded = (html,id,lines) => {
  const leaves = sections(html).filter(x => x.id === id);
  assert.equal(leaves.length,1);
  assert.equal(sections(leaves[0].html).length,1);
  assert.equal(html.split('\n').slice(lines[0]-1,lines[1]).join('\n'),leaves[0].html.trimEnd());
  return leaves[0].html;
};
function sourceProof(html,s) {
  validateVersion(html);
  const proof = reviewField(html,identity(s));
  assert.equal(proof.structuralReason,'recognized-strict-source-profile');
  assert.equal(proof.fieldSectionAnchor,'rir-registration-status');
  assert.equal(proof.signatureAnchor,`${s.object}.${field}`);
  assert.equal(proof.typeBlockSha256,typeHash);
  assert.deepEqual(proof.sourceLiteralTexts,values);
  const status = plainText(bounded(html,'rir-registration-status',s.lines)).replace(/\s+/g,' ');
  assert.ok(status.includes('The default value is NOT_REGISTERED.'));
  assert.ok(status.includes('The field is not available for search.'));
  assert.ok(!status.includes('not readable'));
  const tables = sections(html).filter(x => x.id === 'fields-list');
  assert.equal(tables.length,1);
  const rows = [...tables[0].html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]
    .map(m => [...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c => plainText(c[1])));
  assert.deepEqual(rows[0],['Field','Type','Req','R/O','Base','Search']);
  assert.deepEqual(rows.filter(r => r[0] === field),[[field,'String','N','N','N','N/A']]);
  assert.ok(html.split('\n').slice(s.flagsLine-1,s.flagsLine+6).join('\n').includes(`<p>${field}</p>`));
  const actionHtml = bounded(html,'rir-registration-action',s.actionLines);
  const action = plainText(actionHtml).replace(/\s+/g,' ');
  const template = s.object.endsWith('template');
  assert.deepEqual([...actionHtml.matchAll(/<li><p>(.*?)<\/p><\/li>/g)].map(m=>m[1]),
    template ? ['CREATE','NONE'] : ['CREATE','DELETE','MODIFY','NONE']);
  assert.ok(action.includes(`The default value is ${template ? 'NONE' : 'undefined'}.`));
  assert.ok(action.includes('The field is not available for search.'));
  assert.equal(action.includes('rir_registration_action is not readable.'),!template);
  const restrictions = sections(html).filter(x => x.id === 'restrictions');
  assert.equal(restrictions.length,s.object.endsWith('network') ? 0 : 1);
  if (restrictions.length) {
    assert.deepEqual([...restrictions[0].html.matchAll(/<li><p>(.*?)<\/p><\/li>/g)].map(m=>plainText(m[1])),
      template ? ['Scheduling','CSV export'] : ['CSV export']);
    assert.equal(plainText(restrictions[0].html).includes('The object cannot be managed on Cloud Platform members.'),template);
  }
  return proof;
}
const expected = {
  formatVersion:1, version:'2.13.7', status:'awaiting-exact-approval', bindings,
  limitations:[
    'Analysis only: no approval, new reader, apply mechanism, generator change, runtime, external or live operation.',
    'Full current contract SHA is pinned; any future transition requires separate review and an explicit proof transition.',
    'Four independent approval groups; no group approval authorizes another group.',
    'Only existing status enum arrays narrow. Preserve all nonenum nodes, metadata, defaults, required lists and operations, including response consumers.',
    'Schema-only labels are not proven invalid wire values; compatibility and server acceptance or emission remain unknown.',
    'Action unreadability belongs to action, not status. R/O N and absent prohibitions do not prove safe arbitrary writes.',
    'Bounded status/action evidence establishes no coupling, inheritance, registry synchronization or runtime effects.',
    'Containers disallow CSV export; templates disallow Scheduling, CSV export and Cloud Platform management. Missing network Restrictions sections do not prove unrestricted operations.',
    'POST/GET and generic PUT references are schema observations only, not operation safety or permission.',
  ],
  excludedActionPointers:actionPointers,
  approvalGroups:['ipv4-concrete','ipv4-template','ipv6-concrete','ipv6-template'].map(groupId => ({
    groupId,status:'awaiting-exact-approval',independentApproval:true,
    sources:specs.filter(s=>s.groupId===groupId).map(s=>({
      ...identity(s),id:idFor(s),primary:{path:s.path,sha256:s.hash},
      sectionAnchor:'rir-registration-status',signatureAnchor:`${s.object}.${field}`,lines:s.lines,
      strictProfile:'recognized-strict-source-profile',typeBlockSha256:typeHash,
      documentedType:'String',documentedValues:values,defaultValue:'NOT_REGISTERED',
      defaultEvidence:'The default value is NOT_REGISTERED.',searchable:false,
      searchEvidence:'The field is not available for search.',
      fieldsListLines:[s.flagsLine,s.flagsLine+6],
      fieldsList:{type:'String',required:'N',readOnly:'N',base:'N',search:'N/A'},
      actionDistinction:{lines:s.actionLines,values:s.object.endsWith('template')?['CREATE','NONE']:['CREATE','DELETE','MODIFY','NONE'],
        defaultValue:s.object.endsWith('template')?'NONE':'undefined',explicitlyNotReadable:!s.object.endsWith('template'),excluded:true},
    })),
    entries:specs.filter(s=>s.groupId===groupId).flatMap(s=>pointersFor(s).map((pointer,i)=>({
      pointer,sourceId:idFor(s),context:['create-request','response','update-request'][i],
      before:at(contract,pointer),proposedAfter:{...at(contract,pointer),enum:values},
      changeKind:'replace-existing-enum',enumDomainEffect:'narrows-existing-enum',
      valuesAddedToEnumDefinition:[],valuesRemovedFromEnumDefinition:removed(s),
    }))),
  })),
};
const text = read('new/sources/wapi-2.13.7.rir-status-enum-proposal.json');
const proposal = JSON.parse(text);
const validate = p => assert.deepEqual(p,expected);
test('exact serialization, full hashes, eighteen fixed targets and four pending groups',()=>{
  assert.equal(sha(text),'51ca4cea96b1deac55f39e61bdd3c415801aa79aa265b7bb95a9a2553ab6c543');
  validate(proposal);
  assert.equal(text,JSON.stringify(expected,null,2)+'\n');
  for(const [k,b] of Object.entries(bindings)) assert.equal(sha(inputs[k]),b.sha256);
  assert.equal(contract.info.version,'2.13.7');
  assert.deepEqual(proposal.approvalGroups.map(g=>g.entries.length),[6,3,6,3]);
  assert.equal(new Set(pointers).size,18);
  assert.equal(new Set(actionPointers).size,14);
});
test('six independent primary extractions, exact flags/defaults, bounded action distinctions and unique joins',()=>{
  for(const s of specs) {
    const html=read(s.path); assert.equal(sha(html),s.hash); sourceProof(html,s);
    for(const rows of cohorts) {
      const matches=rows.filter(r=>r.id===idFor(s)); assert.equal(matches.length,1);
      assert.equal(rows.filter(r=>Object.entries(identity(s)).every(([k,v])=>r[k]===v)).length,1);
      const row=matches[0];
      for(const [k,v] of Object.entries(identity(s))) assert.equal(row[k],v);
      if(rows !== cohorts[2]) {
        assert.deepEqual(row.sourceLiteralTexts,values);
        assert.equal(row.typeBlockSha256,typeHash);
        assert.equal(row.signatureAnchor,`${s.object}.${field}`);
      }
      if(row.nodes) {
        assert.deepEqual(row.nodes.map(n=>n.pointer).sort(),pointersFor(s).sort());
        for(const n of row.nodes) {
          assert.equal(rows.filter(r=>r.nodes?.some(x=>x.pointer===n.pointer)).length,1);
          assert.equal(at(contract,n.pointer).type,'string');
          assert.deepEqual(at(contract,n.pointer).enum,[...values,...removed(s)]);
          if(n.observedEnum) assert.deepEqual(n.observedEnum,[...values,...removed(s)]);
          if(n.schemaOnlyValues) assert.deepEqual(n.schemaOnlyValues,removed(s));
          if(n.sourceOnlyValues) assert.deepEqual(n.sourceOnlyValues,[]);
        }
      }
    }
  }
});
function diff(a,b,p='#') {
  if(JSON.stringify(a)===JSON.stringify(b)) return [];
  if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)||Array.isArray(b)) return [p];
  return [...new Set([...Object.keys(a),...Object.keys(b)])].flatMap(k=>diff(a[k],b[k],p+'/'+k));
}
test('all sixteen subsets change only selected enum roots; all other fields/actions and inputs unchanged',()=>{
  const original=JSON.stringify(contract), sourceCopies=specs.map(s=>read(s.path));
  for(let mask=0;mask<16;mask++) {
    const copy=structuredClone(contract);
    const entries=proposal.approvalGroups.filter((g,i)=>mask&(1<<i)).flatMap(g=>g.entries);
    for(const e of entries) {
      assert.deepEqual(e.before,at(contract,e.pointer));
      assert.deepEqual(diff(e.before,e.proposedAfter),['#/enum']);
      at(copy,e.pointer).enum=[...e.proposedAfter.enum];
    }
    assert.deepEqual(diff(contract,copy).sort(),entries.map(e=>e.pointer+'/enum').sort());
    for(const p of actionPointers) assert.deepEqual(at(copy,p),at(contract,p));
  }
  assert.equal(JSON.stringify(contract),original);
  assert.deepEqual(specs.map(s=>read(s.path)),sourceCopies);
});
test('POST create, GET response, no status search and generic PUT references are observations only',()=>{
  for(const s of specs) {
    const path=contract.paths['/'+s.object];
    const post=path.post.requestBody.content['application/json'].schema;
    assert.equal((post.oneOf??[post]).filter(x=>x.$ref===`#/components/schemas/${s.schema}Create`).length,1);
    assert.equal(path.get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref,`#/components/schemas/${s.schema}Response`);
    assert.ok(!path.get['x-wapi-searchable-fields'].includes(field));
    const put=contract.paths['/{object_reference}'].put;
    assert.equal(put.operationId,'updateObjectReference');
    assert.ok(put['x-wapi-supported-objects'].includes(s.object));
    assert.equal(put.requestBody.content['application/json'].schema.oneOf.filter(x=>x.$ref===`#/components/schemas/${s.schema}Update`).length,1);
  }
});
test('protected approved20/SNMP3/SIP3/topology4/date37/original2/nonstring2 do not overlap',()=>{
  for(const [name,count] of [['additional-enum-approval',20],['snmp-version-enum-approval',3],['sip-transport-enum-approval',3],['topology-rule-enum-approval',4],['date-enum-approval',37]]) {
    const path=name==='date-enum-approval'?`new/sources/wapi-2.13.7-${name}.json`:`new/sources/wapi-2.13.7.${name}.json`;
    const targets=JSON.parse(read(path)).targets; assert.equal(targets.length,count);
    assert.ok(targets.every(t=>!pointers.includes(t.pointer)));
  }
  const excluded=JSON.parse(read('new/sources/wapi-2.13.7.additional-enum-proposal.json')).excluded;
  for(const key of ['originalReviewPointers','nonStringPointers']) {
    assert.equal(excluded[key].length,2); assert.ok(excluded[key].every(p=>!pointers.includes(p)));
  }
});
for(const [name,mutate] of Object.entries({
  approval:p=>{p.status='approved';},groupApproval:p=>{p.approvalGroups[0].status='approved';},
  group:p=>{p.approvalGroups[0].groupId='ipv6-concrete';},merged:p=>p.approvalGroups.pop(),
  independent:p=>{p.approvalGroups[0].independentApproval=false;},
  missing:p=>p.approvalGroups[0].entries.pop(),duplicate:p=>p.approvalGroups[0].entries.push(p.approvalGroups[0].entries[0]),
  target:p=>{p.approvalGroups[0].entries[0].pointer=actionPointers[0];},
  type:p=>{p.approvalGroups[0].entries[0].proposedAfter.type='number';},
  metadata:p=>{p.approvalGroups[0].entries[0].proposedAfter.readOnly=true;},
  default:p=>{p.approvalGroups[0].entries[0].proposedAfter.default='REGISTERED';},
  before:p=>{p.approvalGroups[0].entries[0].before.description='wrong';},
  literal:p=>p.approvalGroups[0].entries[0].proposedAfter.enum.push('RIR'),
  source:p=>{p.approvalGroups[0].sources[0].id+='wrong';},
  signature:p=>{p.approvalGroups[0].sources[0].signatureAnchor+='wrong';},
  sourceDefault:p=>{p.approvalGroups[0].sources[0].defaultValue='REGISTERED';},
  flags:p=>{p.approvalGroups[0].sources[0].fieldsList.readOnly='Y';},
  typeHash:p=>{p.approvalGroups[0].sources[0].typeBlockSha256='0'.repeat(64);},
  primaryHash:p=>{p.approvalGroups[0].sources[0].primary.sha256='0'.repeat(64);},
  exclusions:p=>p.excludedActionPointers.pop(),
  ...Object.fromEntries(Object.keys(bindings).map(k=>[`${k}Hash`,p=>{p.bindings[k].sha256='0'.repeat(64);}]))
})) test(`reject artifact drift: ${name}`,()=>{const p=structuredClone(proposal);mutate(p);assert.throws(()=>validate(p));});
test('reject source identity, type/literal/default/flags/action/version drift',()=>{
  for(const s of specs) {
    const html=read(s.path);
    for(const bad of [
      html+html,html.replace('id="rir-registration-status"','id="wrong"'),
      html.replace(`id="${s.object}.${field}"`,'id="wrong"'),
      html.replace('<li><p>REGISTERED</p></li>','<li><p>RIR</p></li>'),
      html.replace('<em>NOT_REGISTERED</em>','<em>REGISTERED</em>'),
      html.replaceAll('<td><p>N/A</p></td>','<td><p>Y</p></td>'),
      html.replace('<li><p>CREATE</p></li>','<li><p>WRONG</p></li>'),
      html.replaceAll('Infoblox WAPI 2.13.7 documentation','Infoblox WAPI 2.14 documentation'),
    ]) assert.throws(()=>sourceProof(bad,s));
  }
});
