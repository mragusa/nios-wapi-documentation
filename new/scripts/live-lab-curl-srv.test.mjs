import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm, mkdir } from "node:fs/promises";
import path from "node:path";
import https from "node:https";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { createCurlTransport } from "./live-lab-curl-transport.mjs";
import { validateNativeContext, validateNativeRequest } from "./live-lab-native-transport.mjs";
import { runLab } from "./live-validate-lab.mjs";

const syntheticCredentialFixture = `noncredential-fixture-${process.pid}`;
const env = {PATH:process.env.PATH,WAPI_HOST:"10.113.21.86",WAPI_USERNAME:"test",
  WAPI_PASSWORD:syntheticCredentialFixture,WAPI_LAB_MUTATION:"1",WAPI_ALLOW_INSECURE_TLS:"1"};
const base = {env,mode:"run",runId:"srvtest26",view:"default"};
const root = "/wapi/v2.14/?_schema=1&_schema_version=2";
const zone = "wapi-qa-srvtest26.invalid", owner = "wapi-lab-owner:srvtest26";
const a = {name:`alpha.${zone}`,view:"default",comment:owner,ipv4addr:"192.0.2.10"};
const srv = {name:`_wapi._tcp.service.${zone}`,view:"default",comment:owner,
  target:a.name,port:8443,priority:10,weight:20};
const fields = {zone_auth:"fqdn,view,comment,disable","record:a":"name,view,comment,ipv4addr",
  "record:srv":"name,view,comment,target,port,priority,weight"};
const route = (endpoint,query={}) => `/wapi/v2.14/${endpoint}?${new URLSearchParams(query)}`;
const errorCode = "CURL_TRANSPORT_ERROR";
const evidence = [];
const temporaryRoot = "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode";

let language = "curl";
async function copiedFactory(dir, port) {
  await writeFile(path.join(dir,"live-lab-native-transport.mjs"),await readFile(new URL("./live-lab-native-transport.mjs",import.meta.url)));
  await writeFile(path.join(dir,"live-lab-curl.sh"),await readFile(new URL("./live-lab-curl.sh",import.meta.url)));
  const source=await readFile(new URL("./live-lab-curl-transport.mjs",import.meta.url),"utf8");
  await writeFile(path.join(dir,"factory.mjs"),source.replace('quote("https://10.113.21.86"+route)',`quote("https://127.0.0.1:${port}"+route)`));
  return (await import(pathToFileURL(path.join(dir,"factory.mjs")))).createCurlTransport;
}

// Outer safety bound is distinct from the expected transport failure.
async function bounded(transport, request, timeout = 19000) {
  let timer, expired = false;
  const deadline = new Promise((_,reject)=>{
    timer=setTimeout(()=>{ expired=true; reject(new Error("TEST_CHILD_DEADLINE")); },timeout);
  });
  try { return await Promise.race([request(),deadline]); }
  finally {
    clearTimeout(timer);
    if (expired) {
      try { await transport.close(); }
      finally { throw new Error("TEST_CHILD_DEADLINE"); }
    }
  }
}

