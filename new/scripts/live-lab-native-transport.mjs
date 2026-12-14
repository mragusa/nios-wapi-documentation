import { spawn } from "node:child_process";
const failure = code => Object.assign(new Error(code), { code });
const fields = { zone_auth: "fqdn,view,comment,disable", "record:caa": "name,view,comment,disable,ca_flag,ca_tag,ca_value" };
const srvFields = { zone_auth: fields.zone_auth, "record:a": "name,view,comment,ipv4addr", "record:srv": "name,view,comment,target,port,priority,weight" };
function validate(c, route, method, data, fail) {
  if (c.canaryCase !== undefined && !["caa","srv"].includes(c.canaryCase)) fail();
  const srv = c.canaryCase === "srv", projections = srv ? srvFields : fields;
  if (typeof route !== "string" || route.length > 4096 || !["GET", "POST", "DELETE", "PUT"].includes(method)) fail();
  const match = /^\/wapi\/v2\.14\/([A-Za-z0-9_:./-]*)\?([^#]*)$/.exec(route);
  if (!match || match[1].includes("..")) fail();
  try { decodeURIComponent(match[2].replace(/\+/g," ")); } catch { fail(); }
  const params = new URLSearchParams(match[2]), q = Object.fromEntries(params);
  if ([...params].length !== Object.keys(q).length || [...params].some(([k,v]) => /[\x00-\x1f\x7f]/.test(k+v))) fail();
  const p = match[1], type = p.split("/")[0], ref = p.includes("/");
  const equal = (a,b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
  if (p === "" && method === "GET" && data === undefined && equal(q, {_schema:"1",_schema_version:"2"})) return;
  if (p === "view" && method === "GET" && data === undefined && equal(q,{_max_results:"16",_return_fields:"name"})) return;
  if (!Object.hasOwn(projections,type) || (ref && !new RegExp(`^${type}/[A-Za-z0-9_:./-]+$`).test(p))) fail();
  const zone = `wapi-qa-${c.runId}.invalid`;
  const name = type === "zone_auth" ? zone : type === "record:a" ? `alpha.${zone}` : type === "record:srv" ? `_wapi._tcp.service.${zone}` : `owner-policy.${zone}`;
  const identity = {[type === "zone_auth" ? "fqdn" : "name"]:name,view:c.view};
  if (method === "DELETE" && ref && !Object.keys(q).length && data === undefined) return;
  if (method === "GET" && data === undefined) {
    if (ref && (equal(q,{_return_fields:projections[type]}) ||
        (srv && type === "record:a" && equal(q,{_return_fields:projections[type]+",ttl,use_ttl"})))) return;
    if (!ref && [false,true].some(owner => equal(q,{...identity,...(owner?{comment:`wapi-lab-owner:${c.runId}`} : {}),_max_results:"16",_return_fields:projections[type]}))) return;
  }
  if (method === "PUT" && srv && c.mode === "run" && type === "record:srv" && ref && !Object.keys(q).length &&
      data && typeof data === "object" && !Array.isArray(data) && equal(data,{port:9443})) return;
  const extra = type === "record:a" ? {ipv4addr:"192.0.2.10"} :
    type === "record:srv" ? {target:`alpha.${zone}`,port:8443,priority:10,weight:20} :
    {disable:true,...(type === "record:caa" ? {ca_flag:0,ca_tag:"issue",ca_value:";"} : {})};
  if (method === "POST" && c.mode === "run" && !ref && !Object.keys(q).length && data && typeof data === "object" && !Array.isArray(data) &&
      equal(data,{...identity,comment:`wapi-lab-owner:${c.runId}`,...extra})) return;
  fail();
}

export function validateNativeRequest(context, route, method, data, errorCode) {
  validate(context, route, method, data, () => { throw failure(errorCode); });
}

export function validateNativeContext({env = process.env, mode, runId, view, canaryCase}, errorCode) {
  const fail = () => { throw failure(errorCode); };
  if (env.WAPI_HOST !== "10.113.21.86" || (env.WAPI_VERSION && env.WAPI_VERSION !== "v2.14") ||
      env.WAPI_LAB_MUTATION !== "1" || !["run","recover"].includes(mode) ||
      (canaryCase !== undefined && !["caa","srv"].includes(canaryCase)) ||
      typeof runId !== "string" || !/^[a-z0-9]{8,32}$/.test(runId) ||
      typeof view !== "string" || !view.length || view.length > 256 || /[\x00-\x1f\x7f]/.test(view) ||
      (env.WAPI_ALLOW_INSECURE_TLS !== undefined && !["","0","1"].includes(env.WAPI_ALLOW_INSECURE_TLS)) ||
      (typeof env.WAPI_USERNAME === "string" && env.WAPI_USERNAME.includes(":")) ||
      !["WAPI_USERNAME","WAPI_PASSWORD"].every(k => typeof env[k] === "string" && env[k].length > 0 && env[k].length < 4096 && !/[\x00-\x1f\x7f]/.test(env[k]))) fail();
  return {protocol:1,mode,runId,view,...(canaryCase === "srv" ? {canaryCase} : {})};
}

// command and args are internal wrapper constants, never CLI/request inputs.
export function createNativeTransport({env = process.env, mode, runId, view, canaryCase, command, args, errorCode}) {
  const fail = () => { throw failure(errorCode); };
  const context = validateNativeContext({env,mode,runId,view,canaryCase},errorCode);
  const childEnv = {};
  for (const key of ["PATH","SSL_CERT_FILE","SSL_CERT_DIR","WAPI_USERNAME","WAPI_PASSWORD","WAPI_ALLOW_INSECURE_TLS"])
    if (typeof env[key] === "string") childEnv[key] = env[key];
  let busy = false, closed = false, active;
  const transport = async (route, method, data) => {
    if (closed) fail();
    validate(context,route,method,data,fail);
    const input = JSON.stringify({...context,route,method,...(data === undefined ? {} : {data})});
    if (Buffer.byteLength(input) > 16384 || busy) fail();
    busy = true;
    try {
      return await new Promise((resolve,reject) => {
        let child, bad = false, size = 0, stderr = 0, chunks = [];
        const abort = () => { bad = true; child?.kill("SIGKILL"); };
        try { child = spawn(command,args,{env:childEnv,stdio:["pipe","pipe","pipe"],shell:false}); }
        catch { reject(failure(errorCode)); return; }
        let finished;
        const done = new Promise(resolve => { finished = resolve; });
        const request = { abort, done };
        active = request;
        const timer = setTimeout(abort,17000);
        child.on("error",abort);
        child.stdin.on("error",abort);
        child.stdout.on("error",abort);
        child.stderr.on("error",abort);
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
          } catch { reject(failure(errorCode)); }
          finally {
            if (active === request) active = undefined;
            finished();
          }
        });
        child.stdin.end(input);
      });
    } finally { busy = false; }
  };
  transport.close = async () => {
    closed = true;
    const request = active;
    if (request) {
      request.abort();
      await request.done;
    }
  };
  return transport;
}
