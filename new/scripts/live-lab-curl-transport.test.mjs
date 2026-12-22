import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm, mkdir, chmod } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import https from "node:https";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { createCurlTransport } from "./live-lab-curl-transport.mjs";
import { runLab } from "./live-validate-lab.mjs";
import { writeUniqueDiagnostic } from "./test-support/unique-diagnostic.mjs";

const root = "/wapi/v2.14/?_schema=1&_schema_version=2";
const credential = `fixture-${process.pid}-${Math.random().toString(36).slice(2)}:"\\end`;
const env = {PATH:process.env.PATH,WAPI_HOST:"10.113.21.86",WAPI_USERNAME:"fixture",WAPI_PASSWORD:credential,WAPI_LAB_MUTATION:"1"};
const context = {env,mode:"run",runId:"abcdefgh",view:"default"};
const error = {code:"CURL_TRANSPORT_ERROR"};
const evidenceDir = new URL("../test-results/live-lab-curl/",import.meta.url);
const evidence = [];

async function bounded(operation, close, timeout = 19000) {
  let timer, timedOut = false, closing;
  const deadline = new Promise((_,reject) => {
    timer = setTimeout(() => {
      timedOut = true;
      closing = Promise.resolve().then(close);
      closing.then(()=>reject(new Error("TEST_CHILD_DEADLINE")),()=>reject(new Error("TEST_CHILD_DEADLINE")));
    },timeout);
  });
  try { return await Promise.race([operation(),deadline]); }
  finally {
    clearTimeout(timer);
    if (timedOut) {
      try { await closing; }
      finally { throw new Error("TEST_CHILD_DEADLINE"); }
    }
  }
}

test("outer deadline cannot pass through close-induced expected transport rejection", async () => {
  let rejectOperation, closed = false;
  const operation = new Promise((_,reject)=>{ rejectOperation=reject; });
  await assert.rejects(bounded(
    ()=>assert.rejects(operation,error),
    async ()=>{ rejectOperation(Object.assign(new Error("CURL_TRANSPORT_ERROR"),error)); await Promise.resolve(); closed=true; },
    10,
  ),{message:"TEST_CHILD_DEADLINE"});
  assert.equal(closed,true);
});