async function fixture() {
  const dir=await mkdtemp(path.join(temporaryRoot,"curl-srv-"));
  const sockets=new Set(), transports=[];
  const state={rows:new Map(),calls:[],connections:0,fault:"",change:"",late:undefined};
  execFileSync("openssl",["req","-x509","-newkey","rsa:2048","-nodes","-keyout",path.join(dir,"key"),
    "-out",path.join(dir,"cert"),"-days","1","-subj","/CN=localhost"],{stdio:"ignore"});
  const server=https.createServer({key:await readFile(path.join(dir,"key")),cert:await readFile(path.join(dir,"cert"))},(req,res)=>{
    state.connections++;
    let raw="";
    req.on("data",chunk=>raw+=chunk);
    req.on("end",()=>{
      const url=new URL(req.url,"https://localhost"), endpoint=url.pathname.slice("/wapi/v2.14/".length);
      const kind=endpoint.split("/")[0], data=raw ? JSON.parse(raw):undefined;
      state.calls.push({method:req.method,endpoint,data,query:Object.fromEntries(url.searchParams)});
      const send=(value,status=200)=>{res.writeHead(status);res.end(JSON.stringify(value));};
      if (!endpoint) return send({requested_version:"2.14",supported_objects:["view","zone_auth","record:a","record:srv"]});
      if (endpoint==="view") return send([{name:"default"}]);
      if (req.method==="POST") {
        const ref=kind+"/opaque:owned/default";
        const land=()=>state.rows.set(ref,{...data,_ref:ref});
        if (kind==="record:srv" && state.fault==="POST") {
          state.fault="";state.late=land;req.socket.destroy();return;
        }
        land();return send(ref);
      }
      if (req.method==="PUT") {
        const land=()=>Object.assign(state.rows.get(endpoint),data);
        if (state.fault==="PUT") {state.fault="";state.late=()=>{};land();req.socket.destroy();return;}
        land();
        if (state.change) {
          const ref="record:srv/changed:owned/default";
          if (state.change==="valid") {
            state.rows.set(ref,{...state.rows.get(endpoint),_ref:ref});state.rows.delete(endpoint);
          } else state.rows.set(ref,{...state.rows.get(endpoint),name:"foreign.invalid",_ref:ref});
          return send(ref);
        }
        return send(endpoint);
      }
      if (req.method==="DELETE") {
        if (kind==="record:srv" && state.fault==="DELETE") {
          state.fault="";state.late=()=>state.rows.delete(endpoint);req.socket.destroy();return;
        }
        state.rows.delete(endpoint);return send(endpoint);
      }
      if (endpoint.includes("/")) return state.rows.has(endpoint) ? send(state.rows.get(endpoint)):send({},404);
      return send([...state.rows.values()].filter(row=>row._ref.startsWith(kind+"/") &&
        [...url.searchParams].every(([key,value])=>key.startsWith("_") || row[key]===value)));
    });
  });
  server.on("connection",socket=>{sockets.add(socket);socket.on("close",()=>sockets.delete(socket));});
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const factory=await copiedFactory(dir,server.address().port);
  return {dir,state,
    async transport(options={}) {
      const t=await factory({...base,canaryCase:"srv",language,...options});
      transports.push(t);return t;
    },
    async close() {
      await Promise.all(transports.map(t=>t.close()));
      for (const socket of sockets) socket.destroy();
      await new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>reject(new Error("TEST_SERVER_CLOSE_DEADLINE")),3000);
        server.close(()=>{clearTimeout(timer);resolve();});
      });
      await rm(dir,{recursive:true,force:true});
    }};
}

