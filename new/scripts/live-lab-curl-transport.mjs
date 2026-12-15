import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { validateNativeContext, validateNativeRequest } from "./live-lab-native-transport.mjs";

const code = "CURL_TRANSPORT_ERROR";
const failure = () => Object.assign(new Error(code), {code});
const CAP = 1048576;
const quote = value => `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

// Both execution paths use the same curl HTTP client, not independent codecs.
export async function createCurlTransport({env = process.env, mode, runId, view, language = "curl", canaryCase}) {
  if (canaryCase !== undefined && canaryCase !== "caa" && canaryCase !== "srv") throw failure();
  const options = {env:{...env},mode,runId,view,canaryCase};
  validateNativeContext(options,code);
  if (!["curl","bash"].includes(language)) throw failure();
  const childEnv = {};
  for (const key of ["PATH","CURL_CA_BUNDLE","SSL_CERT_FILE","SSL_CERT_DIR"])
    if (typeof env[key] === "string") childEnv[key] = env[key];
  let closed = false, active = null;
  function launch(command, args, input, timeout, stdoutCap, stderrCap) {
    if (closed || active) return Promise.reject(failure());
    return new Promise((resolve,reject) => {
      let child;
      try { child = spawn(command,args,{env:childEnv,stdio:["pipe","pipe","pipe"]}); }
      catch { reject(failure()); return; }
      let bad = false, bytes = 0, errors = 0;
      const chunks = [];
      const abort = () => { bad = true; child.kill("SIGKILL"); };
      const timer = setTimeout(abort,timeout);
      let done;
      const completion = new Promise(resolve => { done = resolve; });
      active = {abort,completion};
      child.on("error",abort);
      child.stdin.on("error",abort);
      child.stdout.on("error",abort);
      child.stderr.on("error",abort);
      child.stdout.on("data",chunk => {
        bytes += chunk.length;
        if (bytes > stdoutCap) abort();
        else chunks.push(chunk);
      });
      child.stderr.on("data",chunk => { errors += chunk.length; if (errors > stderrCap) abort(); });
      child.on("close",(status,signal) => {
        clearTimeout(timer);
        active = null;
        done();
        if (bad || status !== 0 || signal) reject(failure());
        else resolve(Buffer.concat(chunks));
      });
      child.stdin.end(input);
    });
  }
  const close = async () => {
    closed = true;
    const current = active;
    if (current) { current.abort(); await current.completion; }
  };
  try {
    const version = await launch("curl",["--disable","--version"],"",10000,65536,65536);
    const match = /^curl (\d+)\.(\d+)\.(\d+)(?:\s|$)/.exec(version.toString("utf8"));
    if (!match || Number(match[1]) < 8 || (Number(match[1]) === 8 && Number(match[2]) < 4)) throw failure();
    if (language === "bash")
      await launch("bash",["--noprofile","--norc","--version"],"",10000,65536,65536);
  } catch { await close(); throw failure(); }
  const transport = async (route,method = "GET",data) => {
    if (closed || active) throw failure();
    const context = validateNativeContext(options,code);
    validateNativeRequest(context,route,method,data,code);
    let config = `url = ${quote("https://10.113.21.86"+route)}\nbasic\nuser = ${quote(options.env.WAPI_USERNAME+":"+options.env.WAPI_PASSWORD)}\nheader = "Content-Type: application/json"\n`;
    if (data !== undefined) config += `data-binary = ${quote(JSON.stringify(data))}\n`;
    if (options.env.WAPI_ALLOW_INSECURE_TLS === "1") config += "insecure\n";
    if (Buffer.byteLength(config) > 16384) throw failure();
    const args = ["--disable","--config","-","--silent","--globoff","--http1.1","--proto","=https","--proxy","","--noproxy","*","--retry","0","--max-time","15","--connect-timeout","15","--max-filesize",String(CAP),"--request",method,"--write-out","\n%{http_code}"];
    const result = await launch(language === "curl" ? "curl" : "bash",
      language === "curl" ? args : ["--noprofile","--norc",fileURLToPath(new URL("./live-lab-curl.sh",import.meta.url)),...args],
      config,17000,CAP+4,4096);
    const suffix = result.subarray(-4);
    if (result.length < 4 || suffix[0] !== 10 || !/^[1-5][0-9]{2}$/.test(suffix.subarray(1).toString("latin1"))) throw failure();
    let body;
    try { body = new TextDecoder("utf-8",{fatal:true}).decode(result.subarray(0,-4)); }
    catch { throw failure(); }
    return {statusCode:Number(suffix.subarray(1).toString("ascii")),body};
  };
  return {transport,close};
}