test("curl/Bash shared-client factory authority, readiness, actual TLS wire and lifecycle", {timeout:180000}, async () => {
  const dir = await mkdtemp(path.join(tmpdir(),"lab-curl-"));
  const sockets = new Set();
  let server;
  const clients = new Set();
  try {
    for (const override of [{language:"sh"},{view:"\n"},{runId:"foreign!"},{env:{...env,WAPI_USERNAME:"bad:user"}},{env:{...env,WAPI_PASSWORD:""}}])
      await assert.rejects(createCurlTransport({...context,...override}),error);
    await assert.rejects(createCurlTransport({...context,env:{...env,PATH:"/nonexistent"}}),error);
    // Exact minimum-version guard, with private synthetic executable fixtures.
    for (const version of ["7.99.99","8.3.99","8.4.0","8.10.0","9.0.0","invalid"]) {
      const bin = path.join(dir,`bin-${version}`);
      await mkdir(bin);
      await writeFile(path.join(bin,"curl"),`#!/bin/sh\nprintf '%s\\n' 'curl ${version} fixture'\n`);
      await chmod(path.join(bin,"curl"),0o700);
      const factory = createCurlTransport({...context,env:{...env,PATH:bin}});
      if (["8.4.0","8.10.0","9.0.0"].includes(version)) {
        const client = await factory;
        await client.close();
        await assert.rejects(createCurlTransport({...context,language:"bash",env:{...env,PATH:bin}}),error);
      } else await assert.rejects(factory,error);
    }
    // Synthetic executables test the Node output boundary, not an independent
    // native protocol/parser. Every child is awaited through close.
    const fakeBin = path.join(dir,"framing-bin");
    await mkdir(fakeBin);
    const fakeCurl = path.join(fakeBin,"curl");
    for (const [label,script,expected] of [
      ["newline","printf 'body\\n200\\n200'",{statusCode:200,body:"body\n200"}],
      ["missing","printf '200'",null],
      ["status-range","printf 'body\\n600'",null],
      ["nonzero","printf 'private\\n200'; exit 28",null],
      ["signal","printf 'private\\n200'; kill -TERM $$",null],
      ["stderr","i=0; while [ \"$i\" -lt 5000 ]; do printf x >&2; i=$((i+1)); done; printf '\\n200'",null],
      ["utf8","printf '\\377\\n200'",null],
    ]) {
      await writeFile(fakeCurl,`#!/bin/sh\nif [ "$2" = "--version" ]; then printf 'curl 8.4.0 fixture\\n'; exit; fi\n${script}\n`);
      await chmod(fakeCurl,0o700);
      const client = await createCurlTransport({...context,env:{...env,PATH:fakeBin}});
      clients.add(client);
      if (expected) assert.deepEqual(await bounded(()=>client.transport(root,"GET"),client.close),expected,label);
      else await bounded(()=>assert.rejects(client.transport(root,"GET"),error),client.close);
      await client.close();
    }
    const oversized = await createCurlTransport({...context,env:{...env,PATH:fakeBin,
      WAPI_USERNAME:"😀".repeat(2047),WAPI_PASSWORD:"😀".repeat(2047)}});
    clients.add(oversized);
    await assert.rejects(oversized.transport(root,"GET"),error);
    await oversized.close();
    execFileSync("openssl",["req","-x509","-newkey","rsa:2048","-nodes","-keyout",path.join(dir,"key.pem"),"-out",path.join(dir,"cert.pem"),"-subj","/CN=localhost","-days","1"],{stdio:"ignore",timeout:10000});
    let scenario = "normal", requests = [], ticks = 0, journal = false;
    let rows = new Map(), calls = [], fault = "", lateLand;
    server = https.createServer({key:await readFile(path.join(dir,"key.pem")),cert:await readFile(path.join(dir,"cert.pem"))},(req,res) => {
      const chunks = [];
      req.on("data",chunk => chunks.push(chunk));
      req.on("end",() => {
        requests.push({method:req.method,url:req.url,headers:req.headers,body:Buffer.concat(chunks).toString()});
        if (journal) {
          const url = new URL(req.url,"https://localhost"), endpoint = url.pathname.slice("/wapi/v2.14/".length);
          const kind = endpoint.split("/")[0], raw = Buffer.concat(chunks).toString();
          calls.push({method:req.method,endpoint});
          const send = (value,status=200) => { res.writeHead(status); res.end(JSON.stringify(value)); };
          if (!endpoint) return send({requested_version:"2.14",supported_objects:["view","zone_auth","record:caa"]});
          if (endpoint === "view") return send([{name:"default",_ref:"view/default"}]);
          if (req.method === "POST") {
            const data = JSON.parse(raw), ref = kind+"/opaque:owned/default";
            const land = () => rows.set(ref,{...data,_ref:ref});
            if (fault === "POST" && kind === "record:caa") { fault=""; lateLand=land; req.socket.destroy(); return; }
            land(); return send(ref);
          }
          if (req.method === "DELETE") {
            if (fault === "DELETE" && kind === "record:caa") { fault=""; lateLand=()=>rows.delete(endpoint); req.socket.destroy(); return; }
            rows.delete(endpoint); return send(endpoint);
          }
          if (endpoint.includes("/")) return rows.has(endpoint) ? send(rows.get(endpoint)) : send({},404);
          return send([...rows.values()].filter(row=>row._ref.startsWith(kind+"/") &&
            [...url.searchParams].every(([key,value])=>key.startsWith("_") || row[key]===value)));
        }
        if (scenario === "redirect") { res.writeHead(302,{location:"https://127.0.0.1:1/forbidden"}); res.end("redirect"); }
        else if (scenario === "error") { res.writeHead(503); res.end("not JSON\n503"); }
        else if (scenario === "utf8") res.end(Buffer.from([0xff]));
        else if (scenario === "large") { res.writeHead(200,{"content-length":1048577}); res.end(Buffer.alloc(1048577,65)); }
        else if (scenario === "cap") res.end(Buffer.alloc(1048576,65));
        else if (scenario === "truncate") { res.writeHead(200,{"content-length":100}); res.write("short"); setTimeout(()=>res.destroy(),20); }
        else if (scenario === "hold") { res.writeHead(200); res.write("held"); }
        else if (scenario === "trickle") {
          res.writeHead(200); res.write("x");
          const timer = setInterval(()=>{ ticks++; res.write("x"); },100);
          res.on("close",()=>clearInterval(timer));
        } else res.end("line one\n200\n");
      });
    });
    server.on("connection",socket => { sockets.add(socket); socket.on("close",()=>sockets.delete(socket)); });
    await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
    const port = server.address().port;
    await writeFile(path.join(dir,"live-lab-native-transport.mjs"),await readFile(new URL("./live-lab-native-transport.mjs",import.meta.url)));
    await writeFile(path.join(dir,"live-lab-curl.sh"),await readFile(new URL("./live-lab-curl.sh",import.meta.url)));
    await writeFile(path.join(dir,"transport.mjs"),(await readFile(new URL("./live-lab-curl-transport.mjs",import.meta.url),"utf8")).replace('quote("https://10.113.21.86"+route)',`quote("https://127.0.0.1:${port}"+route)`));
    const {createCurlTransport:factory} = await import(pathToFileURL(path.join(dir,"transport.mjs")));
    // Ignored curlrc would break every request if --disable were not first.
    await writeFile(path.join(dir,".curlrc"),"url = https://127.0.0.1:1/forbidden\n");
    for (const language of ["curl","bash"]) {
      let client = await factory({...context,language});
      clients.add(client);
      const beforeTLS = requests.length;
      await bounded(()=>assert.rejects(client.transport(root,"GET"),error),client.close);
      assert.equal(requests.length,beforeTLS);
      await client.close();
      const injected = {...env,WAPI_ALLOW_INSECURE_TLS:"1",HOME:dir,CURL_HOME:dir,BASH_ENV:"/nonexistent",HTTPS_PROXY:"http://127.0.0.1:1",ALL_PROXY:"http://127.0.0.1:1"};
      client = await factory({...context,language,env:injected});
      clients.add(client);
      const call = (route=root,method="GET",data) => bounded(()=>client.transport(route,method,data),client.close);
      const beforeBad = requests.length;
      for (const [route,method,data] of [[root,"PUT"],[root+"&_schema=1","GET"],["/wapi/v2.14/record:a?","POST",{}],["/wapi/v2.14/zone_auth/x?_function=delete","DELETE"]])
        await assert.rejects(call(route,method,data),error);
      assert.equal(requests.length,beforeBad);
      assert.deepEqual(await call(),{statusCode:200,body:"line one\n200\n"});
      const wire = requests.at(-1);
      assert.equal(wire.headers.authorization,`Basic ${Buffer.from("fixture:"+credential).toString("base64")}`);
      assert.equal(wire.headers["content-type"],"application/json");
      const data = {fqdn:"wapi-qa-abcdefgh.invalid",view:"default",comment:"wapi-lab-owner:abcdefgh",disable:true};
      await call("/wapi/v2.14/zone_auth?","POST",data);
      assert.equal(requests.at(-1).body,JSON.stringify(data));
      for (const value of ["redirect","error"]) {
        scenario = value;
        const before = requests.length;
        const result = await call();
        assert.equal(result.statusCode,value === "redirect" ? 302 : 503);
        assert.equal(result.body,value === "redirect" ? "redirect" : "not JSON\n503");
        assert.equal(requests.length,before+1);
      }
      for (const value of ["utf8","large","truncate"]) {
        scenario = value;
        await assert.rejects(call(),error);
      }
      scenario = "cap";
      assert.equal((await call()).body.length,1048576);
      scenario = "trickle";
      ticks = 0;
      const start = Date.now();
      await assert.rejects(call(),error);
      const elapsed = Date.now()-start;
      assert.ok(elapsed >= 14000 && elapsed < 16500,`native deadline elapsed ${elapsed}`);
      assert.ok(ticks > 100);
      evidence.push({language,trickleMilliseconds:elapsed,ticks,wireCount:requests.length});
      scenario = "hold";
      const pending = call();
      const rejected = assert.rejects(pending,error);
      // Wait for actual wire receipt, bounded independently of the child.
      const count = requests.length;
      await new Promise((resolve,reject)=>{
        const deadline = setTimeout(()=>{clearInterval(timer);reject(new Error("TEST_CHILD_DEADLINE"));},2000);
        const timer = setInterval(()=>{ if(requests.length > count) {clearTimeout(deadline);clearInterval(timer);resolve();}},5);
      });
      await assert.rejects(client.transport(root,"GET"),error);
      await client.close();
      await rejected;
      await client.close();
      await assert.rejects(client.transport(root,"GET"),error);
      scenario = "normal";
    }
    // Config quoting also preserves POST JSON containing both slash and quote.
    const view = 'fixture"\\:view';
    const special = await factory({...context,view,env:{...env,WAPI_ALLOW_INSECURE_TLS:"1"}});
    clients.add(special);
    const payload = {fqdn:"wapi-qa-abcdefgh.invalid",view,comment:"wapi-lab-owner:abcdefgh",disable:true};
    await bounded(()=>special.transport("/wapi/v2.14/zone_auth?","POST",payload),special.close);
    assert.equal(requests.at(-1).body,JSON.stringify(payload));
    await special.close();
    journal = true;
    for (const language of ["curl","bash"]) for (const failureMode of ["healthy","POST","DELETE"]) {
      rows = new Map(); calls = []; fault = failureMode; lateLand = undefined;
      let manifest;
      const testEnv = {...env,WAPI_ALLOW_INSECURE_TLS:"1"};
      const options = {env:testEnv,runId:"abcdefgh",profile:"canary",canaryCase:"caa",
        persist:async value => { manifest=structuredClone(value); }};
      const client = await factory({...context,env:testEnv,language});
      clients.add(client);
      const result = await bounded(()=>runLab({...options,mode:"run",transport:client.transport}),client.close);
      await client.close();
      assert.equal(calls.filter(x=>x.method==="POST").length,2);
      assert.equal(calls.filter(x=>x.method==="PUT").length,0);
      if (failureMode === "healthy") {
        assert.equal(result.status,"passed");
        assert.deepEqual(calls.filter(x=>x.method==="DELETE").map(x=>x.endpoint.split("/")[0]),["record:caa","zone_auth"]);
        assert.equal(rows.size,0);
      } else {
        assert.notEqual(result.status,"passed");
        assert.equal(manifest.entries.find(e=>e.type==="record:caa").unresolved,true);
        assert.equal(calls.filter(x=>x.method==="DELETE" && x.endpoint.startsWith("zone_auth/")).length,0);
        assert.equal(calls.filter(x=>x.method===failureMode && x.endpoint.startsWith("record:caa")).length,1);
        assert.ok(lateLand);
        lateLand();
        const start = calls.length;
        const recovery = await factory({...context,env:testEnv,mode:"recover",language});
        clients.add(recovery);
        await bounded(()=>runLab({...options,mode:"recover",manifest,transport:recovery.transport}),recovery.close);
        await recovery.close();
        assert.equal(calls.slice(start).filter(x=>["POST","PUT"].includes(x.method)).length,0);
        assert.equal(calls.slice(start).filter(x=>x.method==="DELETE" && x.endpoint.startsWith("zone_auth/")).length,0);
      }
      evidence.push({language,journalScenario:failureMode,calls});
    }
    await mkdir(evidenceDir,{recursive:true});
    await writeUniqueDiagnostic(evidenceDir,"evidence",JSON.stringify({executionPaths:"curl and Bash exec curl: same HTTP client",evidence,requests:requests.map(({method,url})=>({method,url}))},null,2));
  } finally {
    await Promise.all([...clients].map(client=>client.close()));
    for (const socket of sockets) socket.destroy();
    if (server) await new Promise(resolve=>server.close(resolve));
    await rm(dir,{recursive:true,force:true});
  }
});
