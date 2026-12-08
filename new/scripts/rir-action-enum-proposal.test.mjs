import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { plainText } from './render-appliance-field-reference.mjs';
import { readRirActionBaseline } from './rir-action-baseline.mjs';
import { validateVersion } from './inventory-active-search.mjs';

const read = p => readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const sha = s => createHash('sha256').update(s).digest('hex');
const at = (o,p) => p.slice(2).split('/').reduce((n,k)=>n[k],o);
const field = 'rir_registration_action';
const specs = [
  ['network','Network','ipv4-concrete',[1710,1735],3158,[1776,1792],'eee03289ffbce65dfde3fb8fb7253015eac6863d57ccfebe835407b2f7db85a2'],
  ['networkcontainer','Networkcontainer','ipv4-concrete',[1360,1385],2468,[1426,1442],'926c5526920846a14ed6ea87919216d576f1789f02d66d7f99a93b620097bc32'],
  ['networktemplate','Networktemplate','ipv4-template',[924,945],1669,[968,982],'a33d5f0334d063dbc91e59a95c1c7aa8ee02afb701c9c7e71562f3c766bb500c'],
  ['ipv6network','Ipv6network','ipv6-concrete',[1215,1240],2248,[1281,1297],'2dcdc83c9f76188213ec44042779b939f185c6b4cb477b41b9b85ffd5caa0c09'],
  ['ipv6networkcontainer','Ipv6networkcontainer','ipv6-concrete',[947,972],1708,[1013,1029],'28cfd8e99f60a978174b3dc7546ac2941ba7232f80743aaa07e76cffc0fb81de'],
  ['ipv6networktemplate','Ipv6networktemplate','ipv6-template',[617,638],1111,[661,675],'cf1a6577b064812b3be948b0172e02cc954db14fa574e74cea58363ba831159c'],
].map(([object,schema,groupId,lines,flagsLine,controlLines,hash])=>({
  object,schema,groupId,lines,flagsLine,controlLines,hash,
  path:`current/10.113.21.71/wapidoc/objects/${object}.html`,
}));
const bindings = {
  contract:{path:'new/src/openapi.json',sha256:'aee88a7dbb908ee90ed449442a3da69c391adc10d03c322af8ff0233c9e1bdb8'},
  comparison:{path:'new/sources/wapi-2.13.7.manual-enum-schema-comparison.json',sha256:'8323f985554aa75b6ab37a9019a4fc56d6928fb1a8eb509c9046d1d59de28213'},
  reviewer:{path:'new/sources/wapi-2.13.7.manual-enum-source-review.json',sha256:'f2ce7120c6e5fdbe8d1c4f37a4d5b3736a61d0296387a6930e35ba44e2af1039'},
  impact:{path:'new/sources/wapi-2.13.7.enum-extraction-impact.json',sha256:'8d1ebd3dbe78ee2b9a8c479ffb11e1cff1e57a38d253a3007de3e336e17b2449'},
};
const inputs=Object.fromEntries(Object.entries(bindings).map(([k,b])=>[k,k==='contract'?readRirActionBaseline().toString('utf8'):read(b.path)]));
const contract=JSON.parse(inputs.contract);
const contexts=s=>s.object.endsWith('template')?['Create','Response','Update']:['Create','Update'];
const values=s=>s.object.endsWith('template')?['CREATE','NONE']:['CREATE','DELETE','MODIFY','NONE'];
const pointersFor=(s,f=field)=>contexts(s).map(c=>`#/components/schemas/${s.schema}${c}/properties/${f}`);
const pointers=specs.flatMap(s=>pointersFor(s));
const identity=s=>({object:s.object,field,group:'fields',sourceReference:`${s.path}#${s.object}.${field}`});
const id=s=>`2.13.7:${s.object}:objects/${s.object}.html:${s.object}.${field}:fields:::${field}`;
const typeHash=s=>s.object.endsWith('template')?'e22b5ad6ba3e1f2cceaa1ec0968e754844881584813f223e007f2ad1b3ff4d5c':'98509da80fb14de660ddc2e204ed97ad5784ca5b2b58c4501b2f8df182d83219';
const defaultValue=s=>s.object.endsWith('template')?'NONE':'undefined';
const excludedStatusPointers=specs.flatMap(s=>['Create','Response','Update'].map(c=>`#/components/schemas/${s.schema}${c}/properties/rir_registration_status`));
const excludedControlPointers=specs.flatMap(s=>pointersFor(s,'send_rir_request'));
const resizeInputs=['network','networkcontainer'].map((object,i)=>{
  const matches=contract.paths['/'+object].post['x-wapi-functions'].filter(f=>f.name==='resize');
  assert.equal(matches.length,1);
  const metadata=matches[0],pointer=metadata.inputSchema+'/properties/send_rir_request';
  return {object,function:'resize',lines:i?[2004,2019]:[2520,2535],metadata,pointer,before:at(contract,pointer)};
});
const expected={
  formatVersion:1,version:'2.13.7',status:'awaiting-exact-approval',bindings,
  limitations:[
    'Analysis only; no approval, reader, hook, apply mechanism, generator change, live or external operation.',
    'Full current contract is pinned. A future transition requires explicit separate proof transition, not relaxation of this hash.',
    'Four independent pending groups; approval of one never authorizes another.',
    'Removing only RIR restricts existing domains, including template responses; wire acceptance, emission, compatibility, runtime and registry effects remain unknown.',
    'Preserve all nonenum properties, type, readability, required lists, defaults and operations. Concrete Response action remains absent; template Response action remains present.',
    'send_rir_request determines whether to send the RIR registration request. No truth table, inheritance, propagation, synchronization or safe-execution inference follows.',
    'R/O N does not mean readable. Concrete action and control are explicitly not readable with undefined defaults; templates have no bounded unreadability note and default to NONE and False respectively.',
    'POST/GET and generic PUT are context observations only, not authorization or safety claims.',
  ],
  excludedStatusPointers,excludedControlPointers,
  excludedNodes:[...excludedStatusPointers,...excludedControlPointers].map(pointer=>({pointer,before:at(contract,pointer)})),
  excludedResizeInputs:resizeInputs,
  approvalGroups:['ipv4-concrete','ipv4-template','ipv6-concrete','ipv6-template'].map(groupId=>({
    groupId,status:'awaiting-exact-approval',independentApproval:true,
    sources:specs.filter(s=>s.groupId===groupId).map(s=>({
      ...identity(s),id:id(s),primary:{path:s.path,sha256:s.hash},lines:s.lines,
      sectionAnchor:'rir-registration-action',signatureAnchor:`${s.object}.${field}`,
      strictProfile:'recognized-strict-source-profile',typeBlockSha256:typeHash(s),
      documentedType:'String',documentedValues:values(s),defaultValue:defaultValue(s),
      searchable:false,explicitlyNotReadable:!s.object.endsWith('template'),
      fieldsListLines:[s.flagsLine,s.flagsLine+6],
      fieldsList:{type:'String',required:'N',readOnly:'N',base:'N',search:'N/A'},
      requestControl:{lines:s.controlLines,defaultValue:s.object.endsWith('template')?'False':'undefined',explicitlyNotReadable:!s.object.endsWith('template'),responsePresent:s.object.endsWith('template')},
    })),
    entries:specs.filter(s=>s.groupId===groupId).flatMap(s=>pointersFor(s).map((pointer,i)=>({
      pointer,sourceId:id(s),context:contexts(s)[i],before:at(contract,pointer),
      proposedAfter:{...at(contract,pointer),enum:values(s)},changeKind:'replace-existing-enum',
      enumDomainEffect:'narrows-existing-enum',valuesAddedToEnumDefinition:[],valuesRemovedFromEnumDefinition:['RIR'],
    }))),
  })),
};
const proposal=JSON.parse(read('new/sources/wapi-2.13.7.rir-action-enum-proposal.json'));
const validate=p=>assert.deepEqual(p,expected);
function bounded(html,anchor,lines) {
  const found=sections(html).filter(s=>s.id===anchor);assert.equal(found.length,1);
  assert.equal(sections(found[0].html).length,1);
  assert.equal(html.split('\n').slice(lines[0]-1,lines[1]).join('\n'),found[0].html.trimEnd());
  return found[0].html;
}
test('exact pending artifact, fixed fourteen targets and full input seals',()=>{
  validate(proposal);
  assert.equal(sha(read('new/sources/wapi-2.13.7.rir-action-enum-proposal.json')),'5f8c01014b8acaa619255b9635a9439c370fd4acb319f5ea176c05d2309b5c89');
  assert.equal(read('new/sources/wapi-2.13.7.rir-action-enum-proposal.json'),JSON.stringify(expected,null,2)+'\n');
  for(const [k,b] of Object.entries(bindings))assert.equal(sha(inputs[k]),b.sha256);
  assert.deepEqual(proposal.approvalGroups.map(g=>g.entries.length),[4,3,4,3]);
  assert.equal(new Set(pointers).size,14);assert.equal(contract.info.version,'2.13.7');
});
function sourceProof(html,s) {
  assert.equal(sha(html),s.hash);validateVersion(html);
  const proof=reviewField(html,identity(s));
  assert.equal(proof.structuralReason,'recognized-strict-source-profile');
  assert.equal(proof.typeBlockSha256,typeHash(s));assert.deepEqual(proof.sourceLiteralTexts,values(s));
  assert.equal(proof.signatureAnchor,`${s.object}.${field}`);
  const action=plainText(bounded(html,'rir-registration-action',s.lines)).replace(/\s+/g,' ');
  assert.ok(action.includes(`The default value is ${defaultValue(s)}.`));
  assert.ok(action.includes('The field is not available for search.'));
  assert.equal(action.includes(`${field} is not readable.`),!s.object.endsWith('template'));
  const rows=sections(html).filter(x=>x.id==='fields-list');assert.equal(rows.length,1);
  const cells=[...rows[0].html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map(m=>[...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c=>plainText(c[1])));
  assert.deepEqual(cells.filter(r=>r[0]===field),[[field,'String','N','N','N','N/A']]);
  assert.ok(html.split('\n').slice(s.flagsLine-1,s.flagsLine+6).join('\n').includes(`<p>${field}</p>`));
  const control=plainText(bounded(html,'send-rir-request',s.controlLines)).replace(/\s+/g,' ');
  assert.ok(/whether to send.*RIR registration request/i.test(control));
  assert.ok(control.includes(`The default value is ${s.object.endsWith('template')?'False':'undefined'}.`));
  assert.equal(control.includes('send_rir_request is not readable.'),!s.object.endsWith('template'));
}
test('six raw sources, strict profiles, flags, defaults, readability and unique historical joins',()=>{
  for(const s of specs) {
    sourceProof(read(s.path),s);
    for(const [key,rows] of [['comparison',JSON.parse(inputs.comparison).rows],['reviewer',JSON.parse(inputs.reviewer).rows],['impact',JSON.parse(inputs.impact).occurrences]]) {
      const matches=rows.filter(r=>r.id===id(s));assert.equal(matches.length,1);
      assert.equal(rows.filter(r=>Object.entries(identity(s)).every(([k,v])=>r[k]===v)).length,1);
      const row=matches[0];for(const [k,v] of Object.entries(identity(s)))assert.equal(row[k],v);
      if(key!=='impact'){assert.deepEqual(row.sourceLiteralTexts,values(s));assert.equal(row.typeBlockSha256,typeHash(s));}
      if(row.nodes) {
        assert.deepEqual(row.nodes.map(n=>n.pointer).sort(),pointersFor(s).sort());
        for(const n of row.nodes) {
          assert.equal(rows.filter(r=>r.nodes?.some(x=>x.pointer===n.pointer)).length,1);
          assert.equal(at(contract,n.pointer).type,'string');
          assert.deepEqual(at(contract,n.pointer).enum,[...values(s),'RIR']);
          if(n.observedEnum)assert.deepEqual(n.observedEnum,[...values(s),'RIR']);
          if(n.schemaOnlyValues)assert.deepEqual(n.schemaOnlyValues,['RIR']);
          if(n.sourceOnlyValues)assert.deepEqual(n.sourceOnlyValues,[]);
        }
      }
    }
  }
});
function diff(a,b,p='#') {
  if(JSON.stringify(a)===JSON.stringify(b))return [];
  if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)||Array.isArray(b))return [p];
  return [...new Set([...Object.keys(a),...Object.keys(b)])].flatMap(k=>diff(a[k],b[k],p+'/'+k));
}
test('sixteen in-memory subsets only; full exclusions, source and input immutability',()=>{
  const saved=JSON.stringify(contract),raw=specs.map(s=>read(s.path));
  const currentContractBytes=read(bindings.contract.path);
  for(let mask=0;mask<16;mask++) {
    const copy=structuredClone(contract),entries=proposal.approvalGroups.filter((g,i)=>mask&(1<<i)).flatMap(g=>g.entries);
    for(const e of entries){assert.deepEqual(e.before,at(contract,e.pointer));assert.deepEqual(diff(e.before,e.proposedAfter),['#/enum']);at(copy,e.pointer).enum=[...e.proposedAfter.enum];}
    assert.deepEqual(diff(contract,copy).sort(),entries.map(e=>e.pointer+'/enum').sort());
    for(const e of [...proposal.excludedNodes,...resizeInputs])assert.deepEqual(at(copy,e.pointer),e.before);
    for(const s of specs)for(const f of [field,'send_rir_request'])assert.equal(Object.hasOwn(copy.components.schemas[s.schema+'Response'].properties,f),s.object.endsWith('template'));
  }
  assert.equal(JSON.stringify(contract),saved);assert.deepEqual(specs.map(s=>read(s.path)),raw);
  assert.equal(read(bindings.contract.path),currentContractBytes,'current contract file remains unchanged');
  for(const [k,b] of Object.entries(bindings))assert.equal(k==='contract'?readRirActionBaseline().toString('utf8'):read(b.path),inputs[k]);
});
test('excluded resize metadata and bounded source; POST GET generic PUT context only',()=>{
  for(const r of resizeInputs) {
    assert.ok(r.metadata.inputFields.includes('send_rir_request'));
    const s=specs.find(s=>s.object===r.object),text=plainText(read(s.path).split('\n').slice(r.lines[0]-1,r.lines[1]).join('\n'));
    assert.ok(text.includes('send_rir_request'));assert.ok(text.includes('Determines if it is required to send a request to update RIR registration.'));
  }
  for(const s of specs) {
    const path=contract.paths['/'+s.object],post=path.post.requestBody.content['application/json'].schema;
    assert.equal((post.oneOf??[post]).filter(x=>x.$ref===`#/components/schemas/${s.schema}Create`).length,1);
    assert.equal(path.get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref,`#/components/schemas/${s.schema}Response`);
    assert.ok(!path.get['x-wapi-searchable-fields'].includes(field));
    const put=contract.paths['/{object_reference}'].put;assert.equal(put.operationId,'updateObjectReference');
    assert.ok(put['x-wapi-supported-objects'].includes(s.object));
    assert.equal(put.requestBody.content['application/json'].schema.oneOf.filter(x=>x.$ref===`#/components/schemas/${s.schema}Update`).length,1);
  }
});
test('all prior approved cohorts, eighteen statuses and original/nonstring exceptions disjoint',()=>{
  for(const [name,count] of [['additional-enum-approval',20],['snmp-version-enum-approval',3],['sip-transport-enum-approval',3],['topology-rule-enum-approval',4],['rir-status-enum-approval',18],['date-enum-approval',37]]) {
    const path=name==='date-enum-approval'?`new/sources/wapi-2.13.7-${name}.json`:`new/sources/wapi-2.13.7.${name}.json`;
    const targets=JSON.parse(read(path)).targets;assert.equal(targets.length,count);assert.ok(targets.every(t=>!pointers.includes(t.pointer)));
  }
  const excluded=JSON.parse(read('new/sources/wapi-2.13.7.additional-enum-proposal.json')).excluded;
  for(const key of ['originalReviewPointers','nonStringPointers']){assert.equal(excluded[key].length,2);assert.ok(excluded[key].every(p=>!pointers.includes(p)));}
  assert.equal(excludedControlPointers.length,14);assert.equal(excludedStatusPointers.length,18);assert.equal(resizeInputs.length,2);
});
for(const [name,mutate] of Object.entries({
  status:p=>p.status='approved',groupStatus:p=>p.approvalGroups[0].status='approved',
  group:p=>p.approvalGroups[0].groupId='ipv6-concrete',merged:p=>p.approvalGroups.pop(),
  independence:p=>p.approvalGroups[0].independentApproval=false,
  target:p=>p.approvalGroups[0].entries.pop(),duplicate:p=>p.approvalGroups[0].entries.push(p.approvalGroups[0].entries[0]),
  type:p=>p.approvalGroups[0].entries[0].proposedAfter.type='number',
  metadata:p=>p.approvalGroups[0].entries[0].proposedAfter.description='drift',
  readability:p=>p.approvalGroups[0].entries[0].proposedAfter.readOnly=true,
  default:p=>p.approvalGroups[0].entries[0].proposedAfter.default='NONE',
  before:p=>p.approvalGroups[0].entries[0].before.enum.pop(),
  literal:p=>p.approvalGroups[0].entries[0].proposedAfter.enum.push('RIR'),
  source:p=>p.approvalGroups[0].sources[0].documentedValues.push('RIR'),
  sourceHash:p=>p.approvalGroups[0].sources[0].primary.sha256='0'.repeat(64),
  sourceDefault:p=>p.approvalGroups[0].sources[0].defaultValue='NONE',
  sourceFlags:p=>p.approvalGroups[0].sources[0].fieldsList.readOnly='Y',
  sourceReadability:p=>p.approvalGroups[0].sources[0].explicitlyNotReadable=false,
  contractHash:p=>p.bindings.contract.sha256='0'.repeat(64),
  exclusion:p=>p.excludedNodes.pop(),resize:p=>p.excludedResizeInputs[0].metadata.inputSchema='#/invented',
  resizeNode:p=>p.excludedResizeInputs[0].before.type='string',
}))test(`reject artifact mutation: ${name}`,()=>{const p=structuredClone(proposal);mutate(p);assert.throws(()=>validate(p));});
for(const [name,change] of Object.entries({
  literal:s=>s.replace('<li><p>CREATE</p></li>','<li><p>RIR</p></li>'),
  default:s=>s.replace('undefined','NONE'),
  readability:s=>s.replace('rir_registration_action is not readable.','rir_registration_action is readable.'),
  version:s=>s.replaceAll('2.13.7','2.13.8'),
}))test(`reject raw source drift: ${name}`,()=>assert.throws(()=>sourceProof(change(read(specs[0].path)),specs[0])));
