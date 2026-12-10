import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const helper = fileURLToPath(new URL("./live-lab-python.py", import.meta.url));
const fail = () => { throw Object.assign(new Error("PYTHON_TRANSPORT_ERROR"), { code: "PYTHON_TRANSPORT_ERROR" }); };
const fields = { zone_auth: "fqdn,view,comment,disable", "record:caa": "name,view,comment,disable,ca_flag,ca_tag,ca_value" };
function validate(c, route, method, data) {
  if (typeof route !== "string" || route.length > 4096 || !["GET", "POST", "DELETE"].includes(method)) fail();
  const match = /^\/wapi\/v2\.14\/([A-Za-z0-9_:./-]*)\?([^#]*)$/.exec(route);
  if (!match || match[1].includes("..")) fail();
  try { decodeURIComponent(match[2].replace(/\+/g," ")); } catch { fail(); }
  const params = new URLSearchParams(match[2]), q = Object.fromEntries(params);
  if ([...params].length !== Object.keys(q).length || [...params].some(([k,v]) => /[\x00-\x1f\x7f]/.test(k+v))) fail();
  const p = match[1], type = p.split("/")[0], ref = p.includes("/");
  const equal = (a,b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
  if (p === "" && method === "GET" && data === undefined && equal(q, {_schema:"1",_schema_version:"2"})) return;
  if (p === "view" && method === "GET" && data === undefined && equal(q,{_max_results:"16",_return_fields:"name"})) return;
  if (!Object.hasOwn(fields,type) || (ref && !new RegExp(`^${type}/[A-Za-z0-9_:./-]+$`).test(p))) fail();
  const name = type === "zone_auth" ? `wapi-qa-${c.runId}.invalid` : `owner-policy.wapi-qa-${c.runId}.invalid`;
  const identity = {[type === "zone_auth" ? "fqdn" : "name"]:name,view:c.view};
  if (method === "DELETE" && ref && !Object.keys(q).length && data === undefined) return;
  if (method === "GET" && data === undefined) {
    if (ref && equal(q,{_return_fields:fields[type]})) return;
    if (!ref && [false,true].some(owner => equal(q,{...identity,...(owner?{comment:`wapi-lab-owner:${c.runId}`} : {}),_max_results:"16",_return_fields:fields[type]}))) return;
  }
  if (method === "POST" && c.mode === "run" && !ref && !Object.keys(q).length && data && typeof data === "object" && !Array.isArray(data) &&
      equal(data,{...identity,comment:`wapi-lab-owner:${c.runId}`,disable:true,...(type === "record:caa" ? {ca_flag:0,ca_tag:"issue",ca_value:";"} : {})})) return;
  fail();
}

export function createPythonTransport({env = process.env, mode, runId, view}) {
  if (env.WAPI_HOST !== "10.113.21.86" || (env.WAPI_VERSION && env.WAPI_VERSION !== "v2.14") ||
      env.WAPI_LAB_MUTATION !== "1" || !["run","recover"].includes(mode) ||
      typeof runId !== "string" || !/^[a-z0-9]{8,32}$/.test(runId) ||
      typeof view !== "string" || !view.length || view.length > 256 || /[\x00-\x1f\x7f]/.test(view) ||
      (env.WAPI_ALLOW_INSECURE_TLS !== undefined && !["","0","1"].includes(env.WAPI_ALLOW_INSECURE_TLS)) ||
      (typeof env.WAPI_USERNAME === "string" && env.WAPI_USERNAME.includes(":")) ||
      !["WAPI_USERNAME","WAPI_PASSWORD"].every(k => typeof env[k] === "string" && env[k].length > 0 && env[k].length < 4096 && !/[\x00-\x1f\x7f]/.test(env[k]))) fail();
  const context = {protocol:1,mode,runId,view};
  const childEnv = {};
  for (const key of ["PATH","SSL_CERT_FILE","SSL_CERT_DIR","WAPI_USERNAME","WAPI_PASSWORD","WAPI_ALLOW_INSECURE_TLS"])
    if (typeof env[key] === "string") childEnv[key] = env[key];
  let busy = false;
  return async (route, method, data) => {
    validate(context,route,method,data);
    const input = JSON.stringify({...context,route,method,...(data === undefined ? {} : {data})});
    if (Buffer.byteLength(input) > 16384 || busy) fail();
    busy = true;
    try {
      return await new Promise((resolve,reject) => {
        let child, bad = false, size = 0, stderr = 0, chunks = [];
        const abort = () => { bad = true; child?.kill("SIGKILL"); };
        try { child = spawn("python3",["-I","-B",helper],{env:childEnv,stdio:["pipe","pipe","pipe"],shell:false}); }
        catch { reject(Object.assign(new Error("PYTHON_TRANSPORT_ERROR"),{code:"PYTHON_TRANSPORT_ERROR"})); return; }
        const timer = setTimeout(abort,17000);
        child.on("error",abort);
        child.stdin.on("error",abort);
        child.stdout.on("data",chunk => { size += chunk.length; if (size > 6*1048576+256) abort(); else chunks.push(chunk); });
        child.stderr.on("data",chunk => { stderr += chunk.length; if (stderr > 4096) abort(); });
        child.on("close",(code,signal) => {
          clearTimeout(timer);
          try {
            if (bad || code !== 0 || signal || stderr) fail();
            const text = new TextDecoder("utf-8",{fatal:true}).decode(Buffer.concat(chunks));
            const r = JSON.parse(text);
            if (!r || Object.keys(r).sort().join(",") !== "body,statusCode" || !Number.isInteger(r.statusCode) ||
                r.statusCode < 100 || r.statusCode > 599 || typeof r.body !== "string" || Buffer.byteLength(r.body)>1048576) fail();
            resolve(r);
          } catch { reject(Object.assign(new Error("PYTHON_TRANSPORT_ERROR"),{code:"PYTHON_TRANSPORT_ERROR"})); }
        });
        child.stdin.end(input);
      });
    } finally { busy = false; }
  };
}