test("canonical CAA context unchanged; only SRV adds the case, invalid cases fail before readiness", async()=>{
  const legacy=validateNativeContext(base,errorCode);
  assert.deepEqual(validateNativeContext({...base,canaryCase:"caa"},errorCode),legacy);
  assert.equal(Object.hasOwn(legacy,"canaryCase"),false);
  assert.equal(validateNativeContext({...base,canaryCase:"srv"},errorCode).canaryCase,"srv");
  for(const canaryCase of [null,"SRV","",false,{},[]])
    await assert.rejects(createCurlTransport({...base,env:{...env,PATH:"/nonexistent"},canaryCase}),{code:errorCode});
  const dir=await mkdtemp(path.join(temporaryRoot,"curl-srv-context-"));
  try {
    const native=new URL("./live-lab-native-transport.mjs",import.meta.url).href;
    await writeFile(path.join(dir,"stub.mjs"),`export {validateNativeContext} from ${JSON.stringify(native)};
export const seen=[];
export function validateNativeRequest(context) {
  const {protocol,mode,runId,view,canaryCase}=context;
  seen.push({protocol,mode,runId,view,...(canaryCase===undefined?{}:{canaryCase})});
  throw Object.assign(new Error("CURL_TRANSPORT_ERROR"),{code:"CURL_TRANSPORT_ERROR"});
}`);
    await writeFile(path.join(dir,"factory.mjs"),(await readFile(new URL("./live-lab-curl-transport.mjs",import.meta.url),"utf8"))
      .replace('"./live-lab-native-transport.mjs"','"./stub.mjs"'));
    const factory=(await import(pathToFileURL(path.join(dir,"factory.mjs")))).createCurlTransport;
    const {seen}=await import(pathToFileURL(path.join(dir,"stub.mjs")));
    for(const canaryCase of [undefined,"caa","srv"]) {
      const t=await factory({...base,canaryCase});
      try {await assert.rejects(t.transport(root),{code:errorCode});}
      finally {await t.close();}
    }
    assert.equal(JSON.stringify(seen[0]),JSON.stringify(seen[1]));
    assert.deepEqual(seen[2],{...seen[0],canaryCase:"srv"});
  } finally {await rm(dir,{recursive:true,force:true});}
  evidence.push({language,check:"canonical-context",status:"passed",legacyVariants:2});
});

test("outer expiry remains distinct from close-induced transport errors or swallowed results and awaits close", {timeout:3000}, async()=>{
  for (const swallowed of [false,true]) {
    let settle, closed=false;
    const pending=new Promise((resolve,reject)=>{
      settle=()=>swallowed ? resolve({status:"failed"}):reject(new Error(errorCode));
    });
    const transport={async close() {
      settle();
      await new Promise(resolve=>setTimeout(resolve,20));
      closed=true;
    }};
    await assert.rejects(bounded(transport,()=>pending,10),{message:"TEST_CHILD_DEADLINE"});
    assert.equal(closed,true);
  }
  evidence.push({language,check:"outer-deadline-distinct-and-close-awaited",status:"passed",variants:2});
});

test("shared Node authority rejects cross-case and wrong-field requests before actual curl or Bash HTTP", async()=>{
  for(language of ["curl","bash"]) {
    const f=await fixture();
    try {
    const c=validateNativeContext({...base,canaryCase:"srv"},errorCode);
    const caa=validateNativeContext(base,errorCode);
    const bad=[
      [c,route("record:caa"),"POST",{}],
      [caa,route("record:srv"),"POST",srv],
      [caa,route("record:a"),"POST",a],
      [caa,route("record:caa/x"),"PUT",{port:9443}],
      [c,route("record:srv"),"PUT",{port:9443}],
      [c,route("record:srv/x",{_return_fields:fields["record:srv"]}),"PUT",{port:9443}],
      [c,route("record:srv/x"),"PUT",{port:8443}],
      [c,route("record:srv/x"),"PUT",{port:9443,target:a.name}],
      [c,route("record:a/x"),"PUT",{port:9443}],
      [c,route("zone_auth/x"),"PUT",{port:9443}],
      [c,route("record:srv"),"POST",{...srv,weight:true}],
      [c,route("record:srv"),"POST",{...srv,disable:true}],
      [c,route("record:srv"),"POST",{...srv,target:"foreign.invalid"}],
      [c,route("record:a"),"POST",{...a,ipv4addr:"192.0.2.11"}],
      [c,route("zone_auth"),"POST",{fqdn:zone,view:"default",comment:owner,disable:false}],
      [c,route("record:srv/x",{_return_fields:fields["record:srv"]+",ttl"}),"GET"],
      [c,route("record:a",{name:a.name,view:"default",_max_results:"16",_return_fields:fields["record:a"]+",ttl,use_ttl"}),"GET"],
      [c,root+"&_schema=1","GET"],
      [c,route("record:srv/%2f"),"DELETE"],
      [{...c,mode:"recover"},route("record:srv/x"),"PUT",{port:9443}],
      [{...c,mode:"recover"},route("record:srv"),"POST",srv],
    ];
    for(const [context,r,m,data] of bad) {
      assert.throws(()=>validateNativeRequest(context,r,m,data,errorCode),{code:errorCode});
      const t=await f.transport({mode:context.mode,canaryCase:context.canaryCase});
      await assert.rejects(t.transport(r,m,data),{code:errorCode});
      await t.close();
    }
    assert.equal(f.state.connections,0);
    const t=await f.transport();
    for(const projection of [fields["record:a"],fields["record:a"]+",ttl,use_ttl"])
      assert.equal((await bounded(t,()=>t.transport(route("record:a/opaque:owned/default",{_return_fields:projection})))).statusCode,404);
    assert.equal(f.state.connections,2);
    evidence.push({language,check:"authority",status:"passed",invalidSharedNode:bad.length,httpBeforePositive:0});
    } finally {await f.close();}
  }
});

