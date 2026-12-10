import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm, realpath } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import https from "node:https";
import { execFileSync, spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { createPythonTransport } from "./live-lab-python-transport.mjs";
import { validateNativeContext } from "./live-lab-native-transport.mjs";
import { runLab } from "./live-validate-lab.mjs";
import { withLabWriterLock } from "./lab-writer-lock.mjs";

// Runtime-generated synthetic credentials are loopback-only test fixtures.
const syntheticCredentialFixture = `noncredential-fixture-${process.pid}`;
const env = {PATH:process.env.PATH,WAPI_HOST:"10.113.21.86",WAPI_USERNAME:"test",WAPI_PASSWORD:syntheticCredentialFixture,WAPI_LAB_MUTATION:"1"};
const context = {env,mode:"run",runId:"abcdefgh",view:"default"};
const root = "/wapi/v2.14/?_schema=1&_schema_version=2";
async function copyTransport(dir, name = "transport.mjs", sharedSource) {
  const sharedName = `${name}.native.mjs`;
  await writeFile(path.join(dir,sharedName),sharedSource ??
    await readFile(new URL("./live-lab-native-transport.mjs",import.meta.url),"utf8"));
  const wrapper = await readFile(new URL("./live-lab-python-transport.mjs",import.meta.url),"utf8");
  const modulePath = path.join(dir,name);
  await writeFile(modulePath,wrapper.replace("./live-lab-native-transport.mjs",`./${sharedName}`));
  return modulePath;
}
test("factory independently requires credentials and context", () => {
  assert.deepEqual(validateNativeContext(context,"GO_TRANSPORT_ERROR"),
    {protocol:1,mode:"run",runId:"abcdefgh",view:"default"});
  assert.throws(()=>validateNativeContext({...context,runId:"foreign!"},"GO_TRANSPORT_ERROR"),
    {code:"GO_TRANSPORT_ERROR"});
  for (const overrides of [{env:{...env,WAPI_PASSWORD:""}},{mode:"dry-run"},{runId:"foreign!"},{view:"\n"}])
    assert.throws(() => createPythonTransport({...context,...overrides}),/PYTHON_TRANSPORT_ERROR/);
  for (const overrides of [{WAPI_USERNAME:"invalid:user"},{WAPI_ALLOW_INSECURE_TLS:"yes"}])
    assert.throws(()=>createPythonTransport({...context,env:{...env,...overrides}}),/PYTHON_TRANSPORT_ERROR/);
  assert.equal(typeof createPythonTransport({...context,env:{...env,WAPI_PASSWORD:`${syntheticCredentialFixture}:suffix`}}),"function");
});
test("Node authority rejects foreign routes, query duplicates, payloads before spawn", async () => {
  const transport = createPythonTransport({...context,env:{...env,PATH:"/nonexistent"}});
  for (const [route,method,data] of [
    [root,"PUT"], [root+"&_schema=1","GET"], ["/wapi/v2.14/record:a?","POST",{}],
    ["/wapi/v2.14/zone_auth?","POST",{fqdn:"foreign.invalid"}],
    ["/wapi/v2.14/zone_auth/a%2fb?","DELETE"],
    ["/wapi/v2.14/zone_auth/x?_function=delete","DELETE"],
  ]) await assert.rejects(transport(route,method,data),/PYTHON_TRANSPORT_ERROR/);
  await assert.rejects(transport(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
  await assert.rejects(transport(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
});
test("native independently rejects foreign authority and malformed protocol without network", () => {
  const helper = new URL("./live-lab-python.py",import.meta.url);
  const base = {protocol:1,mode:"run",runId:"abcdefgh",view:"default",route:root,method:"GET"};
  for (const value of [
    {...base,protocol:true}, {...base,extra:"unknown"}, {...base,data:null},
    {...base,route:"/wapi/v2.14/zone_auth?","method":"POST",data:{fqdn:"foreign.invalid"}},
    {...base,route:"/wapi/v2.14/constructor/x?","method":"DELETE"},
    {...base,route:root+"&_schema=1"},
    {...base,route:"/wapi/v2.14/zone_auth/x%2fy?","method":"DELETE"},
    {...base,mode:"recover",route:"/wapi/v2.14/record:caa?",method:"POST",data:{}},
  ]) {
    const child = spawnSync("python3",["-I","-B",helper.pathname],{
      env:{PATH:process.env.PATH,WAPI_USERNAME:"test",WAPI_PASSWORD:syntheticCredentialFixture},
      input:JSON.stringify(value),timeout:2000});
    assert.equal(child.status,1);
    assert.equal(child.stdout.length,0);
    assert.equal(child.stderr.length,0);
  }
  for (const overrides of [
    {WAPI_USERNAME:""}, {WAPI_PASSWORD:""}, {WAPI_USERNAME:"invalid:user"},
    {WAPI_PASSWORD:`${syntheticCredentialFixture}\n`}, {WAPI_ALLOW_INSECURE_TLS:"yes"},
  ]) {
    const child=spawnSync("python3",["-I","-B",helper.pathname],{
      env:{PATH:process.env.PATH,WAPI_USERNAME:"test",WAPI_PASSWORD:syntheticCredentialFixture,...overrides},
      input:JSON.stringify(base),timeout:2000});
    assert.equal(child.status,1);
    assert.equal(child.stdout.length,0);
    assert.equal(child.stderr.length,0);
  }
});

test("actual child parent hard deadline and synchronized EPIPE await death before lock cleanup", async () => {
  const dir=await mkdtemp(path.join(await realpath(tmpdir()),"lab-python-parent-"));
  try {
    const original=await readFile(new URL("./live-lab-native-transport.mjs",import.meta.url),"utf8");
    for (const scenario of ["deadline","epipe"]) {
      const marker=path.join(dir,scenario+".pid");
      const source=`import os,time,pathlib,sys\n${scenario==="epipe" ? "os.close(0)\n" : ""}pathlib.Path(${JSON.stringify(marker)}).write_text(str(os.getpid()))\n${scenario==="epipe" ? 'print("READY",flush=True)\n' : ""}time.sleep(60)\n`;
      await writeFile(path.join(dir,"live-lab-python.py"),source);
      let module=original;
      if (scenario==="deadline") module=module.replace("setTimeout(abort,17000)","setTimeout(abort,300)");
      else module='import { writeFileSync } from "node:fs";\n'+module
        .replace('child.stdin.on("error",abort);',
          `child.stdin.on("error",error => { writeFileSync(${JSON.stringify(path.join(dir,"epipe.code"))},error.code); abort(); });`)
        .replace("child.stdin.end(input);",
          'child.stdout.once("data", () => { child.stdin.end(input); });');
      const modulePath=await copyTransport(dir,scenario+".mjs",module);
      const {createPythonTransport:factory}=await import(pathToFileURL(modulePath));
      await assert.rejects(withLabWriterLock(dir,async()=>{
        await assert.rejects(factory(context)(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
        const pid=Number(await readFile(marker,"utf8"));
        assert.throws(()=>process.kill(pid,0),{code:"ESRCH"});
        await readFile(path.join(dir,".writer.lock"));
        throw new Error("child-closed-before-unlock");
      }),/child-closed-before-unlock/);
      await assert.rejects(readFile(path.join(dir,".writer.lock")),{code:"ENOENT"});
      if (scenario==="epipe") assert.equal(await readFile(path.join(dir,"epipe.code"),"utf8"),"EPIPE");
    }
  } finally { await rm(dir,{recursive:true,force:true}); }
});

test("shared close kills and awaits active child, rejects busy/closed calls, and is idempotent", async () => {
  const dir=await mkdtemp(path.join(await realpath(tmpdir()),"lab-python-close-"));
  try {
    const marker=path.join(dir,"child.pid");
    await writeFile(path.join(dir,"live-lab-python.py"),
      `import sys,time,pathlib,os\nsys.stdin.read()\npathlib.Path(${JSON.stringify(marker)}).write_text(str(os.getpid()))\ntime.sleep(60)\n`);
    const {createPythonTransport:factory}=await import(pathToFileURL(await copyTransport(dir)));
    const transport=factory(context);
    const rejected=assert.rejects(transport(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
    let pid;
    for (let attempt=0;attempt<100;attempt++) {
      try { pid=Number(await readFile(marker,"utf8")); break; }
      catch (error) { if (error.code!=="ENOENT") throw error; }
      await new Promise(resolve=>setTimeout(resolve,20));
    }
    assert.ok(pid,"active helper started");
    await assert.rejects(transport(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
    await Promise.all([transport.close(),transport.close()]);
    assert.throws(()=>process.kill(pid,0),{code:"ESRCH"});
    await rejected;
    await rm(marker);
    await assert.rejects(transport(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
    await transport.close();
    await assert.rejects(readFile(marker),{code:"ENOENT"});
    const idle=factory(context);
    await idle.close();
    await assert.rejects(idle(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
    await assert.rejects(readFile(marker),{code:"ENOENT"});
  } finally { await rm(dir,{recursive:true,force:true}); }
});
test("actual isolated child TLS, request payloads, private HTTP status, redirects, bounds", async () => {
  const dir = await mkdtemp(path.join(tmpdir(),"lab-python-"));
  let server;
  try {
    execFileSync("openssl",["req","-x509","-newkey","rsa:2048","-nodes","-keyout",path.join(dir,"key"),"-out",path.join(dir,"cert"),"-days","1","-subj","/CN=localhost"],{stdio:"ignore"});
    const captured = [];
    let behavior = "ok", connections = 0;
    server = https.createServer({key:await readFile(path.join(dir,"key")),cert:await readFile(path.join(dir,"cert"))},(req,res) => {
      connections++;
      let body = "";
      req.on("data",x => body += x);
      req.on("end",() => {
        captured.push({method:req.method,url:req.url,body});
        if (behavior === "error") { res.writeHead(403); res.end("private-not-json"); }
        else if (behavior === "redirect") { res.writeHead(302,{location:"https://127.0.0.1/forbidden"}); res.end(""); }
        else if (behavior === "oversize") res.end("x".repeat(1048577));
        else if (behavior === "truncated") { res.writeHead(200,{"content-length":"100"}); res.end("short"); }
        else if (behavior === "trickle") {
          res.writeHead(200);
          const timer=setInterval(()=>res.write(" "),100);
          res.on("close",()=>clearInterval(timer));
        }
        else res.end("[]");
      });
    });
    await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
    const port = server.address().port;
    const native = await readFile(new URL("./live-lab-python.py",import.meta.url),"utf8");
    await writeFile(path.join(dir,"live-lab-python.py"),native.replace('HTTPSConnection("10.113.21.86", timeout=15','HTTPSConnection("127.0.0.1", port='+port+', timeout=15'));
    await copyTransport(dir);
    const {createPythonTransport:factory} = await import(pathToFileURL(path.join(dir,"transport.mjs")));
    await assert.rejects(factory(context)(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
    assert.equal(connections,0);
    const transport = factory({...context,env:{...env,WAPI_PASSWORD:`${syntheticCredentialFixture}:suffix`,WAPI_ALLOW_INSECURE_TLS:"1",HTTPS_PROXY:"http://127.0.0.1:1",PYTHONPATH:"/invalid"}});
    assert.deepEqual(await transport(root,"GET"),{statusCode:200,body:"[]"});
    const zone = {fqdn:"wapi-qa-abcdefgh.invalid",view:"default",comment:"wapi-lab-owner:abcdefgh",disable:true};
    const caa = {name:"owner-policy.wapi-qa-abcdefgh.invalid",view:"default",comment:zone.comment,disable:true,ca_flag:0,ca_tag:"issue",ca_value:";"};
    await transport("/wapi/v2.14/zone_auth?","POST",zone);
    await transport("/wapi/v2.14/record:caa?","POST",caa);
    await transport("/wapi/v2.14/record:caa/abc:owned/default?","DELETE");
    await transport("/wapi/v2.14/zone_auth/abc:owned/default?","DELETE");
    assert.deepEqual(captured.filter(x=>x.method==="POST").map(x=>JSON.parse(x.body)),[zone,caa]);
    assert.equal(captured.filter(x=>x.method==="PUT").length,0);
    behavior="error";
    const error = await transport(root,"GET");
    assert.equal(error.statusCode,403);
    assert.ok(error.body === "private-not-json","private error body retained internally");
    behavior="redirect";
    assert.equal((await transport(root,"GET")).statusCode,302);
    for (const b of ["oversize","truncated"]) {
      behavior=b;
      await assert.rejects(transport(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
    }
    const before=connections;
    await assert.rejects(transport("/wapi/v2.14/zone_auth?","POST",{...zone,disable:false}),/PYTHON_TRANSPORT_ERROR/);
    await assert.rejects(factory({...context,mode:"recover",env:{...env,WAPI_ALLOW_INSECURE_TLS:"1"}})("/wapi/v2.14/zone_auth?","POST",zone),/PYTHON_TRANSPORT_ERROR/);
    assert.equal(connections,before);
    behavior="trickle";
    const started=Date.now();
    await assert.rejects(transport(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
    assert.ok(Date.now()-started>=14000 && Date.now()-started<17500,"whole-request deadline bounds an active trickle");
  } finally {
    if (server) await new Promise(resolve => server.close(resolve));
    await rm(dir,{recursive:true,force:true});
  }
});

test("IPC failure envelopes and child close are mandatory", async () => {
  const dir = await mkdtemp(path.join(await realpath(tmpdir()),"lab-python-ipc-"));
  try {
    await copyTransport(dir);
    const {createPythonTransport:factory} = await import(pathToFileURL(path.join(dir,"transport.mjs")));
    for (const source of [
      'import sys\nsys.stdin.read()\nprint(\'{"statusCode":200,"body":""} trailing\')',
      'import sys\nsys.stdin.read()\nprint(\'{"statusCode":200,"body":"","extra":1}\')',
      'import sys\nsys.stdin.read()\nsys.stdout.buffer.write(b"\\xff")',
      'import sys\nsys.stdin.read()\nsys.stderr.write("x"*10000)',
      'import sys\nsys.stdin.read()\nsys.exit(1)',
      'import sys\nsys.stdin.read()\nsys.stdout.write("x"*6300000)',
    ]) {
      await writeFile(path.join(dir,"live-lab-python.py"),source);
      await assert.rejects(factory(context)(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
    }
    const marker=path.join(dir,"closed");
    await writeFile(path.join(dir,"live-lab-python.py"),
      `import sys,time,pathlib\nsys.stdin.read()\nprint('{"statusCode":200,"body":""}',flush=True)\ntime.sleep(0.15)\npathlib.Path(${JSON.stringify(marker)}).write_text("closed")\n`);
    await factory(context)(root,"GET");
    assert.equal(await readFile(marker,"utf8"),"closed");
    await rm(marker);
    await writeFile(path.join(dir,"live-lab-python.py"),
      `import sys,time,pathlib\nsys.stdin.read()\nprint('invalid',flush=True)\ntime.sleep(0.15)\npathlib.Path(${JSON.stringify(marker)}).write_text("closed")\n`);
    await assert.rejects(withLabWriterLock(dir,async()=>{
      await assert.rejects(factory(context)(root,"GET"),/PYTHON_TRANSPORT_ERROR/);
      assert.equal(await readFile(marker,"utf8"),"closed");
      assert.ok((await readFile(path.join(dir,".writer.lock"))).length===0);
      throw new Error("expected-safe-rejection");
    }),/expected-safe-rejection/);
    assert.equal(await readFile(marker,"utf8"),"closed");
    await assert.rejects(readFile(path.join(dir,".writer.lock")),{code:"ENOENT"});
    await writeFile(path.join(dir,"live-lab-python.py"),
      'import sys,json\nsys.stdin.read()\nsys.stdout.write(json.dumps({"statusCode":200,"body":"\\x00"*1048576}))\n');
    const expanded=await factory(context)(root,"GET");
    assert.equal(Buffer.byteLength(expanded.body),1048576);
    assert.ok(expanded.body.charCodeAt(0)===0,"maximum escaped envelope accepted");
  } finally { await rm(dir,{recursive:true,force:true}); }
});

test("actual child runner journal: healthy, lost POST late landing, lost DELETE parent protection and recovery", async () => {
  const dir = await mkdtemp(path.join(tmpdir(),"lab-python-journal-"));
  let server;
  try {
    execFileSync("openssl",["req","-x509","-newkey","rsa:2048","-nodes","-keyout",path.join(dir,"key"),"-out",path.join(dir,"cert"),"-days","1","-subj","/CN=localhost"],{stdio:"ignore"});
    let rows = new Map(), calls = [], fault = "", lateLand;
    server = https.createServer({key:await readFile(path.join(dir,"key")),cert:await readFile(path.join(dir,"cert"))},(req,res) => {
      let raw="";
      req.on("data",x=>raw+=x);
      req.on("end",()=>{
        const url=new URL(req.url,"https://localhost"), endpoint=url.pathname.slice("/wapi/v2.14/".length);
        const kind=endpoint.split("/")[0];
        calls.push({method:req.method,endpoint,data:raw ? JSON.parse(raw):undefined});
        const send=(value,status=200)=>{res.writeHead(status);res.end(JSON.stringify(value));};
        if (!endpoint) return send({requested_version:"2.14",supported_objects:["view","zone_auth","record:caa"]});
        if (endpoint==="view") return send([{name:"default",_ref:"view/default"}]);
        if (req.method==="POST") {
          const data=JSON.parse(raw), ref=kind+"/opaque:owned/default";
          const land=()=>rows.set(ref,{...data,_ref:ref});
          if (fault==="POST" && kind==="record:caa") {
            fault=""; lateLand=land; req.socket.destroy(); return;
          }
          land(); return send(ref);
        }
        if (req.method==="DELETE") {
          if (fault==="DELETE" && kind==="record:caa") {
            fault=""; lateLand=()=>rows.delete(endpoint); req.socket.destroy(); return;
          }
          rows.delete(endpoint); return send(endpoint);
        }
        if (endpoint.includes("/")) return rows.has(endpoint) ? send(rows.get(endpoint)) : send({},404);
        return send([...rows.values()].filter(row=>row._ref.startsWith(kind+"/") &&
          [...url.searchParams].every(([key,value])=>key.startsWith("_") || row[key]===value)));
      });
    });
    await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
    const port=server.address().port;
    await writeFile(path.join(dir,"live-lab-python.py"),(await readFile(new URL("./live-lab-python.py",import.meta.url),"utf8"))
      .replace('HTTPSConnection("10.113.21.86", timeout=15','HTTPSConnection("127.0.0.1", port='+port+', timeout=15'));
    await copyTransport(dir);
    const {createPythonTransport:factory}=await import(pathToFileURL(path.join(dir,"transport.mjs")));
    const testEnv={...env,WAPI_ALLOW_INSECURE_TLS:"1"};
    for (const scenario of ["healthy","POST","DELETE"]) {
      rows=new Map();calls=[];fault=scenario;lateLand=undefined;
      let manifest;
      const snapshots=[];
      const options={env:testEnv,runId:"abcdefgh",profile:"canary",canaryCase:"caa",
        persist:async m=>{manifest=structuredClone(m);snapshots.push(manifest);}};
      const result=await runLab({...options,mode:"run",transport:factory({...context,env:testEnv})});
      assert.equal(calls.filter(x=>x.method==="POST").length,2);
      assert.equal(calls.filter(x=>x.method==="PUT").length,0);
      assert.ok(snapshots.some(m=>m.entries.some(e=>e.type==="record:caa")),"exact CAA intent published");
      if (scenario==="healthy") {
        assert.equal(result.status,"passed");
        assert.deepEqual(calls.filter(x=>x.method==="DELETE").map(x=>x.endpoint.split("/")[0]),["record:caa","zone_auth"]);
        assert.equal(rows.size,0);
      } else {
        assert.notEqual(result.status,"passed");
        assert.equal(manifest.entries.find(e=>e.type==="record:caa").unresolved,true);
        assert.equal(calls.filter(x=>x.method==="DELETE" && x.endpoint.startsWith("zone_auth/")).length,0);
        assert.ok(lateLand,"server-side delayed mutation remains possible after child close");
        lateLand();
        const start=calls.length;
        await runLab({...options,mode:"recover",manifest,
          transport:factory({...context,env:testEnv,mode:"recover"})});
        assert.equal(calls.slice(start).filter(x=>["POST","PUT"].includes(x.method)).length,0);
        assert.equal(calls.slice(start).filter(x=>x.method==="DELETE" && x.endpoint.startsWith("zone_auth/")).length,0);
        assert.equal(calls.filter(x=>x.method==="POST").length,2);
      }
    }
  } finally {
    if (server) await new Promise(resolve=>server.close(resolve));
    await rm(dir,{recursive:true,force:true});
  }
});
