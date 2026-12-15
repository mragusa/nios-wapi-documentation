import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm, mkdir } from "node:fs/promises";
import path from "node:path";
import https from "node:https";
import { spawn, execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { createRustTransport } from "./live-lab-rust-transport.mjs";
import { createNativeTransport, validateNativeContext, validateNativeRequest } from "./live-lab-native-transport.mjs";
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
const errorCode = "RUST_TRANSPORT_ERROR";
const evidence = [];
const temporaryRoot = "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode";

let buildDirectory, toolBin;
test.before(async()=>{
  buildDirectory=await mkdtemp(path.join(temporaryRoot,"rust-srv-cache-"));
  const settings=await readFile(path.join(process.env.HOME,".rustup/settings.toml"),"utf8");
  toolBin=path.join(process.env.HOME,".rustup/toolchains",settings.match(/^default_toolchain\s*=\s*"([A-Za-z0-9][A-Za-z0-9._-]*)"\s*$/m)[1],"bin");
});
async function copiedFactory(dir) {
  const source=await readFile(new URL("./live-lab-rust-transport.mjs",import.meta.url),"utf8");
  await writeFile(path.join(dir,"factory.mjs"),source
    .replace("'./live-lab-native-transport.mjs'",JSON.stringify(new URL("./live-lab-native-transport.mjs",import.meta.url).href))
    .replace("fileURLToPath(new URL('../test-results/live-lab-rust/', import.meta.url))",JSON.stringify(path.join(dir,"builds")))
    .replace("fileURLToPath(new URL('./live-lab-rust/Cargo.toml', import.meta.url))",JSON.stringify(path.join(dir,"Cargo.toml")))
    .replace("'--target-dir', directory","'--target-dir', "+JSON.stringify(buildDirectory))
    .replace("join(directory, 'debug', 'live-lab-rust')",JSON.stringify(path.join(buildDirectory,"debug/live-lab-rust"))));
  return (await import(pathToFileURL(path.join(dir,"factory.mjs")))).createRustTransport;
}
async function crate(dir,source) {
  await mkdir(path.join(dir,"src"));
  await writeFile(path.join(dir,"src/main.rs"),source);
  for(const name of ["Cargo.toml","Cargo.lock"])
    await writeFile(path.join(dir,name),await readFile(new URL("./live-lab-rust/"+name,import.meta.url)));
}
function build(dir) {
  execFileSync(path.join(toolBin,"cargo"),["build","--offline","--locked","--quiet","--manifest-path",path.join(dir,"Cargo.toml"),"--target-dir",buildDirectory],{
    env:{PATH:`${toolBin}:/usr/bin:/bin`,HOME:process.env.HOME,TMPDIR:dir,
      CARGO_HOME:path.join(process.env.HOME,".cargo"),CARGO_NET_OFFLINE:"true",
      RUSTC:path.join(toolBin,"rustc"),RUSTDOC:path.join(toolBin,"rustdoc")},
    timeout:120000,maxBuffer:65536,stdio:"pipe"});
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
  const dir=await mkdtemp(path.join(temporaryRoot,"rust-srv-"));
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
  const helper=path.join(buildDirectory,"debug/live-lab-rust");
  await crate(dir,(await readFile(new URL("./live-lab-rust/src/main.rs",import.meta.url),"utf8"))
    .replace('https://10.113.21.86',`https://127.0.0.1:${server.address().port}`));
  try { build(dir); }
  catch(error) {
    for(const socket of sockets) socket.destroy();
    await new Promise(resolve=>server.close(resolve));
    await rm(dir,{recursive:true,force:true});
    throw error;
  }
  return {dir,helper,state,
    transport(options={}) {
      const context=validateNativeContext({...base,canaryCase:"srv",...options},errorCode);
      const t=createNativeTransport({...context,env,command:helper,args:[],errorCode});
      transports.push(t);return t;
    },
    async raw(input) {
      return await new Promise((resolve,reject)=>{
        const child=spawn(helper,[],{env,stdio:["pipe","pipe","pipe"]});
        let out=0,err=0,expired=false;
        const timer=setTimeout(()=>{expired=true;child.kill("SIGKILL");},19000);
        child.on("error",()=>child.kill("SIGKILL"));
        child.stdin.on("error",()=>child.kill("SIGKILL"));
        child.stdout.on("data",x=>{out+=x.length;if(out>6*1048576+256)child.kill("SIGKILL");});
        child.stderr.on("data",x=>{err+=x.length;if(err>4096)child.kill("SIGKILL");});
        child.on("close",code=>{clearTimeout(timer);if(expired)reject(new Error("TEST_CHILD_DEADLINE"));else resolve({code,out,err});});
        child.stdin.end(input);
      });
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

test("canonical CAA wire bytes unchanged; SRV context is explicit and closed", {timeout:120000}, async()=>{
  const dir=await mkdtemp(path.join(temporaryRoot,"rust-srv-wire-"));
  try {
    await crate(dir,'use std::io::{Read,Write}; fn main(){let mut b=String::new();std::io::stdin().read_to_string(&mut b).unwrap();std::io::stdout().write_all(serde_json::to_string(&serde_json::json!({"statusCode":200,"body":b})).unwrap().as_bytes()).unwrap();}');
    const factory=await copiedFactory(dir);
    const expected=JSON.stringify({protocol:1,mode:"run",runId:base.runId,view:base.view,route:root,method:"GET"});
    for (const canaryCase of [undefined,"caa","srv"]) {
      const {transport,close}=await factory({...base,canaryCase});
      try {
      const r=await bounded(transport,()=>transport(root,"GET"));
      assert.equal(r.body,canaryCase==="srv" ?
        JSON.stringify({protocol:1,mode:"run",runId:base.runId,view:base.view,canaryCase:"srv",route:root,method:"GET"}):expected);
      } finally {await close();}
    }
    for (const canaryCase of [null,"SRV","",false,{},[]])
      await assert.rejects(createRustTransport({...base,canaryCase}),{code:errorCode});
    evidence.push({check:"canonical-wire",status:"passed",legacyVariants:2});
  } finally {await rm(dir,{recursive:true,force:true});}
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
  evidence.push({check:"outer-deadline-distinct-and-close-awaited",status:"passed",variants:2});
});

test("Node and independent native authority reject cross-case, duplicate, and noninteger requests with zero HTTP", {timeout:30000}, async()=>{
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
    for (const [context,r,m,data] of bad) {
      assert.throws(()=>validateNativeRequest(context,r,m,data,errorCode),{code:errorCode});
      const result=await f.raw(JSON.stringify({...context,route:r,method:m,...(data===undefined?{}:{data})}));
      assert.deepEqual(result,{code:1,out:0,err:0});
    }
    const input={...c,route:route("record:srv"),method:"POST",data:srv};
    for (const raw of [
      JSON.stringify(input).replace('"port":8443','"port":8443.0'),
      JSON.stringify(input).replace('"priority":10','"priority":10.0'),
      JSON.stringify(input).replace('"weight":20','"weight":20.0'),
      JSON.stringify(input).replace('"port":8443','"port":8.443e3'),
      JSON.stringify(input).replace('"priority":10','"priority":true'),
      JSON.stringify(input).replace('"weight":20','"weight":2e1'),
      JSON.stringify({...c,route:route("record:srv/x"),method:"PUT",data:{port:9443}}).replace("9443","9443.0"),
      JSON.stringify({...input,canaryCase:null}),
      JSON.stringify({...input,canaryCase:"SRV"}),
      JSON.stringify({...input,unknown:true}),
      JSON.stringify(input).replace('"canaryCase":"srv"','"canaryCase":"srv","canaryCase":"srv"'),
      JSON.stringify(input).replace('"port":8443','"port":8443,"port":8443'),
      JSON.stringify(input).replace('"port":8443','"port|unexpected":8443'),
      JSON.stringify(input).replace('"canaryCase":"srv"','"canaryCase":"unknown"'),
    ]) assert.deepEqual(await f.raw(raw),{code:1,out:0,err:0});
    assert.equal(f.state.connections,0);
    evidence.push({check:"authority",status:"passed",invalidNodeAndNative:bad.length,additionalNative:14,httpConnections:0});
    for(const projection of [fields["record:a"],fields["record:a"]+",ttl,use_ttl"]) {
      const accepted=await f.raw(JSON.stringify({...c,
        route:route("record:a/opaque:owned/default",{_return_fields:projection}),method:"GET"}));
      assert.equal(accepted.code,0);
      assert.equal(accepted.err,0);
      assert.ok(accepted.out>0);
    }
    assert.equal(f.state.connections,2);
  } finally {await f.close();}
});

async function runFixture(f, options={}) {
  let manifest;
  const snapshots=[];
  const transport=f.transport();
  const common={env,runId:base.runId,profile:"canary",canaryCase:"srv",
    persist:async m=>{manifest=structuredClone(m);snapshots.push(manifest);}};
  const result=await bounded(transport,()=>runLab({...common,mode:"run",transport,...options}));
  return {result,get manifest(){return manifest;},snapshots,common};
}

test("healthy actual child SRV has exact three creates, port-only update, owned projections and reverse cleanup", {timeout:30000}, async()=>{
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
    evidence.push({check:"healthy",status:"passed",POST:3,PUT:1,DELETE:3});
  } finally {await f.close();}
});

test("changed PUT reference is verified before adoption; foreign identity leaves sticky parent protection", {timeout:40000}, async()=>{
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
      evidence.push({check:`changed-reference-${change}`,status:"passed"});
    } finally {await f.close();}
  }
});