async function runFixture(f, options={}) {
  let manifest;
  const snapshots=[];
  const transport=await f.transport();
  const common={env,runId:base.runId,profile:"canary",canaryCase:"srv",
    persist:async m=>{manifest=structuredClone(m);snapshots.push(manifest);}};
  const result=await bounded(transport,()=>runLab({...common,mode:"run",transport:transport.transport,...options}));
  return {result,get manifest(){return manifest;},snapshots,common};
}

test("healthy actual child SRV has exact three creates, port-only update, owned projections and reverse cleanup", {timeout:30000}, async()=>{
  for(language of ["curl","bash"]) {
  const f=await fixture();
  try {
    const {result}=await runFixture(f);
    assert.equal(result.status,"passed");
    const calls=f.state.calls;
    assert.deepEqual(calls.filter(c=>c.method==="POST").map(c=>c.data),[
      {fqdn:zone,view:"default",comment:owner,disable:true},a,srv]);
    assert.deepEqual(calls.filter(c=>c.method==="PUT").map(c=>c.data),[{port:9443}]);
    assert.deepEqual(calls.filter(c=>c.method==="DELETE").map(c=>c.endpoint.split("/")[0]),["record:srv","record:a","zone_auth"]);
    assert.ok(calls.some(c=>c.method==="GET" && c.endpoint.startsWith("record:a/") && c.query._return_fields===fields["record:a"]+",ttl,use_ttl"));
    for(const c of calls.filter(c=>c.method==="GET" && c.endpoint.startsWith("record:srv/")))
      assert.equal(c.query._return_fields,fields["record:srv"]);
    assert.equal(f.state.rows.size,0);
    evidence.push({language,check:"healthy",status:"passed",POST:3,PUT:1,DELETE:3});
  } finally {await f.close();}
  }
});

test("changed PUT reference is verified before adoption; foreign identity leaves sticky parent protection", {timeout:40000}, async()=>{
  for(language of ["curl","bash"]) {
  for (const change of ["valid","foreign"]) {
    const f=await fixture();
    try {
      f.state.change=change;
      const run=await runFixture(f), calls=f.state.calls;
      const put=calls.findIndex(c=>c.method==="PUT");
      assert.equal(calls[put+1].method,"GET");
      assert.equal(calls[put+1].endpoint,"record:srv/changed:owned/default");
      if(change==="valid") {
        assert.equal(run.result.status,"passed");
        assert.equal(run.manifest.entries.find(e=>e.type==="record:srv").ref,"record:srv/changed:owned/default");
      } else {
        assert.notEqual(run.result.status,"passed");
        assert.equal(run.manifest.entries.find(e=>e.type==="record:srv").unresolved,true);
        assert.equal(calls.filter(c=>c.method==="DELETE" && c.endpoint.startsWith("zone_auth/")).length,0);
      }
      evidence.push({language,check:`changed-reference-${change}`,status:"passed"});
    } finally {await f.close();}
  }
  }
});

