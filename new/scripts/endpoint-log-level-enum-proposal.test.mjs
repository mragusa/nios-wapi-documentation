import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { plainText } from './render-appliance-field-reference.mjs';
import { validateVersion } from './inventory-active-search.mjs';

const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const sha=s=>createHash('sha256').update(s).digest('hex');
const at=(o,p)=>p.slice(2).split('/').reduce((n,k)=>n[k],o);
const values=['DEBUG','ERROR','INFO','WARNING'];
const contexts=['Create','Response','Update'];
const specs=[
  ['notification:rest:endpoint','NotificationRestEndpoint','rest-labeled','REST',[213,239],576,74,'ab0011bb59549e5776ed1e730acebd03584d1c5aebf14c8b60c0c9cbf0350333'],
  ['syslog:endpoint','SyslogEndpoint','rest-labeled','REST',[123,148],358,69,'1087c0280fdefe05e1f88f28fb46361edea67e805a4bee2dde500d7e2d70f278'],
  ['dxl:endpoint','DxlEndpoint','dxl','DXL',[269,294],577,71,'0c343332d5cb4fbfe1a61c2e51f316c5a4d039af36eb8af615dc60de57968c33'],
].map(([object,schema,groupId,label,lines,flagsLine,restrictionsLine,hash])=>({
  object,schema,groupId,label,lines,flagsLine,restrictionsLine,hash,
  path:`current/10.113.21.71/wapidoc/objects/${object.replaceAll(':','.')}.html`,
  description:label==='DXL'?'The log level for a DXL endpoint.':'The log level for a notification REST endpoint.',
}));
const identity=s=>({object:s.object,field:'log_level',group:'fields',sourceReference:`${s.path}#${s.object}.log_level`});
const id=s=>`2.13.7:${s.object}:objects/${s.object.replaceAll(':','.')}.html:${s.object}.log_level:fields:::log_level`;
const pointersFor=s=>contexts.map(c=>`#/components/schemas/${s.schema}${c}/properties/log_level`);
const pointers=specs.flatMap(pointersFor);
const typeHash='2ba1aa36994d1cc55280ef4e8b9668162e3f9eee9bbcae937cc6a3e358297643';
const textTypeHash='609c902733462d35b1cfefcf592d8e74267787d9d805861bc84b995e789a14bd';
const bindings={
  contract:{path:'new/src/openapi.json',sha256:'d04e1d95b2a49f525b8a4b23e911c1a316eb863257385d787d7149250d54765f'},
  comparison:{path:'new/sources/wapi-2.13.7.manual-enum-schema-comparison.json',sha256:'8323f985554aa75b6ab37a9019a4fc56d6928fb1a8eb509c9046d1d59de28213'},
  reviewer:{path:'new/sources/wapi-2.13.7.manual-enum-source-review.json',sha256:'f2ce7120c6e5fdbe8d1c4f37a4d5b3736a61d0296387a6930e35ba44e2af1039'},
  impact:{path:'new/sources/wapi-2.13.7.enum-extraction-impact.json',sha256:'8d1ebd3dbe78ee2b9a8c479ffb11e1cff1e57a38d253a3007de3e336e17b2449'},
};
const inputs=Object.fromEntries(Object.entries(bindings).map(([k,b])=>[k,read(b.path)]));
const contract=JSON.parse(inputs.contract);
const operations=specs.map(s=>({
  object:s.object,collectionPath:'/'+s.object,
  collection:contract.paths['/'+s.object],
  genericPutPath:'/{object_reference}',
  genericPut:contract.paths['/{object_reference}'].put,
}));
const expected={
  formatVersion:1,version:'2.13.7',status:'awaiting-exact-approval',bindings,
  limitations:[
    'Analysis only; no approval, reader, hook, apply mechanism, generator change, external or live operation.',
    'Two independent pending groups; approval of one never authorizes the other. Shared grouping does not establish identical endpoint behavior.',
    'Source-supported, not runtime verified. Removing REST or DXL narrows existing request and Response validation and client types; server acceptance, emission and compatibility remain unknown.',
    'No logging configuration, endpoint connection, delivery test or live permission is granted.',
    'Preserve every nonenum property including the misleading syslog source description, required lists, defaults, controls and complete operations.',
    'String / N / N / N / = and no bounded unreadability note are source observations, not proof of arbitrary server read/write safety.',
    'Field equality search is distinct from object restrictions excluding global search, Scheduling, CSV export and Cloud Platform management.',
    'The full current contract is sealed. Future implementation requires deliberate historical/current proof transition, not relaxation of the hash.',
    'GET, POST and generic PUT references are context observations, not dedicated per-object PUT or execution authorization.',
    'Raw HTML Type-body SHA-256 and historical extracted-text typeHash are distinct representations.',
  ],
  operations,
  approvalGroups:['rest-labeled','dxl'].map(groupId=>({
    groupId,status:'awaiting-exact-approval',independentApproval:true,
    sources:specs.filter(s=>s.groupId===groupId).map(s=>({
      ...identity(s),id:id(s),primary:{path:s.path,sha256:s.hash},lines:s.lines,
      sectionAnchor:'log-level',signatureAnchor:s.object+'.log_level',
      strictProfile:'recognized-strict-source-profile',typeBlockSha256:typeHash,
      historicalExtractedTextTypeHash:textTypeHash,documentedType:'String',documentedValues:values,
      description:s.description,defaultValue:'WARNING',searchOperators:['='],explicitlyNotReadable:false,
      fieldsListLines:[s.flagsLine,s.flagsLine+6],
      fieldsList:{type:'String',required:'N',readOnly:'N',base:'N',search:'='},
      restrictionsLines:[s.restrictionsLine,s.restrictionsLine+8],
      excludedOperations:['Global search (searches via the search object)','Scheduling','CSV export'],
      cloudPlatformManagement:false,
    })),
    entries:specs.filter(s=>s.groupId===groupId).flatMap(s=>pointersFor(s).map((pointer,i)=>({
      pointer,sourceId:id(s),context:contexts[i],
      before:{type:'string',enum:[...values,s.label],description:s.description},
      proposedAfter:{type:'string',enum:values,description:s.description},
      changeKind:'replace-existing-enum',enumDomainEffect:'narrows-existing-enum',
      valuesAddedToEnumDefinition:[],valuesRemovedFromEnumDefinition:[s.label],
    }))),
  })),
};
const proposalPath='new/sources/wapi-2.13.7.endpoint-log-level-enum-proposal.json';
const proposalBytes=read(proposalPath),proposal=JSON.parse(proposalBytes);
const validate=p=>assert.deepEqual(p,expected);
function diff(a,b,p='#') {
  if(JSON.stringify(a)===JSON.stringify(b))return [];
  if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)||Array.isArray(b))return [p];
  return [...new Set([...Object.keys(a),...Object.keys(b)])].flatMap(k=>diff(a[k],b[k],p+'/'+k));
}
function leaf(html,anchor) {
  const matches=sections(html).filter(x=>x.id===anchor);assert.equal(matches.length,1);
  assert.equal(sections(matches[0].html).length,1);return matches[0].html;
}
function sourceProof(html,s,seal=true) {
  if(seal)assert.equal(sha(html),s.hash);
  validateVersion(html);
  const proof=reviewField(html,identity(s));
  assert.equal(proof.structuralReason,'recognized-strict-source-profile');
  assert.equal(proof.signatureAnchor,s.object+'.log_level');
  assert.equal(proof.typeBlockSha256,typeHash);assert.deepEqual(proof.sourceLiteralTexts,values);
  const bounded=leaf(html,'log-level');
  assert.equal(html.split('\n').slice(s.lines[0]-(s.object==='notification:rest:endpoint'?1:2),s.lines[1]).join('\n'),bounded.trimEnd());
  const text=plainText(bounded).replace(/\s+/g,' ');
  assert.ok(text.includes(s.description));assert.ok(text.includes('The default value is WARNING.'));
  assert.ok(text.includes('‘=’ (exact equality)'));assert.ok(text.includes('The field is available for search via'));
  assert.ok(!/not readable|read.only|cannot be (?:written|updated)/i.test(text));
  const rows=[...leaf(html,'fields-list').matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map(m=>[...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c=>plainText(c[1])));
  assert.deepEqual(rows.filter(r=>r[0]==='log_level'),[['log_level','String','N','N','N','=']]);
  assert.ok(html.split('\n').slice(s.flagsLine-1,s.flagsLine+6).join('\n').includes('<p>log_level</p>'));
  const restrictions=leaf(html,'restrictions');
  assert.equal(html.split('\n').slice(s.restrictionsLine-2,s.restrictionsLine+8).join('\n'),restrictions);
  const rt=plainText(restrictions).replace(/\s+/g,' ');
  for(const t of ['Global search (searches via the search object)','Scheduling','CSV export','The object cannot be managed on Cloud Platform members.'])assert.ok(rt.includes(t));
}
test('canonical pending proposal, nine hardcoded targets and immutable current seals',()=>{
  validate(proposal);assert.equal(proposalBytes,JSON.stringify(expected,null,2)+'\n');
  assert.equal(sha(proposalBytes),'860f56890cda16183466adaf6c0008052552098b5e8f3bf91757257d4adcf4e9');
  for(const [k,b] of Object.entries(bindings))assert.equal(sha(inputs[k]),b.sha256);
  assert.equal(contract.info.version,'2.13.7');assert.equal(new Set(pointers).size,9);
  assert.deepEqual(proposal.approvalGroups.map(g=>[g.groupId,g.entries.length]),[['rest-labeled',6],['dxl',3]]);
  for(const g of expected.approvalGroups)for(const e of g.entries)assert.deepEqual(at(contract,e.pointer),e.before);
});
test('three primary sources and unique historical/current joins',()=>{
  for(const s of specs) {
    sourceProof(read(s.path),s);
    for(const [k,rows] of [['comparison',JSON.parse(inputs.comparison).rows],['reviewer',JSON.parse(inputs.reviewer).rows],['impact',JSON.parse(inputs.impact).occurrences]]) {
      const matches=rows.filter(r=>r.id===id(s));assert.equal(matches.length,1);
      assert.equal(rows.filter(r=>Object.entries(identity(s)).every(([key,v])=>r[key]===v)).length,1);
      const row=matches[0];for(const [key,v] of Object.entries(identity(s)))assert.equal(row[key],v);
      if(k==='impact')assert.equal(row.typeHash,textTypeHash);
      else {assert.deepEqual(row.sourceLiteralTexts,values);assert.equal(row.typeBlockSha256,typeHash);}
      if(row.nodes) {
        assert.deepEqual(row.nodes.map(n=>n.pointer).sort(),pointersFor(s).sort());
        for(const n of row.nodes) {
          assert.equal(rows.filter(r=>r.nodes?.some(x=>x.pointer===n.pointer)).length,1);
          if(n.observedEnum)assert.deepEqual(n.observedEnum,[...values,s.label]);
          if(n.schemaOnlyValues)assert.deepEqual(n.schemaOnlyValues,[s.label]);
          if(n.sourceOnlyValues)assert.deepEqual(n.sourceOnlyValues,[]);
          if(n.observedType)assert.equal(n.observedType,'string');
        }
      }
    }
  }
});
test('complete operations projection and actual GET POST generic PUT references',()=>{
  for(const s of specs) {
    const path=contract.paths['/'+s.object];
    assert.deepEqual(Object.keys(path).sort(),['get','post']);
    assert.equal(path.get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref,`#/components/schemas/${s.schema}Response`);
    assert.ok(path.get['x-wapi-searchable-fields'].includes('log_level'));
    assert.equal(path.post.requestBody.content['application/json'].schema.oneOf.filter(n=>n.$ref===`#/components/schemas/${s.schema}Create`).length,1);
    const put=contract.paths['/{object_reference}'].put;
    assert.equal(put.operationId,'updateObjectReference');assert.ok(put['x-wapi-supported-objects'].includes(s.object));
    assert.equal(put.requestBody.content['application/json'].schema.oneOf.filter(n=>n.$ref===`#/components/schemas/${s.schema}Update`).length,1);
  }
});
test('all four group subsets: complete contract exact diff, exclusions and byte immutability',()=>{
  const raw=specs.map(s=>read(s.path)),saved=JSON.stringify(contract);
  const cohorts=[
    ['additional-enum-approval',20],['snmp-version-enum-approval',3],['sip-transport-enum-approval',3],
    ['topology-rule-enum-approval',4],['rir-status-enum-approval',18],['rir-action-enum-approval',14],['date-enum-approval',37],
  ].flatMap(([name,count])=>{
    const path=`new/sources/wapi-2.13.7${name==='date-enum-approval'?'-':'.'}${name}.json`;
    const targets=JSON.parse(read(path)).targets;assert.equal(targets.length,count);return targets.map(t=>t.pointer);
  });
  const excluded=JSON.parse(read('new/sources/wapi-2.13.7.additional-enum-proposal.json')).excluded;
  for(const k of ['originalReviewPointers','nonStringPointers']){assert.equal(excluded[k].length,2);cohorts.push(...excluded[k]);}
  assert.ok(cohorts.every(p=>!pointers.includes(p)));
  for(let mask=0;mask<4;mask++) {
    const copy=structuredClone(contract),entries=proposal.approvalGroups.filter((g,i)=>mask&(1<<i)).flatMap(g=>g.entries);
    for(const e of entries){assert.deepEqual(diff(e.before,e.proposedAfter),['#/enum']);at(copy,e.pointer).enum=[...e.proposedAfter.enum];}
    assert.deepEqual(diff(contract,copy).sort(),entries.map(e=>e.pointer+'/enum').sort());
    assert.deepEqual(copy.paths,contract.paths);
    for(const p of cohorts)assert.deepEqual(at(copy,p),at(contract,p));
    for(const s of specs)for(const c of contexts) {
      const a=structuredClone(copy.components.schemas[s.schema+c]),b=structuredClone(contract.components.schemas[s.schema+c]);
      delete a.properties.log_level.enum;delete b.properties.log_level.enum;assert.deepEqual(a,b);
    }
  }
  assert.equal(JSON.stringify(contract),saved);assert.deepEqual(specs.map(s=>read(s.path)),raw);
  for(const [k,b] of Object.entries(bindings))assert.equal(read(b.path),inputs[k]);
  assert.equal(read(proposalPath),proposalBytes);
});
for(const [name,mutate] of Object.entries({
  status:p=>p.status='approved',groupStatus:p=>p.approvalGroups[0].status='approved',
  group:p=>p.approvalGroups[0].groupId='dxl',merged:p=>p.approvalGroups.pop(),
  independence:p=>p.approvalGroups[0].independentApproval=false,
  target:p=>p.approvalGroups[0].entries.pop(),duplicate:p=>p.approvalGroups[0].entries.push(p.approvalGroups[0].entries[0]),
  type:p=>p.approvalGroups[0].entries[0].proposedAfter.type='number',
  description:p=>p.approvalGroups[0].entries[3].proposedAfter.description='The log level for a syslog endpoint.',
  default:p=>p.approvalGroups[0].entries[0].proposedAfter.default='WARNING',
  before:p=>p.approvalGroups[0].entries[0].before.enum.pop(),
  literal:p=>p.approvalGroups[0].entries[0].proposedAfter.enum.push('REST'),
  source:p=>p.approvalGroups[0].sources[0].documentedValues.push('REST'),
  sourceHash:p=>p.approvalGroups[0].sources[0].primary.sha256='0'.repeat(64),
  sourceDefault:p=>p.approvalGroups[0].sources[0].defaultValue='INFO',
  sourceFlags:p=>p.approvalGroups[0].sources[0].fieldsList.readOnly='Y',
  sourceSearch:p=>p.approvalGroups[0].sources[0].searchOperators=[],
  sourceType:p=>p.approvalGroups[0].sources[0].documentedType='Integer',
  sourceDescription:p=>p.approvalGroups[0].sources[1].description='repaired',
  sourceRestrictions:p=>p.approvalGroups[0].sources[0].cloudPlatformManagement=true,
  sourceReadability:p=>p.approvalGroups[0].sources[0].explicitlyNotReadable=true,
  contractHash:p=>p.bindings.contract.sha256='0'.repeat(64),
  representation:p=>p.approvalGroups[0].sources[0].typeBlockSha256=textTypeHash,
  operation:p=>p.operations[0].collection.get['x-wapi-searchable-fields'].pop(),
}))test(`reject artifact mutation: ${name}`,()=>{const p=structuredClone(proposal);mutate(p);assert.throws(()=>validate(p));});
for(const [name,change] of Object.entries({
  literal:s=>s.replace('<li><p>DEBUG</p></li>','<li><p>REST</p></li>'),
  default:s=>s.replace('<em>WARNING</em>','<em>INFO</em>'),
  type:s=>s.replaceAll('<p>String.</p>','<p>Integer.</p>'),
  description:s=>s.replace('The log level for a notification REST endpoint.','repaired'),
  search:s=>s.replace('‘=’ (exact equality)','not searchable'),
  flags:s=>s.replace(/(<p>log_level<\/p><\/td>\s*<td><p>String<\/p><\/td>\s*<td><p>)N/,'$1Y'),
  restrictions:s=>s.replace('CSV export','CSV import'),
  readability:s=>s.replace('<p>The default value is <em>WARNING</em>.</p>','<p>log_level is not readable.</p><p>The default value is <em>WARNING</em>.</p>'),
  version:s=>s.replaceAll('2.13.7','2.13.8'),
}))test(`reject source semantic drift without relying on raw seal: ${name}`,()=>{
  const raw=read(specs[0].path),changed=change(raw);assert.notEqual(changed,raw);
  assert.throws(()=>sourceProof(changed,specs[0],false));
});