test("known-view partial recovery admits only its published zero/zone/A/SRV subset and never creates or updates", {timeout:30000}, async()=>{
  const f=await fixture();
  try {
    const run=await runFixture(f);
    assert.equal(run.result.status,"passed");
    const originalManifest=structuredClone(run.manifest);
    Object.freeze(originalManifest.entries); Object.freeze(originalManifest);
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
      const start=f.state.calls.length,transport=f.transport({mode:"recover"});
      const result=await bounded(transport,()=>runLab({...run.common,mode:"recover",manifest,transport}));
      assert.equal(result.cleanup,count===0?"not-needed":"passed");
      const calls=f.state.calls.slice(start);
      assert.equal(calls.filter(c=>["POST","PUT"].includes(c.method)).length,0);
      assert.equal(calls.filter(c=>c.method==="DELETE").length,count);
      assert.equal(f.state.rows.size,0);
    }
    evidence.push({check:"known-view-partial-recovery",status:"passed",subsets:[0,1,2,3],POST:0,PUT:0});
  } finally {await f.close();}
});

test("lost SRV POST/PUT/DELETE retain uncertainty, protect nested parent, and recover without mutation replay", {timeout:60000}, async()=>{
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
      const start=f.state.calls.length, transport=f.transport({mode:"recover"});
      await bounded(transport,()=>runLab({...run.common,mode:"recover",manifest:run.manifest,transport}));
      const recovery=f.state.calls.slice(start);
      assert.equal(recovery.filter(c=>["POST","PUT"].includes(c.method)).length,0);
      assert.equal(recovery.filter(c=>c.method==="DELETE" && c.endpoint.startsWith("zone_auth/")).length,0);
      assert.equal(f.state.calls.filter(c=>c.method==="POST" && c.endpoint==="record:srv").length,1);
      evidence.push({check:`lost-${fault}`,status:"passed",recoveryPOST:0,recoveryPUT:0,parentDELETE:0});
    } finally {await f.close();}
  }
});

test.after(async()=>{
  const directory=new URL("../test-results/live-lab-rust-srv/",import.meta.url);
  await mkdir(directory,{recursive:true});
  await writeFile(new URL(`focused-evidence-${Date.now()}-${process.pid}.json`,directory),JSON.stringify({checks:evidence},null,2)+"\n");
  if(buildDirectory) await rm(buildDirectory,{recursive:true,force:true});
});