test("known-view partial recovery admits only its published zero/zone/A/SRV subset and never creates or updates", {timeout:30000}, async()=>{
  const f=await fixture();
  try {
    const run=await runFixture(f);
    assert.equal(run.result.status,"passed");
    const originalManifest=structuredClone(run.manifest);
    assert.deepEqual(originalManifest.entries.map(e=>e.type),["zone_auth","record:a","record:srv"]);
    for(const count of [0,1,2,3]) {
      const manifest=structuredClone(originalManifest);
      manifest.entries=manifest.entries.slice(0,count);
      f.state.rows.clear();
      for(const entry of manifest.entries) {
        const data=entry.type==="zone_auth" ? {fqdn:zone,view:"default",comment:owner,disable:true} :
          entry.type==="record:a" ? a : {...srv,port:9443};
        f.state.rows.set(entry.ref,{...data,_ref:entry.ref});
      }
      const start=f.state.calls.length,transport=await f.transport({mode:"recover"});
      const result=await bounded(transport,()=>runLab({...run.common,mode:"recover",manifest,transport:transport.transport}));
      assert.equal(result.cleanup,count===0?"not-needed":"passed");
      const calls=f.state.calls.slice(start);
      assert.equal(calls.filter(c=>["POST","PUT"].includes(c.method)).length,0);
      assert.equal(calls.filter(c=>c.method==="DELETE").length,count);
      assert.equal(f.state.rows.size,0);
    }
    evidence.push({language,check:"known-view-partial-recovery",status:"passed",subsets:[0,1,2,3],POST:0,PUT:0});
  } finally {await f.close();}
});

test("lost SRV POST/PUT/DELETE retain uncertainty, protect nested parent, and recover without mutation replay", {timeout:60000}, async()=>{
  for(language of ["curl","bash"]) {
  for(const fault of ["POST","PUT","DELETE"]) {
    const f=await fixture();
    try {
      f.state.fault=fault;
      const run=await runFixture(f);
      assert.notEqual(run.result.status,"passed");
      assert.equal(run.manifest.entries.find(e=>e.type==="record:srv").unresolved,true);
      assert.equal(f.state.calls.filter(c=>c.method==="DELETE" && c.endpoint.startsWith("zone_auth/")).length,0);
      assert.equal(f.state.calls.filter(c=>c.method==="POST" && c.endpoint==="record:srv").length,1);
      assert.equal(f.state.calls.filter(c=>c.method==="PUT").length,fault==="POST"?0:1);
      assert.ok(f.state.late);
      f.state.late();
      const start=f.state.calls.length, transport=await f.transport({mode:"recover"});
      await bounded(transport,()=>runLab({...run.common,mode:"recover",manifest:run.manifest,transport:transport.transport}));
      const recovery=f.state.calls.slice(start);
      assert.equal(recovery.filter(c=>["POST","PUT"].includes(c.method)).length,0);
      assert.equal(recovery.filter(c=>c.method==="DELETE" && c.endpoint.startsWith("zone_auth/")).length,0);
      assert.equal(f.state.calls.filter(c=>c.method==="POST" && c.endpoint==="record:srv").length,1);
      evidence.push({language,check:`lost-${fault}`,status:"passed",recoveryPOST:0,recoveryPUT:0,parentDELETE:0});
    } finally {await f.close();}
  }
  }
});

test.after(async()=>{
  const directory=new URL("../test-results/live-lab-curl-srv/",import.meta.url);
  await mkdir(directory,{recursive:true});
  await writeFile(new URL(`focused-${Date.now()}-${process.pid}.json`,directory),JSON.stringify({checks:evidence,
    limits:["curl and Bash use the same curl client and shared Node validator; no independent raw JSON parser", "partial known-view recovery is shared proof on one execution path", "unchanged TLS/framing/version/trickle matrix belongs to existing CAA suite"]},null,2)+"\n");
});
