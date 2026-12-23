import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const artifactPath = "new/sources/modern-read-example-review-batch2.json";
export const indexPath = "new/sources/documentation-example-inventory.json";
const scriptPath = "new/scripts/review-modern-read-examples-batch2.mjs";
const requireThat = (ok, message) => { if (!ok) throw new Error(message); };
const same = (a, b) => serialize(a) === serialize(b);
const languages = ["curl", "bash", "python", "powershell", "go", "rust"];
const labels = ["cURL", "Bash", "Python", "PowerShell", "Go", "Rust"];
const forms = ["curl-command", "Bash-script", "Python-script", "PowerShell-script", "Go-program-shaped", "Rust-program-shaped"];
const tokens = [
  ["curl --fail-with-body", "--header"],
  ["#!/usr/bin/env bash", "set -euo pipefail", "response=$(curl", "printf"],
  ["from ibx_sdk.nios.gift import Gift", "wapi = Gift(", "wapi.get(", 'os.environ.get("WAPI_VERSION", "2.13.7")'],
  ["Invoke-RestMethod -Method Get", "$Uri =", "try {"],
  ["package main", "func main()", "conn.GetObject(", "defer conn.Logout()", 'envDefault("WAPI_VERSION", "2.13.7")'],
  ["use reqwest::blocking::Client;", "fn main()", ".get(url)", ".send()?"],
];

// Closed source-reviewed catalog below is static, never refreshed by --write.
// Full source/page pins establish trust; token checks only guard reviewed shape.
export function selectPages(index, priorLedgers) {
  requireThat(priorLedgers.length === 5, "Require all five prior ledgers");
  const priorIDs = new Set();
  for (const ledger of priorLedgers) {
    const records = ledger.records ?? ledger.entries;
    requireThat(Array.isArray(records), "Missing prior records");
    for (const r of records) {
      requireThat(/^[a-f0-9]{64}$/.test(r.id) && !priorIDs.has(r.id), "Invalid or overlapping prior ID");
      requireThat(index.records.filter(record => record.id === r.id).length === 1, "Missing or nonunique prior join");
      priorIDs.add(r.id);
    }
  }
  requireThat(priorIDs.size === 142, "Prior five-ledger union drift");
  requireThat(!catalog.some(r => priorIDs.has(r.id)), "Prior review overlap");
  const groups = new Map();
  for (const r of index.records) {
    if (r.sourcePath.startsWith("new/src/content/reference/objects/") &&
        r.headingPath.at(-1) === "Read or search example") {
      if (!groups.has(r.sourcePath)) groups.set(r.sourcePath, []);
      groups.get(r.sourcePath).push(r);
    }
  }
  const selected = [...groups].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
    .filter(([, rs]) => rs.length === 6 && !rs.some(r => priorIDs.has(r.id))).slice(0, 16);
  requireThat(selected.length === 16, "Insufficient eligible six-panel pages");
  return selected.map(([sourcePath]) => sourcePath);
}

const sourceFormBasis = [
  "Reviewed complete authored command block: environment guards followed by one continued cURL command.",
  "Reviewed complete authored script block: shebang, strict-mode declaration, guards, command substitution and output.",
  "Reviewed complete authored script block: imports, Gift construction, connect/get calls and response handling.",
  "Reviewed complete authored script block: environment assignments, credential/URI construction and try/catch request call.",
  "Reviewed complete authored program-shaped block: package/imports, wrapper type, helpers and main with GetObject and deferred Logout.",
  "Reviewed complete authored program-shaped block: imports and main with client construction, request chain and JSON output.",
];
// Exact full-record and body-hash membership, not tokens, authorizes a reviewed
// candidate. This is neither a general classifier nor a semantic/syntax parser.
export function classifySourceForm(record, bodySha256, panelLanguage) {
  const i = languages.indexOf(panelLanguage);
  const pinned = catalog.some((r, n) => n % 6 === i && same(r, record) && r.bodySha256 === bodySha256);
  return pinned && i >= 0
    ? { candidate: forms[i], status: "candidate-only", basis: sourceFormBasis[i] }
    : { candidate: null, status: "unknown", basis: "No exact closed source-form review applies" };
}

export function reviewSelection(index, pages, priorLedgers) {
  requireThat(Array.isArray(index.records), "Missing index records");
  const ids = index.records.map(r => r.id);
  requireThat(ids.every(id => /^[a-f0-9]{64}$/.test(id)) && new Set(ids).size === ids.length, "Invalid or duplicate IDs");
  requireThat(same(selectPages(index, priorLedgers), pagePins.map(p => p.sourcePath)), "Deterministic selection drift");
  requireThat(catalog.length === 96 && new Set(catalog.map(r => r.id)).size === 96, "Closed catalog drift");
  const result = [];
  for (const pin of pagePins) {
    const page = pages.get(pin.sourcePath);
    requireThat(Buffer.isBuffer(page) && hash(page) === pin.sha256, "Source hash mismatch: renewed review required");
    const text = new TextDecoder("utf-8", { fatal: true }).decode(page);
    const heading = "### Read or search example\n";
    requireThat(text.split(heading).length === 2, "Read heading shape drift");
    const start = text.indexOf(heading) + heading.length;
    const next = text.indexOf("\n### ", start);
    requireThat(next > start, "Read section bounds drift");
    const endByte = Buffer.byteLength(text.slice(0, next));
    const startByte = Buffer.byteLength(text.slice(0, start));
    const section = text.slice(start, next);
    const buttons = [...section.matchAll(/<button id="([^"]+)" role="tab"[^>]*aria-controls="([^"]+)" data-language="([^"]+)"[^>]*>([^<]+)<\/button>/g)];
    const panels = [...section.matchAll(/<div id="([^"]+)" class="tab-panel" role="tabpanel" aria-labelledby="([^"]+)" data-language="([^"]+)">/g)];
    requireThat(same(buttons.map(m => m[3]), languages) && same(buttons.map(m => m[4]), labels) &&
      same(panels.map(m => m[3]), languages), "Tab label/order drift");
    const selected = index.records.filter(r => r.sourcePath === pin.sourcePath &&
      r.locators.bodyStartByte >= startByte && r.locators.bodyEndByte <= endByte);
    const expected = catalog.filter(r => r.sourcePath === pin.sourcePath);
    requireThat(selected.length === 6 && expected.length === 6 &&
      same(selected.map(r => r.id), expected.map(r => r.id)), "Missing, out-of-selection or reordered selected IDs");
    for (let i = 0; i < 6; i++) {
      const r = selected[i], frozen = expected[i], l = r.locators;
      requireThat(same(r, frozen), "Pinned record metadata drift");
      requireThat(r.sourcePopulation === "markdown" && r.kind === "fence" &&
        r.fileSha256 === pin.sha256 && r.sourceVersion.status === "unknown" && r.sourceVersion.value === null,
      "Selected source binding drift");
      const fenceLanguage = i === 0 ? "bash" : languages[i];
      requireThat(r.language.authoredLabel === fenceLanguage, "Fence label drift");
      const panel = panels[i], button = buttons[i];
      requireThat(button[1] === panel[2] && button[2] === panel[1], "Tab linkage drift");
      const panelStart = start + panel.index;
      const panelEnd = i < 5 ? start + panels[i + 1].index : next;
      const panelText = text.slice(panelStart, panelEnd);
      requireThat([...panelText.matchAll(/^```/gm)].length === 2 &&
        panelText.includes("```" + fenceLanguage + "\n"), "Panel fence shape drift");
      const a = l.bodyStartByte, b = l.bodyEndByte;
      requireThat(Number.isInteger(a) && Number.isInteger(b) && a >= Buffer.byteLength(text.slice(0, panelStart)) &&
        b <= Buffer.byteLength(text.slice(0, panelEnd)) && b > a, "Byte locator drift");
      const body = page.subarray(a, b).toString("utf8");
      requireThat(hash(body) === r.bodySha256, "Body hash mismatch");
      const lineAt = byte => page.subarray(0, byte).toString("utf8").split("\n").length;
      requireThat(lineAt(a) === l.bodyStartLine && lineAt(b) === l.bodyEndLine &&
        l.containerStartLine === l.bodyStartLine - 1 && l.containerEndLine === l.bodyEndLine + 1,
      "Line locator drift");
      requireThat(tokens[i].every(token => body.includes(token)) &&
        (i !== 0 || !body.includes("#!/usr/bin/env bash")), "Authored token drift");
      requireThat(same(r.explicitRequestVersions, [2, 4].includes(i) ? [] : ["2.13.7"]), "Literal request version drift");
      requireThat(hash(serialize([r.sourcePath, r.headingPath, r.kind, r.bodySha256]) + r.occurrence) === r.id,
        "Record identity drift");
      result.push({
        id: r.id, sourcePath: r.sourcePath, sourcePopulation: r.sourcePopulation,
        fileSha256: r.fileSha256, bodySha256: r.bodySha256, locators: r.locators,
        headingPath: r.headingPath, panelLanguage: languages[i], authoredFenceLanguage: fenceLanguage,
        review: { status: "source-reviewed", basis: "closed-pinned-source-form-catalog" },
        form: classifySourceForm(r, hash(body), languages[i]),
        sourceVersion: r.sourceVersion, explicitRequestVersions: r.explicitRequestVersions,
        sdkVersionConfiguration: [2, 4].includes(i)
          ? { authoredDefault: "2.13.7", environmentOverride: "WAPI_VERSION", effectiveWireVersion: "unknown" }
          : { authoredDefault: null, environmentOverride: null, effectiveWireVersion: "unknown" },
        validation: { syntax: "unknown", completeness: "unknown", runtime: "unknown",
          runnable: "not-established", wireMethod: "unknown", wireEffects: "unknown",
          sdkBehavior: "unknown", security: "unknown", humanApproval: "unknown",
          compatibility: "not-assessed" },
      });
    }
  }
  return {
    schemaVersion: 1, checkpoint: "Pass50",
    scope: { selection: "Next 16 six-panel modern object read-tab pages in sourcePath lexical order; exclude pages with any ID in the five prior source-review ledgers",
      bodyStorage: "metadata only; no raw bodies", fullIndexHashRequired: false,
      trust: "Static source-page and full indexed-record pins; changed source requires renewed review" },
    limitations: ["Source form candidates only, not syntax, completeness, execution, safety or approval.",
      "Authored calls, including Go Logout, establish no wire method, effects or SDK behavior.",
      "Source version, literal request version, SDK default/override and effective wire version are distinct."],
    stats: { selected: result.length, sourceFiles: pagePins.length,
      forms: Object.fromEntries(forms.map(form => [form, 16])),
      priorSourceReviewUnion: 142, overlap: 0,
      candidateOnly: result.filter(r => r.form.status === "candidate-only").length,
      unknownForm: result.filter(r => r.form.status === "unknown").length,
      sourceVersionUnknown: 96, literalRequestVersionPresent: 64, literalRequestVersionAbsent: 32 },
    records: result,
  };
}

export async function generate(repository = root) {
  const read = async relative => fs.readFile(await safePath(repository, relative));
  const index = JSON.parse(await read(indexPath));
  const priorLedgers = await Promise.all(priorPins.map(async pin => {
    const bytes = await read(pin.sourcePath);
    requireThat(hash(bytes) === pin.sha256, "Prior ledger hash drift");
    return JSON.parse(bytes);
  }));
  const pages = new Map(await Promise.all(pagePins.map(async pin => [pin.sourcePath, await read(pin.sourcePath)])));
  const result = reviewSelection(index, pages, priorLedgers);
  return { ...result, inputs: { script: { sourcePath: scriptPath, sha256: hash(await read(scriptPath)) },
    index: { sourcePath: indexPath, binding: "selected-record-pins-only" }, priorLedgers: priorPins, pages: pagePins } };
}
async function main() {
  const mode = process.argv[2] ?? "--check";
  requireThat(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check");
  const output = serialize(await generate());
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, output);
  else requireThat(await fs.readFile(target, "utf8") === output, "Modern review ledger drift; run --write");
  console.log(`${mode} ${artifactPath}: 96 source-form candidates; 16 pinned pages; no execution`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => { console.error(error.message); process.exitCode = 1; });

// Closed metadata-only pins, captured after source-body review; --write never refreshes these.
export const priorPins = [
  {
    "sourcePath": "new/sources/legacy-ea-example-review.json",
    "sha256": "728b852f9972171748019182d5811b67f70cef4a327923364549787114361cf9"
  },
  {
    "sourcePath": "new/sources/example-historical-version-review.json",
    "sha256": "46efa4831a2dafd6dbaa620a7c1a51cb9a80e23cbd367511700383995cc02730"
  },
  {
    "sourcePath": "new/sources/modern-read-example-review.json",
    "sha256": "33e9141e63b1de17769b522672577c9e488d1a34ad6db8d5f8beb70130f6fba1"
  },
  {
    "sourcePath": "new/sources/legacy-dns-default-review.json",
    "sha256": "24a6ba36c8f17a2ae13a18703a1610e7c6d20f0bda1a9c78948439bb0c041929"
  },
  {
    "sourcePath": "new/sources/legacy-record-example-review.json",
    "sha256": "5670f58dc09d855695768d0085d6f0f7ee6211ffed744cc01f591f5ae685967b"
  }
];
export const pagePins = [
  {
    "sourcePath": "new/src/content/reference/objects/ad-auth-service.md",
    "sha256": "846465f016148bee55be1bb3c4660623fc446cccc0dc1fa08b423743a42a9c9f"
  },
  {
    "sourcePath": "new/src/content/reference/objects/admingroup.md",
    "sha256": "ffeb71b8b212b216ec8f7369e1192087005422d4ac05aa2223ba4b27dfa10cb5"
  },
  {
    "sourcePath": "new/src/content/reference/objects/adminrole.md",
    "sha256": "4ae681886818defcf7f37be90126218daef1f4729bbdb50d730a7f6f3fa8ef11"
  },
  {
    "sourcePath": "new/src/content/reference/objects/adminuser.md",
    "sha256": "7ffdba7df1201591e3471de6ab1cfddb8953b0631cce73ffb7e630580e2a0ed6"
  },
  {
    "sourcePath": "new/src/content/reference/objects/allendpoints.md",
    "sha256": "d3354255a2697addf7f807ff6fac1d26251854834a66fdc31bbaa56bfff6fa87"
  },
  {
    "sourcePath": "new/src/content/reference/objects/allnsgroup.md",
    "sha256": "f9e10640b420f84bea8cf72c7107599641ea6c612110ed400c6aa37b16d1fd7e"
  },
  {
    "sourcePath": "new/src/content/reference/objects/allrecords.md",
    "sha256": "d1851949a987550355a8f964be639486da511d4382eb7a6db51798905f543e3c"
  },
  {
    "sourcePath": "new/src/content/reference/objects/allrpzrecords.md",
    "sha256": "8ddc39439a49fc87ddb5ff94c43989f14e8db60bfcdbe8f1b8ff13b1d84dd5c8"
  },
  {
    "sourcePath": "new/src/content/reference/objects/approvalworkflow.md",
    "sha256": "a5426b64ea2bcdcc492a8959416861179ef770dc9e246acae890ad0e1ea0c4d3"
  },
  {
    "sourcePath": "new/src/content/reference/objects/authpolicy.md",
    "sha256": "1fe37bbc8e0e0e532cd3e0366d49e3f51131d0d97fec47be9dddd924b8f36c6e"
  },
  {
    "sourcePath": "new/src/content/reference/objects/awsrte53taskgroup.md",
    "sha256": "af6a35c9aeb417fd61296567ec667b439842df9c36bd4af602a977299ff60eb2"
  },
  {
    "sourcePath": "new/src/content/reference/objects/awsuser.md",
    "sha256": "f52868fb7d2d659242e59773ef4930b446bd5e730a41fe7710373c9e39604c49"
  },
  {
    "sourcePath": "new/src/content/reference/objects/azurednstaskgroup.md",
    "sha256": "d4c4da78535393405f962862a5c2df539fc68ccf7356d595c14b194c25e01caf"
  },
  {
    "sourcePath": "new/src/content/reference/objects/azureuser.md",
    "sha256": "0545f8984cc1a0a950af39c35562eef2a95bd5bd041d70b956beee3310a2af89"
  },
  {
    "sourcePath": "new/src/content/reference/objects/bfdtemplate.md",
    "sha256": "d7483383b64bea3dd0ccf16854351e44de2f78589112e3a0b3f7a0db262c7cac"
  },
  {
    "sourcePath": "new/src/content/reference/objects/bulkhost.md",
    "sha256": "195e81b9a5b45bb17351c531fd7631cdcd4af86358d86ef16b7a7665f84f1138"
  }
];
export const catalog = [
  {
    "id": "1899defb93efbd6f7a335f314419d92208119299f7b5d17ea3acfe01a51178bc",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/ad-auth-service.md",
    "fileSha256": "846465f016148bee55be1bb3c4660623fc446cccc0dc1fa08b423743a42a9c9f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 13770,
      "bodyEndByte": 14242,
      "bodyStartLine": 485,
      "bodyEndLine": 495,
      "containerStartLine": 484,
      "containerEndLine": 496
    },
    "bodySha256": "6efaa9361d22b622ec186ab1be9164bd2ca535951c35a93e2f227a7a2055afb1",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "ad_auth_service",
      "modernReferenceSlug": "ad-auth-service",
      "legacyObjectPath": "objects/ad_auth_service.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "c5d0212a55878a346002b49b0728862dc2976db8e569db879b704cd7b90bdb98",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/ad-auth-service.md",
    "fileSha256": "846465f016148bee55be1bb3c4660623fc446cccc0dc1fa08b423743a42a9c9f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 14375,
      "bodyEndByte": 14929,
      "bodyStartLine": 501,
      "bodyEndLine": 516,
      "containerStartLine": 500,
      "containerEndLine": 517
    },
    "bodySha256": "ad64c9a353122c141d0dd887a459d8f9b200e2187f131e8c0ac6221bf0c5d99e",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "ad_auth_service",
      "modernReferenceSlug": "ad-auth-service",
      "legacyObjectPath": "objects/ad_auth_service.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "c203630653860e5f3ef6f054f1e16ce1c02777112ae363969e497e0da4b3ec32",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/ad-auth-service.md",
    "fileSha256": "846465f016148bee55be1bb3c4660623fc446cccc0dc1fa08b423743a42a9c9f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 15070,
      "bodyEndByte": 15773,
      "bodyStartLine": 522,
      "bodyEndLine": 543,
      "containerStartLine": 521,
      "containerEndLine": 544
    },
    "bodySha256": "63f08f74b57c3def1b75685d8e902cd653a337ae9a755dc3f2decd6df94fde97",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "ad_auth_service",
      "modernReferenceSlug": "ad-auth-service",
      "legacyObjectPath": "objects/ad_auth_service.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "ddcd3de06405331a6b3fe83b07604d28481dfe66f2b6d3e4ee43ce009300ac62",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/ad-auth-service.md",
    "fileSha256": "846465f016148bee55be1bb3c4660623fc446cccc0dc1fa08b423743a42a9c9f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 15930,
      "bodyEndByte": 16551,
      "bodyStartLine": 549,
      "bodyEndLine": 565,
      "containerStartLine": 548,
      "containerEndLine": 566
    },
    "bodySha256": "5090b15cce8dd3175d76d4932dc0350ad4ceae9358bb8bbc11005bdd22a90071",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "ad_auth_service",
      "modernReferenceSlug": "ad-auth-service",
      "legacyObjectPath": "objects/ad_auth_service.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "3cae24c8f6ce7063dae12549744c5366fc16aa5d865a0f97553e7aed41823153",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/ad-auth-service.md",
    "fileSha256": "846465f016148bee55be1bb3c4660623fc446cccc0dc1fa08b423743a42a9c9f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 16676,
      "bodyEndByte": 18847,
      "bodyStartLine": 571,
      "bodyEndLine": 638,
      "containerStartLine": 570,
      "containerEndLine": 639
    },
    "bodySha256": "c6636055d56d4915db88da190a1d5a5e19a139e0c52523a3d8ca0981e335d4cc",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "ad_auth_service",
      "modernReferenceSlug": "ad-auth-service",
      "legacyObjectPath": "objects/ad_auth_service.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "7fdd6e91273da170faef811f01bcbaf28f5e444695a5b80334d1857189c29be3",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/ad-auth-service.md",
    "fileSha256": "846465f016148bee55be1bb3c4660623fc446cccc0dc1fa08b423743a42a9c9f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 18980,
      "bodyEndByte": 19777,
      "bodyStartLine": 644,
      "bodyEndLine": 668,
      "containerStartLine": 643,
      "containerEndLine": 669
    },
    "bodySha256": "f99e91d77b2cc342a90b8026d55f104a60bef02e1029567ec2b0a0cb0088c074",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "ad_auth_service",
      "modernReferenceSlug": "ad-auth-service",
      "legacyObjectPath": "objects/ad_auth_service.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "7ab35da2eb7d5edddfe94c7d9007124089efac9f0ea6efdc64e1682050414864",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/admingroup.md",
    "fileSha256": "ffeb71b8b212b216ec8f7369e1192087005422d4ac05aa2223ba4b27dfa10cb5",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 76489,
      "bodyEndByte": 76966,
      "bodyStartLine": 2683,
      "bodyEndLine": 2693,
      "containerStartLine": 2682,
      "containerEndLine": 2694
    },
    "bodySha256": "aee08ada8240a4bcdb28aeee65d9a1ac1132655fa604f52b8549e1494fb80d52",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "admingroup",
      "modernReferenceSlug": "admingroup",
      "legacyObjectPath": "objects/admingroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "d6d61f160fa5748bc1ec78e43f51a8d0c7081f97cc90e4dfc337570d9177f3ef",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/admingroup.md",
    "fileSha256": "ffeb71b8b212b216ec8f7369e1192087005422d4ac05aa2223ba4b27dfa10cb5",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 77101,
      "bodyEndByte": 77660,
      "bodyStartLine": 2699,
      "bodyEndLine": 2714,
      "containerStartLine": 2698,
      "containerEndLine": 2715
    },
    "bodySha256": "7f8d7a83fd88751d90987025ae52ee4c573d8b70252ff97e28b3b7d6820ce4a6",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "admingroup",
      "modernReferenceSlug": "admingroup",
      "legacyObjectPath": "objects/admingroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "1e13d8cc88a0d70b2cba74d25649ae82ac19d38869a53295e3ac401bb6dfc960",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/admingroup.md",
    "fileSha256": "ffeb71b8b212b216ec8f7369e1192087005422d4ac05aa2223ba4b27dfa10cb5",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 77803,
      "bodyEndByte": 78509,
      "bodyStartLine": 2720,
      "bodyEndLine": 2741,
      "containerStartLine": 2719,
      "containerEndLine": 2742
    },
    "bodySha256": "a1d8c040bc8b0eaeb7d317a86f8f4e1431695a0868a774fecc9ada00d51c5548",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "admingroup",
      "modernReferenceSlug": "admingroup",
      "legacyObjectPath": "objects/admingroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "222e7f9b286cb1658ee9bf1538cc5a52675e685ef7238f28bcacbb63002a9d10",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/admingroup.md",
    "fileSha256": "ffeb71b8b212b216ec8f7369e1192087005422d4ac05aa2223ba4b27dfa10cb5",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 78668,
      "bodyEndByte": 79294,
      "bodyStartLine": 2747,
      "bodyEndLine": 2763,
      "containerStartLine": 2746,
      "containerEndLine": 2764
    },
    "bodySha256": "93db087bd0ff20574dd901fbe5c54e3258b8d318d25a78492e99654785a326db",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "admingroup",
      "modernReferenceSlug": "admingroup",
      "legacyObjectPath": "objects/admingroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "cba3f62043e13fb48ee2fd4bc03912a47a0571198ffe96b2985f3a6fb4e0157c",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/admingroup.md",
    "fileSha256": "ffeb71b8b212b216ec8f7369e1192087005422d4ac05aa2223ba4b27dfa10cb5",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 79421,
      "bodyEndByte": 81598,
      "bodyStartLine": 2769,
      "bodyEndLine": 2836,
      "containerStartLine": 2768,
      "containerEndLine": 2837
    },
    "bodySha256": "f04c72f5c59dca250b39671aae45a7b2724a10c96f63694fa9fcc9f7ca6283ea",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "admingroup",
      "modernReferenceSlug": "admingroup",
      "legacyObjectPath": "objects/admingroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "d03046342fd1fe1fa81a8649a530125ffda834e1cdf30ac106b116bb8eebe972",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/admingroup.md",
    "fileSha256": "ffeb71b8b212b216ec8f7369e1192087005422d4ac05aa2223ba4b27dfa10cb5",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 81733,
      "bodyEndByte": 82533,
      "bodyStartLine": 2842,
      "bodyEndLine": 2866,
      "containerStartLine": 2841,
      "containerEndLine": 2867
    },
    "bodySha256": "88971e707ca0befa150481126731d344ffb9b4cfd74f1c0e5af02983ed1bd521",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "admingroup",
      "modernReferenceSlug": "admingroup",
      "legacyObjectPath": "objects/admingroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "9bc0df802ae014b816e62e4875f0218cc5ef5faad0d3f01532a704c90daa7246",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminrole.md",
    "fileSha256": "4ae681886818defcf7f37be90126218daef1f4729bbdb50d730a7f6f3fa8ef11",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 9937,
      "bodyEndByte": 10413,
      "bodyStartLine": 317,
      "bodyEndLine": 327,
      "containerStartLine": 316,
      "containerEndLine": 328
    },
    "bodySha256": "a3d77c7767994002ea43b23df0390a34f85b4b3a2cc0e1e75ed15982f53827b1",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminrole",
      "modernReferenceSlug": "adminrole",
      "legacyObjectPath": "objects/adminrole.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "0a8a55cf62b86e9c1646fe2904a095a1fc015a58c47016c3d836fca2c1e187ca",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminrole.md",
    "fileSha256": "4ae681886818defcf7f37be90126218daef1f4729bbdb50d730a7f6f3fa8ef11",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 10548,
      "bodyEndByte": 11106,
      "bodyStartLine": 333,
      "bodyEndLine": 348,
      "containerStartLine": 332,
      "containerEndLine": 349
    },
    "bodySha256": "429e6ef170368e6369517ec6393ceaf6f3d470c6441e55d43fae22ac19734fb2",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminrole",
      "modernReferenceSlug": "adminrole",
      "legacyObjectPath": "objects/adminrole.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "01b061edea3050e76358e8d2c2daeec66c66029b48e8256683524330c523e35c",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminrole.md",
    "fileSha256": "4ae681886818defcf7f37be90126218daef1f4729bbdb50d730a7f6f3fa8ef11",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 11249,
      "bodyEndByte": 11954,
      "bodyStartLine": 354,
      "bodyEndLine": 375,
      "containerStartLine": 353,
      "containerEndLine": 376
    },
    "bodySha256": "a4fb6f3ebc5d4518fc7dc59d5d598029d9f16434b2b68530aad09aabd023eb6e",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminrole",
      "modernReferenceSlug": "adminrole",
      "legacyObjectPath": "objects/adminrole.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "ff0453562d0358f26c3b50e1033db8bb7bd5054d247b6c88b6b06168e7b19d78",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminrole.md",
    "fileSha256": "4ae681886818defcf7f37be90126218daef1f4729bbdb50d730a7f6f3fa8ef11",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 12113,
      "bodyEndByte": 12738,
      "bodyStartLine": 381,
      "bodyEndLine": 397,
      "containerStartLine": 380,
      "containerEndLine": 398
    },
    "bodySha256": "4068c92f3d69e145701ab3cfafcb935d9518098b6182134c55bbb31986a371d3",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminrole",
      "modernReferenceSlug": "adminrole",
      "legacyObjectPath": "objects/adminrole.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "93a60d0ad7bb5a183712d7ea5049d85dba13df86ac0193c4f4fc03021ede84e9",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminrole.md",
    "fileSha256": "4ae681886818defcf7f37be90126218daef1f4729bbdb50d730a7f6f3fa8ef11",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 12865,
      "bodyEndByte": 15041,
      "bodyStartLine": 403,
      "bodyEndLine": 470,
      "containerStartLine": 402,
      "containerEndLine": 471
    },
    "bodySha256": "0a829bfcf0b6827a4d4ca8724116c9e3b5c6a19db22f5e9abc0b72cbaa2ad8f7",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminrole",
      "modernReferenceSlug": "adminrole",
      "legacyObjectPath": "objects/adminrole.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "177a9466a264ab708279c3d0591552a56e5b70d7e43b7abedd8304332f0cf9c7",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminrole.md",
    "fileSha256": "4ae681886818defcf7f37be90126218daef1f4729bbdb50d730a7f6f3fa8ef11",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 15176,
      "bodyEndByte": 15975,
      "bodyStartLine": 476,
      "bodyEndLine": 500,
      "containerStartLine": 475,
      "containerEndLine": 501
    },
    "bodySha256": "941f9666de2c21265788ee2c860a48dadd3ae4e9f0a78ae400a48827b19479bf",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminrole",
      "modernReferenceSlug": "adminrole",
      "legacyObjectPath": "objects/adminrole.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "a61ce26c41e2d6b6ebb82fd6aa8dbc2dee8151a6675d9d4d6147b5ce927934d4",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminuser.md",
    "fileSha256": "7ffdba7df1201591e3471de6ab1cfddb8953b0631cce73ffb7e630580e2a0ed6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 29035,
      "bodyEndByte": 29526,
      "bodyStartLine": 1101,
      "bodyEndLine": 1111,
      "containerStartLine": 1100,
      "containerEndLine": 1112
    },
    "bodySha256": "85269607e878528f4daa5fad9aeff862dec3aab0f5b58173c567f1d1f39384c9",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminuser",
      "modernReferenceSlug": "adminuser",
      "legacyObjectPath": "objects/adminuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "4bfbc0e138e31b0ecaa8828e2519b63807ec473aa8b320e4786193cb5712ae2b",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminuser.md",
    "fileSha256": "7ffdba7df1201591e3471de6ab1cfddb8953b0631cce73ffb7e630580e2a0ed6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 29661,
      "bodyEndByte": 30234,
      "bodyStartLine": 1117,
      "bodyEndLine": 1132,
      "containerStartLine": 1116,
      "containerEndLine": 1133
    },
    "bodySha256": "a592804daadf074546415e8a237a8f20e20221211be25befa623dd6c4f54e1d6",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminuser",
      "modernReferenceSlug": "adminuser",
      "legacyObjectPath": "objects/adminuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "06e8b2d30ca13af0af9fbadc7fce6a2315a91dc835db421845028227aa22be62",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminuser.md",
    "fileSha256": "7ffdba7df1201591e3471de6ab1cfddb8953b0631cce73ffb7e630580e2a0ed6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 30377,
      "bodyEndByte": 31095,
      "bodyStartLine": 1138,
      "bodyEndLine": 1159,
      "containerStartLine": 1137,
      "containerEndLine": 1160
    },
    "bodySha256": "e7b9b0ebe4092b03d1713d340bf5367cb80675e57968cb99b14a6e9b7b81a266",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminuser",
      "modernReferenceSlug": "adminuser",
      "legacyObjectPath": "objects/adminuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "d6399394bb3c681a153077a95d6a52cd8bdb6fa4521a21ce33fbccd41f4f88c1",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminuser.md",
    "fileSha256": "7ffdba7df1201591e3471de6ab1cfddb8953b0631cce73ffb7e630580e2a0ed6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 31254,
      "bodyEndByte": 31894,
      "bodyStartLine": 1165,
      "bodyEndLine": 1181,
      "containerStartLine": 1164,
      "containerEndLine": 1182
    },
    "bodySha256": "15c1ca017dadd1f7c0ddd319e7f622924542c0729bb7321dcc5e7eeafbd5b61a",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminuser",
      "modernReferenceSlug": "adminuser",
      "legacyObjectPath": "objects/adminuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "ddfc0893ac68e692a1f298cf1a2b18086eff915a2bfa3a042e3dae5b6108b717",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminuser.md",
    "fileSha256": "7ffdba7df1201591e3471de6ab1cfddb8953b0631cce73ffb7e630580e2a0ed6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 32021,
      "bodyEndByte": 34213,
      "bodyStartLine": 1187,
      "bodyEndLine": 1254,
      "containerStartLine": 1186,
      "containerEndLine": 1255
    },
    "bodySha256": "b0befb6c27c58ebf83ce160443c9e8093e02387cfdd167a45ad1ec6512215041",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminuser",
      "modernReferenceSlug": "adminuser",
      "legacyObjectPath": "objects/adminuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "b93af18754f96561a1f344fd22148894dfe533c51fe86d15d8a787b1af651ed0",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/adminuser.md",
    "fileSha256": "7ffdba7df1201591e3471de6ab1cfddb8953b0631cce73ffb7e630580e2a0ed6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 34348,
      "bodyEndByte": 35160,
      "bodyStartLine": 1260,
      "bodyEndLine": 1284,
      "containerStartLine": 1259,
      "containerEndLine": 1285
    },
    "bodySha256": "8ca2aeb680f21f4a8f2393b391a673c44b272c0bef0ff1fd45e0e8276e68f727",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "adminuser",
      "modernReferenceSlug": "adminuser",
      "legacyObjectPath": "objects/adminuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "6b66d523e3a81243ca8362a3ba4f14537069a73bedb28fd10e58bb674f5b1da3",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allendpoints.md",
    "fileSha256": "d3354255a2697addf7f807ff6fac1d26251854834a66fdc31bbaa56bfff6fa87",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 11225,
      "bodyEndByte": 11738,
      "bodyStartLine": 402,
      "bodyEndLine": 412,
      "containerStartLine": 401,
      "containerEndLine": 413
    },
    "bodySha256": "1ac6af0113245a9387b585293bb3a069b3acaa791c2253c3ad804941a62c6a59",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allendpoints",
      "modernReferenceSlug": "allendpoints",
      "legacyObjectPath": "objects/allendpoints.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "8667d7ce7676fe1fc27bf09b73c12f316b5072683c52cba1c5a7e26262a7a046",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allendpoints.md",
    "fileSha256": "d3354255a2697addf7f807ff6fac1d26251854834a66fdc31bbaa56bfff6fa87",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 11873,
      "bodyEndByte": 12468,
      "bodyStartLine": 418,
      "bodyEndLine": 433,
      "containerStartLine": 417,
      "containerEndLine": 434
    },
    "bodySha256": "767b86779472f6e80212529ab82cf2ccee97f89a51709ac45687910aebca4b63",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allendpoints",
      "modernReferenceSlug": "allendpoints",
      "legacyObjectPath": "objects/allendpoints.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "dfcc33e3bc9fa6f38bab952d3af6399cd4deb969662f0cd618f9c2333569ba62",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allendpoints.md",
    "fileSha256": "d3354255a2697addf7f807ff6fac1d26251854834a66fdc31bbaa56bfff6fa87",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 12611,
      "bodyEndByte": 13349,
      "bodyStartLine": 439,
      "bodyEndLine": 460,
      "containerStartLine": 438,
      "containerEndLine": 461
    },
    "bodySha256": "3f8f5382368f94a4d5671a87711fb5b8abc3b801e718788e38f419b09364d29c",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allendpoints",
      "modernReferenceSlug": "allendpoints",
      "legacyObjectPath": "objects/allendpoints.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "def0218b8e9ad1d5181a0db210a8b4059f15084e867c16d5f369ea7f62f88b29",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allendpoints.md",
    "fileSha256": "d3354255a2697addf7f807ff6fac1d26251854834a66fdc31bbaa56bfff6fa87",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 13508,
      "bodyEndByte": 14170,
      "bodyStartLine": 466,
      "bodyEndLine": 482,
      "containerStartLine": 465,
      "containerEndLine": 483
    },
    "bodySha256": "a296e749a1402790d3eb4759250a90aa6c05dadaa3af1e2321c27f605dea268e",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allendpoints",
      "modernReferenceSlug": "allendpoints",
      "legacyObjectPath": "objects/allendpoints.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "1042ccfe26c91b527da70a5e2c10fbb02902c43ed90532e5b900481694816d27",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allendpoints.md",
    "fileSha256": "d3354255a2697addf7f807ff6fac1d26251854834a66fdc31bbaa56bfff6fa87",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 14297,
      "bodyEndByte": 16512,
      "bodyStartLine": 488,
      "bodyEndLine": 555,
      "containerStartLine": 487,
      "containerEndLine": 556
    },
    "bodySha256": "27c8bbbfb0a673b014c3613521facbe6ae8bfa8347cee61ec9b762b249844e63",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allendpoints",
      "modernReferenceSlug": "allendpoints",
      "legacyObjectPath": "objects/allendpoints.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "20a0bf5218645dc83d4740c3a6a7f48d3fd3a269ae38312d028baaf5e693feab",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allendpoints.md",
    "fileSha256": "d3354255a2697addf7f807ff6fac1d26251854834a66fdc31bbaa56bfff6fa87",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 16647,
      "bodyEndByte": 17479,
      "bodyStartLine": 561,
      "bodyEndLine": 585,
      "containerStartLine": 560,
      "containerEndLine": 586
    },
    "bodySha256": "689406185ac605dbf24155c1c9976d3320bbb63849287fcb95011109d688f1db",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allendpoints",
      "modernReferenceSlug": "allendpoints",
      "legacyObjectPath": "objects/allendpoints.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "f3b1ebf314144e48891bcd727b5bd45b5c5e008b86f1698a8a95e6b459679d7f",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allnsgroup.md",
    "fileSha256": "f9e10640b420f84bea8cf72c7107599641ea6c612110ed400c6aa37b16d1fd7e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 7900,
      "bodyEndByte": 8374,
      "bodyStartLine": 249,
      "bodyEndLine": 259,
      "containerStartLine": 248,
      "containerEndLine": 260
    },
    "bodySha256": "f215363c53f7cdca165b8420d997051ca2c711a31ea95b97137a20d555dfcf94",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allnsgroup",
      "modernReferenceSlug": "allnsgroup",
      "legacyObjectPath": "objects/allnsgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "503bcaaf73c465e2f857310779de4113a0ebc59c6c96f693b0e354fef4e63c42",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allnsgroup.md",
    "fileSha256": "f9e10640b420f84bea8cf72c7107599641ea6c612110ed400c6aa37b16d1fd7e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 8509,
      "bodyEndByte": 9065,
      "bodyStartLine": 265,
      "bodyEndLine": 280,
      "containerStartLine": 264,
      "containerEndLine": 281
    },
    "bodySha256": "d7f018210c0352ab82bab8efbd982533ba599fc1d7e80f7f2094a16fbe061bfd",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allnsgroup",
      "modernReferenceSlug": "allnsgroup",
      "legacyObjectPath": "objects/allnsgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "d9afcfdf2c6635238bde524c4a8980bd358ad244fc94c656e9d112ceb0bcd4ce",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allnsgroup.md",
    "fileSha256": "f9e10640b420f84bea8cf72c7107599641ea6c612110ed400c6aa37b16d1fd7e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 9208,
      "bodyEndByte": 9911,
      "bodyStartLine": 286,
      "bodyEndLine": 307,
      "containerStartLine": 285,
      "containerEndLine": 308
    },
    "bodySha256": "f36460d641eaa5837f44e79b5bd62f1d3ba108384cd420316d2071d039cb1103",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allnsgroup",
      "modernReferenceSlug": "allnsgroup",
      "legacyObjectPath": "objects/allnsgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "c4b9a89b0e9ba7d44cbb5044fb9ab04224f262447a9cd4d1540da015b7f40f02",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allnsgroup.md",
    "fileSha256": "f9e10640b420f84bea8cf72c7107599641ea6c612110ed400c6aa37b16d1fd7e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 10070,
      "bodyEndByte": 10693,
      "bodyStartLine": 313,
      "bodyEndLine": 329,
      "containerStartLine": 312,
      "containerEndLine": 330
    },
    "bodySha256": "184c8ff4169423ac2a9885dc47a6903618c7ee2785ef6a5947cfc14a47f974d8",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allnsgroup",
      "modernReferenceSlug": "allnsgroup",
      "legacyObjectPath": "objects/allnsgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "06f73eaae643c8158133b0ab6896fa94ef214e553b9608e61e6cbb2aec181198",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allnsgroup.md",
    "fileSha256": "f9e10640b420f84bea8cf72c7107599641ea6c612110ed400c6aa37b16d1fd7e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 10820,
      "bodyEndByte": 12994,
      "bodyStartLine": 335,
      "bodyEndLine": 402,
      "containerStartLine": 334,
      "containerEndLine": 403
    },
    "bodySha256": "03dbe900a54991edb2b706b17d4b89a25e63613f0ca70332a20cc69925adbe24",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allnsgroup",
      "modernReferenceSlug": "allnsgroup",
      "legacyObjectPath": "objects/allnsgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "587e83d06c1543c400d57ccdf4a1c4d2cdf5fef11f95923228aca80e54abf2a4",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allnsgroup.md",
    "fileSha256": "f9e10640b420f84bea8cf72c7107599641ea6c612110ed400c6aa37b16d1fd7e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 13129,
      "bodyEndByte": 13926,
      "bodyStartLine": 408,
      "bodyEndLine": 432,
      "containerStartLine": 407,
      "containerEndLine": 433
    },
    "bodySha256": "ccf84a510871cfb9c44520345271ef3e987c1029ae3a8c6e7f570ef4880b6bc1",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allnsgroup",
      "modernReferenceSlug": "allnsgroup",
      "legacyObjectPath": "objects/allnsgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "28a49f0a7c3d2e49589a748f39300a76e6505e15a93de3b32a3d63cdbaf73fef",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrecords.md",
    "fileSha256": "d1851949a987550355a8f964be639486da511d4382eb7a6db51798905f543e3c",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 21292,
      "bodyEndByte": 21783,
      "bodyStartLine": 799,
      "bodyEndLine": 809,
      "containerStartLine": 798,
      "containerEndLine": 810
    },
    "bodySha256": "07bfb516fcfa53754846d19f68cc2af04b94d2252cebcda918a1ee79fcc8236e",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrecords",
      "modernReferenceSlug": "allrecords",
      "legacyObjectPath": "objects/allrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "3c921439b188e364284e1fa5b5140d532ba6ecde353da02e92042f5ddbe08df6",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrecords.md",
    "fileSha256": "d1851949a987550355a8f964be639486da511d4382eb7a6db51798905f543e3c",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 21918,
      "bodyEndByte": 22491,
      "bodyStartLine": 815,
      "bodyEndLine": 830,
      "containerStartLine": 814,
      "containerEndLine": 831
    },
    "bodySha256": "f17e19db51f1cf12dda170e0e71c796fef5e2dc4dfe9920e4bc983348597cd67",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrecords",
      "modernReferenceSlug": "allrecords",
      "legacyObjectPath": "objects/allrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "f22b0af2d170afb1ed7e5555290fae25300d0036774f540e65eda0af5bcc69a0",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrecords.md",
    "fileSha256": "d1851949a987550355a8f964be639486da511d4382eb7a6db51798905f543e3c",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 22634,
      "bodyEndByte": 23350,
      "bodyStartLine": 836,
      "bodyEndLine": 857,
      "containerStartLine": 835,
      "containerEndLine": 858
    },
    "bodySha256": "1a4ee0354bdce52fb688504cf01a2c9623e6f1182025f10bc308355589bcecbe",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrecords",
      "modernReferenceSlug": "allrecords",
      "legacyObjectPath": "objects/allrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "01f525d40c74e89b60759e1cb804418b9cec22e399ac7c7c8bb82d48a588d505",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrecords.md",
    "fileSha256": "d1851949a987550355a8f964be639486da511d4382eb7a6db51798905f543e3c",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 23509,
      "bodyEndByte": 24149,
      "bodyStartLine": 863,
      "bodyEndLine": 879,
      "containerStartLine": 862,
      "containerEndLine": 880
    },
    "bodySha256": "52dd650234a1d7910ac013417a917756cd7719dd5c63e38b233f49803994885b",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrecords",
      "modernReferenceSlug": "allrecords",
      "legacyObjectPath": "objects/allrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "ce912f056302233f78236535ab8287d7f651d590a5be649a089e1e9d1d61ca60",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrecords.md",
    "fileSha256": "d1851949a987550355a8f964be639486da511d4382eb7a6db51798905f543e3c",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 24276,
      "bodyEndByte": 26469,
      "bodyStartLine": 885,
      "bodyEndLine": 952,
      "containerStartLine": 884,
      "containerEndLine": 953
    },
    "bodySha256": "cb3a5a29bf6f7fab32a19ba5ed452484bf3abc61942b9a8dc6639cfcbf3e2658",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrecords",
      "modernReferenceSlug": "allrecords",
      "legacyObjectPath": "objects/allrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "1aa8bdbbf4c46c70d4814df2c3fc6228f319eaac217f67dd987d248dfe7ee487",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrecords.md",
    "fileSha256": "d1851949a987550355a8f964be639486da511d4382eb7a6db51798905f543e3c",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 26604,
      "bodyEndByte": 27414,
      "bodyStartLine": 958,
      "bodyEndLine": 982,
      "containerStartLine": 957,
      "containerEndLine": 983
    },
    "bodySha256": "a1c959d1e0258bb14a7342387fabbbdafd43db7472eaf2d8cccb3e4c8514c3ab",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrecords",
      "modernReferenceSlug": "allrecords",
      "legacyObjectPath": "objects/allrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "660253a6fc4f308112881b2bec298f1eac119aa3d95c22eea1c3325c3ccf6304",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrpzrecords.md",
    "fileSha256": "8ddc39439a49fc87ddb5ff94c43989f14e8db60bfcdbe8f1b8ff13b1d84dd5c8",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 20066,
      "bodyEndByte": 20560,
      "bodyStartLine": 685,
      "bodyEndLine": 695,
      "containerStartLine": 684,
      "containerEndLine": 696
    },
    "bodySha256": "25c81f8391ef5094f80875f8525fa4c31aa6695f1513e168f3b8948aa4a34d97",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrpzrecords",
      "modernReferenceSlug": "allrpzrecords",
      "legacyObjectPath": "objects/allrpzrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "263907a3c7489f5ba0395135d9726efc2e0494e27a6073b33614b7194e359b4c",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrpzrecords.md",
    "fileSha256": "8ddc39439a49fc87ddb5ff94c43989f14e8db60bfcdbe8f1b8ff13b1d84dd5c8",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 20695,
      "bodyEndByte": 21271,
      "bodyStartLine": 701,
      "bodyEndLine": 716,
      "containerStartLine": 700,
      "containerEndLine": 717
    },
    "bodySha256": "d5c9a8b8bfba5e727faacf133bda7ce3a530799a36c6f3ce21001771c81a3633",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrpzrecords",
      "modernReferenceSlug": "allrpzrecords",
      "legacyObjectPath": "objects/allrpzrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "ebd86a3cc1e138ff334b8b9b7bfb3920cf109d41d258966a4c0bf8042c92ae47",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrpzrecords.md",
    "fileSha256": "8ddc39439a49fc87ddb5ff94c43989f14e8db60bfcdbe8f1b8ff13b1d84dd5c8",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 21414,
      "bodyEndByte": 22133,
      "bodyStartLine": 722,
      "bodyEndLine": 743,
      "containerStartLine": 721,
      "containerEndLine": 744
    },
    "bodySha256": "241a7c49ced7cb1df3444242eac9e323199baaf5bf7ad383d90da1dad9a5f147",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrpzrecords",
      "modernReferenceSlug": "allrpzrecords",
      "legacyObjectPath": "objects/allrpzrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "50b58c93ce86691aeeb9b51dcf1758cfa7c174c3cb6a3af974840301e0a3830f",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrpzrecords.md",
    "fileSha256": "8ddc39439a49fc87ddb5ff94c43989f14e8db60bfcdbe8f1b8ff13b1d84dd5c8",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 22292,
      "bodyEndByte": 22935,
      "bodyStartLine": 749,
      "bodyEndLine": 765,
      "containerStartLine": 748,
      "containerEndLine": 766
    },
    "bodySha256": "25b11e05a7687471e274290b696b46d599392dc68d5ef9196478fc18a40371bd",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrpzrecords",
      "modernReferenceSlug": "allrpzrecords",
      "legacyObjectPath": "objects/allrpzrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "cd7ec506b4ea40fe224ca8f9b37d05a09e003bb5a1f8d4f046851cf3dc8bcaa5",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrpzrecords.md",
    "fileSha256": "8ddc39439a49fc87ddb5ff94c43989f14e8db60bfcdbe8f1b8ff13b1d84dd5c8",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 23062,
      "bodyEndByte": 25258,
      "bodyStartLine": 771,
      "bodyEndLine": 838,
      "containerStartLine": 770,
      "containerEndLine": 839
    },
    "bodySha256": "638719757a2745b780bb8b6e6df059b2171eb3fefc99d651a20d8999f72cda1c",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrpzrecords",
      "modernReferenceSlug": "allrpzrecords",
      "legacyObjectPath": "objects/allrpzrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "7321f93f921b793884f431b56ffbbb34f00d1e01e347c081f41fd201beb0b283",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/allrpzrecords.md",
    "fileSha256": "8ddc39439a49fc87ddb5ff94c43989f14e8db60bfcdbe8f1b8ff13b1d84dd5c8",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 25393,
      "bodyEndByte": 26206,
      "bodyStartLine": 844,
      "bodyEndLine": 868,
      "containerStartLine": 843,
      "containerEndLine": 869
    },
    "bodySha256": "9209d8180ee50e4dd1621131165432ea711828d88366589d1a09acc4cdaf32d3",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "allrpzrecords",
      "modernReferenceSlug": "allrpzrecords",
      "legacyObjectPath": "objects/allrpzrecords.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "7dbbeb30f3b2793ff919ef9f846bab4d3b1ec20943d9552994ab5588bb9b29e3",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/approvalworkflow.md",
    "fileSha256": "a5426b64ea2bcdcc492a8959416861179ef770dc9e246acae890ad0e1ea0c4d3",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 31950,
      "bodyEndByte": 32451,
      "bodyStartLine": 1178,
      "bodyEndLine": 1188,
      "containerStartLine": 1177,
      "containerEndLine": 1189
    },
    "bodySha256": "65660113a83fa0891311881bbafb796e712f01067d2e752a42781d25a0a3ce88",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "approvalworkflow",
      "modernReferenceSlug": "approvalworkflow",
      "legacyObjectPath": "objects/approvalworkflow.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "3939c682b38de743181bce92d7ca04cb86752d4d50d84274639bb97038227b07",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/approvalworkflow.md",
    "fileSha256": "a5426b64ea2bcdcc492a8959416861179ef770dc9e246acae890ad0e1ea0c4d3",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 32586,
      "bodyEndByte": 33169,
      "bodyStartLine": 1194,
      "bodyEndLine": 1209,
      "containerStartLine": 1193,
      "containerEndLine": 1210
    },
    "bodySha256": "a5350bf5d6250a1a66d2a694140cfa398c75af9a78cf8a14faf72c81a506170b",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "approvalworkflow",
      "modernReferenceSlug": "approvalworkflow",
      "legacyObjectPath": "objects/approvalworkflow.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "5d5bbd59340207f7a70beb92e0ed233eaa85dacc5ecdfcdbaa752bfc49bb9153",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/approvalworkflow.md",
    "fileSha256": "a5426b64ea2bcdcc492a8959416861179ef770dc9e246acae890ad0e1ea0c4d3",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 33312,
      "bodyEndByte": 34042,
      "bodyStartLine": 1215,
      "bodyEndLine": 1236,
      "containerStartLine": 1214,
      "containerEndLine": 1237
    },
    "bodySha256": "b585fcbcbd49d095431b7062f05cc6ff808c4e3898778809d4aa2072c5dfce48",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "approvalworkflow",
      "modernReferenceSlug": "approvalworkflow",
      "legacyObjectPath": "objects/approvalworkflow.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "687e57dacd7c0df50f9baa48dcd7245efb400147614e2367eca9173678810bbf",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/approvalworkflow.md",
    "fileSha256": "a5426b64ea2bcdcc492a8959416861179ef770dc9e246acae890ad0e1ea0c4d3",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 34201,
      "bodyEndByte": 34851,
      "bodyStartLine": 1242,
      "bodyEndLine": 1258,
      "containerStartLine": 1241,
      "containerEndLine": 1259
    },
    "bodySha256": "823fc75b55293bd6d720cb38bd307c1398fcea7598525bec071e34fcc9d41388",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "approvalworkflow",
      "modernReferenceSlug": "approvalworkflow",
      "legacyObjectPath": "objects/approvalworkflow.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "828a72a235504c052ced633050b257109ee453f4b3e5f37a5ea8350d80ad3d8f",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/approvalworkflow.md",
    "fileSha256": "a5426b64ea2bcdcc492a8959416861179ef770dc9e246acae890ad0e1ea0c4d3",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 34978,
      "bodyEndByte": 37179,
      "bodyStartLine": 1264,
      "bodyEndLine": 1331,
      "containerStartLine": 1263,
      "containerEndLine": 1332
    },
    "bodySha256": "8ab21f792be056a757cdb91f972eb549c9639d52c99a8f4a333cf3d2ab3f4562",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "approvalworkflow",
      "modernReferenceSlug": "approvalworkflow",
      "legacyObjectPath": "objects/approvalworkflow.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "80404e4c75c6c9db6bb19758514be4e2bcb475ec75b15a2949adaf558b694900",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/approvalworkflow.md",
    "fileSha256": "a5426b64ea2bcdcc492a8959416861179ef770dc9e246acae890ad0e1ea0c4d3",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 37314,
      "bodyEndByte": 38138,
      "bodyStartLine": 1337,
      "bodyEndLine": 1361,
      "containerStartLine": 1336,
      "containerEndLine": 1362
    },
    "bodySha256": "b93851226885071b7636bc01859168449f1b2ab6e6bfc5b2316a3e4e32c065e4",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "approvalworkflow",
      "modernReferenceSlug": "approvalworkflow",
      "legacyObjectPath": "objects/approvalworkflow.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "e5cbafa38b6e3aabd34b153ccf103321682fb59656463b2b1967c4a06a6bb8ac",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/authpolicy.md",
    "fileSha256": "1fe37bbc8e0e0e532cd3e0366d49e3f51131d0d97fec47be9dddd924b8f36c6e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 11188,
      "bodyEndByte": 11677,
      "bodyStartLine": 324,
      "bodyEndLine": 334,
      "containerStartLine": 323,
      "containerEndLine": 335
    },
    "bodySha256": "caeb0a0a3a74927cde151e2d99ecb5670444ddf432a5733a6a1937abecd6d8d4",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "authpolicy",
      "modernReferenceSlug": "authpolicy",
      "legacyObjectPath": "objects/authpolicy.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "41a9ebeee786b29b248bc4d3c610bd54afaeff1a3b6b45782e70870d2ca8f933",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/authpolicy.md",
    "fileSha256": "1fe37bbc8e0e0e532cd3e0366d49e3f51131d0d97fec47be9dddd924b8f36c6e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 11812,
      "bodyEndByte": 12383,
      "bodyStartLine": 340,
      "bodyEndLine": 355,
      "containerStartLine": 339,
      "containerEndLine": 356
    },
    "bodySha256": "9a095c4cb4a3033873fee122c4668c3e16f9ab653f8a7c1bb68f17b1393f8d39",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "authpolicy",
      "modernReferenceSlug": "authpolicy",
      "legacyObjectPath": "objects/authpolicy.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "2613ec3285c2806f484e2e98f6b58235abd9b687aa825473236be03969e2b197",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/authpolicy.md",
    "fileSha256": "1fe37bbc8e0e0e532cd3e0366d49e3f51131d0d97fec47be9dddd924b8f36c6e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 12526,
      "bodyEndByte": 13244,
      "bodyStartLine": 361,
      "bodyEndLine": 382,
      "containerStartLine": 360,
      "containerEndLine": 383
    },
    "bodySha256": "054675ac97d347df49dbd49a639de26615cfb6811b10fbfc8bcab71c8695e825",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "authpolicy",
      "modernReferenceSlug": "authpolicy",
      "legacyObjectPath": "objects/authpolicy.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "3cee3b8f4cdbc715e0b42bce7a6a0f8b38fde913228a0bb61b4f419b10667f6a",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/authpolicy.md",
    "fileSha256": "1fe37bbc8e0e0e532cd3e0366d49e3f51131d0d97fec47be9dddd924b8f36c6e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 13403,
      "bodyEndByte": 14041,
      "bodyStartLine": 388,
      "bodyEndLine": 404,
      "containerStartLine": 387,
      "containerEndLine": 405
    },
    "bodySha256": "1e00b98f9c1a9115a50c410c848d6995a07202c6c8e39c23b7a95af45b5830c6",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "authpolicy",
      "modernReferenceSlug": "authpolicy",
      "legacyObjectPath": "objects/authpolicy.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "5e27ce29a6e0f74694bbc400801a6cbc12aeea623954ba4fe17d235ee73cac35",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/authpolicy.md",
    "fileSha256": "1fe37bbc8e0e0e532cd3e0366d49e3f51131d0d97fec47be9dddd924b8f36c6e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 14168,
      "bodyEndByte": 16357,
      "bodyStartLine": 410,
      "bodyEndLine": 477,
      "containerStartLine": 409,
      "containerEndLine": 478
    },
    "bodySha256": "6daccef79976f5a9e081ebc6eb858e5ba5af056115a1ee50a3fa08369e2ffa96",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "authpolicy",
      "modernReferenceSlug": "authpolicy",
      "legacyObjectPath": "objects/authpolicy.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "d8c30879681a662e324a9e1682a0c2f78a962a2867e4eb7c009d3d47900d8ed2",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/authpolicy.md",
    "fileSha256": "1fe37bbc8e0e0e532cd3e0366d49e3f51131d0d97fec47be9dddd924b8f36c6e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 16492,
      "bodyEndByte": 17304,
      "bodyStartLine": 483,
      "bodyEndLine": 507,
      "containerStartLine": 482,
      "containerEndLine": 508
    },
    "bodySha256": "bbbf00e5135281cc9c38ee5617f2945df3be9df5a2a006a1ff234957b990b66d",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "authpolicy",
      "modernReferenceSlug": "authpolicy",
      "legacyObjectPath": "objects/authpolicy.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "aec8ef76a2286bd6665ab1e5e9aa0bd3e12974e50e7e1c621631d561690fd0e0",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsrte53taskgroup.md",
    "fileSha256": "af6a35c9aeb417fd61296567ec667b439842df9c36bd4af602a977299ff60eb2",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 30263,
      "bodyEndByte": 30771,
      "bodyStartLine": 1086,
      "bodyEndLine": 1096,
      "containerStartLine": 1085,
      "containerEndLine": 1097
    },
    "bodySha256": "8099f8f7979824037377f5620404c32762a5c8857495923bcc6daf1228b19696",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsrte53taskgroup",
      "modernReferenceSlug": "awsrte53taskgroup",
      "legacyObjectPath": "objects/awsrte53taskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "c7f3f2c31ac31759a18375b272d675cca9235d18d0313f597cae63b7f13b2ac3",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsrte53taskgroup.md",
    "fileSha256": "af6a35c9aeb417fd61296567ec667b439842df9c36bd4af602a977299ff60eb2",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 30906,
      "bodyEndByte": 31496,
      "bodyStartLine": 1102,
      "bodyEndLine": 1117,
      "containerStartLine": 1101,
      "containerEndLine": 1118
    },
    "bodySha256": "a0f944c41d3f85f86a79ddf2ca5b68681b7b54472fe41ad325b3b82aab59af15",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsrte53taskgroup",
      "modernReferenceSlug": "awsrte53taskgroup",
      "legacyObjectPath": "objects/awsrte53taskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "38787b6349bd836f2390170f35d53b60291815d48b0bf2c0058e9db18c37be01",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsrte53taskgroup.md",
    "fileSha256": "af6a35c9aeb417fd61296567ec667b439842df9c36bd4af602a977299ff60eb2",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 31639,
      "bodyEndByte": 32372,
      "bodyStartLine": 1123,
      "bodyEndLine": 1144,
      "containerStartLine": 1122,
      "containerEndLine": 1145
    },
    "bodySha256": "fe55d878701d5ace76d760594289f59c9a5ea298abf2b5ba2d0977a554ccd177",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsrte53taskgroup",
      "modernReferenceSlug": "awsrte53taskgroup",
      "legacyObjectPath": "objects/awsrte53taskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "f7ebd38dbf1d3983827bb10c0b21ce1bc34f9b4b9abb8b75924de6a663134ce8",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsrte53taskgroup.md",
    "fileSha256": "af6a35c9aeb417fd61296567ec667b439842df9c36bd4af602a977299ff60eb2",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 32531,
      "bodyEndByte": 33188,
      "bodyStartLine": 1150,
      "bodyEndLine": 1166,
      "containerStartLine": 1149,
      "containerEndLine": 1167
    },
    "bodySha256": "1d6804165eadbcc66963987178cfd53d30fad68f810f40c8d401ebcb5ac29889",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsrte53taskgroup",
      "modernReferenceSlug": "awsrte53taskgroup",
      "legacyObjectPath": "objects/awsrte53taskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "e987aa0f73a23722711c2e3b3a7028c50b6a47eae9a89ff8205f8e68098c2610",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsrte53taskgroup.md",
    "fileSha256": "af6a35c9aeb417fd61296567ec667b439842df9c36bd4af602a977299ff60eb2",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 33315,
      "bodyEndByte": 35525,
      "bodyStartLine": 1172,
      "bodyEndLine": 1239,
      "containerStartLine": 1171,
      "containerEndLine": 1240
    },
    "bodySha256": "0fa98dad747203f88be47f34a5a2357fa7dd66d7ef63df287965ffaf0994ca6c",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsrte53taskgroup",
      "modernReferenceSlug": "awsrte53taskgroup",
      "legacyObjectPath": "objects/awsrte53taskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "3ab4b8b90265d88a14fb72630a7fd6248217edd3a6708743156b8b0b39b889dd",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsrte53taskgroup.md",
    "fileSha256": "af6a35c9aeb417fd61296567ec667b439842df9c36bd4af602a977299ff60eb2",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 35660,
      "bodyEndByte": 36487,
      "bodyStartLine": 1245,
      "bodyEndLine": 1269,
      "containerStartLine": 1244,
      "containerEndLine": 1270
    },
    "bodySha256": "1c9cf0bd4054d24d6e7d2e83517e9e84a8a6b0e060a5a8e51b9bde219c52e2b2",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsrte53taskgroup",
      "modernReferenceSlug": "awsrte53taskgroup",
      "legacyObjectPath": "objects/awsrte53taskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "b1b8b617c8e9e94936bfe823a615f3ff867db135e59d0ed07bc5f285651790a8",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsuser.md",
    "fileSha256": "f52868fb7d2d659242e59773ef4930b446bd5e730a41fe7710373c9e39604c49",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 15035,
      "bodyEndByte": 15547,
      "bodyStartLine": 550,
      "bodyEndLine": 560,
      "containerStartLine": 549,
      "containerEndLine": 561
    },
    "bodySha256": "9e27c7ffdb2dd7dec853c9dd8c40c0f3a44f6c8534edd1e7393c6d5333aba62f",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsuser",
      "modernReferenceSlug": "awsuser",
      "legacyObjectPath": "objects/awsuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "05b89db4d113d2009b1308b7b18b23fc5e6e4591aedc7bb5a87f52ce6e99cbd0",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsuser.md",
    "fileSha256": "f52868fb7d2d659242e59773ef4930b446bd5e730a41fe7710373c9e39604c49",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 15682,
      "bodyEndByte": 16276,
      "bodyStartLine": 566,
      "bodyEndLine": 581,
      "containerStartLine": 565,
      "containerEndLine": 582
    },
    "bodySha256": "81d69022663786cd4caa3631effed5ba99a97e9ffef9153b686b4c3e2591bee2",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsuser",
      "modernReferenceSlug": "awsuser",
      "legacyObjectPath": "objects/awsuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "a835daf70cbe463156b71b5e953bd161ab69597e9048451f5140ef60d47c080b",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsuser.md",
    "fileSha256": "f52868fb7d2d659242e59773ef4930b446bd5e730a41fe7710373c9e39604c49",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 16419,
      "bodyEndByte": 17156,
      "bodyStartLine": 587,
      "bodyEndLine": 608,
      "containerStartLine": 586,
      "containerEndLine": 609
    },
    "bodySha256": "abb3382e7a556be6feee5c2fada75d3e3acc7c08ec3ebccec07f28ab699f8b59",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsuser",
      "modernReferenceSlug": "awsuser",
      "legacyObjectPath": "objects/awsuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "a748f38b6a1fef88f7b2597b5c14310332ed2fdc0c89937938476838d93e3d5b",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsuser.md",
    "fileSha256": "f52868fb7d2d659242e59773ef4930b446bd5e730a41fe7710373c9e39604c49",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 17315,
      "bodyEndByte": 17976,
      "bodyStartLine": 614,
      "bodyEndLine": 630,
      "containerStartLine": 613,
      "containerEndLine": 631
    },
    "bodySha256": "2d9607806a18301cddfe639fab1b708b2f7e7a92aa24a50cf110024ce3bef077",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsuser",
      "modernReferenceSlug": "awsuser",
      "legacyObjectPath": "objects/awsuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "2092b2133d9ef960adbe5643bbcfc582786c8d76e933f846f5c3c6203c6398e7",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsuser.md",
    "fileSha256": "f52868fb7d2d659242e59773ef4930b446bd5e730a41fe7710373c9e39604c49",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 18103,
      "bodyEndByte": 20317,
      "bodyStartLine": 636,
      "bodyEndLine": 703,
      "containerStartLine": 635,
      "containerEndLine": 704
    },
    "bodySha256": "3514898cac79d4d8f8f0d678a0ed849a6f8d0886b68090ba42ef1cfcfae115e6",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsuser",
      "modernReferenceSlug": "awsuser",
      "legacyObjectPath": "objects/awsuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "e8aea0bd2efc9884408516eb27ec06c3baec0813b7e07644c76e69a443262706",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/awsuser.md",
    "fileSha256": "f52868fb7d2d659242e59773ef4930b446bd5e730a41fe7710373c9e39604c49",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 20452,
      "bodyEndByte": 21283,
      "bodyStartLine": 709,
      "bodyEndLine": 733,
      "containerStartLine": 708,
      "containerEndLine": 734
    },
    "bodySha256": "f28986a10fef773fef43a575fb7df3c20e4214fdca55f48ca4b2568a9bfecc30",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "awsuser",
      "modernReferenceSlug": "awsuser",
      "legacyObjectPath": "objects/awsuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "638e7db361e2bb9387e5b23cd9996acf0b1f9cb609eb2c9d737cf0344b4de793",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azurednstaskgroup.md",
    "fileSha256": "d4c4da78535393405f962862a5c2df539fc68ccf7356d595c14b194c25e01caf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 27639,
      "bodyEndByte": 28148,
      "bodyStartLine": 960,
      "bodyEndLine": 970,
      "containerStartLine": 959,
      "containerEndLine": 971
    },
    "bodySha256": "6479fbf28fbd09a0873322f94ebf1add6cf657407f3632b16a64689cc339ebc4",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azurednstaskgroup",
      "modernReferenceSlug": "azurednstaskgroup",
      "legacyObjectPath": "objects/azurednstaskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "e70965ac754ae3a30eea58c88db411e6f08b9f97f18051b20dd52074e1974446",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azurednstaskgroup.md",
    "fileSha256": "d4c4da78535393405f962862a5c2df539fc68ccf7356d595c14b194c25e01caf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 28283,
      "bodyEndByte": 28874,
      "bodyStartLine": 976,
      "bodyEndLine": 991,
      "containerStartLine": 975,
      "containerEndLine": 992
    },
    "bodySha256": "f704cf120ba58477fed0fba3b3d55598690da210f65efe533959cd7f1dc739e6",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azurednstaskgroup",
      "modernReferenceSlug": "azurednstaskgroup",
      "legacyObjectPath": "objects/azurednstaskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "94af3cec5e13a85961891fa54bc22a0f35aef0cf0cc3205186d277bf2df59d35",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azurednstaskgroup.md",
    "fileSha256": "d4c4da78535393405f962862a5c2df539fc68ccf7356d595c14b194c25e01caf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 29017,
      "bodyEndByte": 29751,
      "bodyStartLine": 997,
      "bodyEndLine": 1018,
      "containerStartLine": 996,
      "containerEndLine": 1019
    },
    "bodySha256": "fa55f624d74fdc5388fa340be252408e587d2d5657d425f37301efe4c55f8dc0",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azurednstaskgroup",
      "modernReferenceSlug": "azurednstaskgroup",
      "legacyObjectPath": "objects/azurednstaskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "b9396214d5361e8791b776ff2bfdd3a7b17163105432136d9865fd56c73e8e0c",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azurednstaskgroup.md",
    "fileSha256": "d4c4da78535393405f962862a5c2df539fc68ccf7356d595c14b194c25e01caf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 29910,
      "bodyEndByte": 30568,
      "bodyStartLine": 1024,
      "bodyEndLine": 1040,
      "containerStartLine": 1023,
      "containerEndLine": 1041
    },
    "bodySha256": "6f7234ecc8eae7c658bdf5b18d3198924f0a6022ea0c64c5c9808df5a82e520e",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azurednstaskgroup",
      "modernReferenceSlug": "azurednstaskgroup",
      "legacyObjectPath": "objects/azurednstaskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "eae165b45735d66a9818e5d368a1db8c1c148af773631262d974301f32c6f2d9",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azurednstaskgroup.md",
    "fileSha256": "d4c4da78535393405f962862a5c2df539fc68ccf7356d595c14b194c25e01caf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 30695,
      "bodyEndByte": 32906,
      "bodyStartLine": 1046,
      "bodyEndLine": 1113,
      "containerStartLine": 1045,
      "containerEndLine": 1114
    },
    "bodySha256": "97c51a40dd813071f7586abee04e1805420cedae9f6778d51815f5304c62f7f8",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azurednstaskgroup",
      "modernReferenceSlug": "azurednstaskgroup",
      "legacyObjectPath": "objects/azurednstaskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "4778ae8bb9f310d54bc0eefcd1dde4b777b19b6edecb4733ebfe02be772b503e",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azurednstaskgroup.md",
    "fileSha256": "d4c4da78535393405f962862a5c2df539fc68ccf7356d595c14b194c25e01caf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 33041,
      "bodyEndByte": 33869,
      "bodyStartLine": 1119,
      "bodyEndLine": 1143,
      "containerStartLine": 1118,
      "containerEndLine": 1144
    },
    "bodySha256": "3f1f8c7f160f7c7033589c116ad2b149684ca501f33f004bccb375fe597221b0",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azurednstaskgroup",
      "modernReferenceSlug": "azurednstaskgroup",
      "legacyObjectPath": "objects/azurednstaskgroup.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "a8cf802b3a3bdc755c5a9175a37bd56349e7cbcd4de144162d21e6420ba438ac",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azureuser.md",
    "fileSha256": "0545f8984cc1a0a950af39c35562eef2a95bd5bd041d70b956beee3310a2af89",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 12136,
      "bodyEndByte": 12626,
      "bodyStartLine": 421,
      "bodyEndLine": 431,
      "containerStartLine": 420,
      "containerEndLine": 432
    },
    "bodySha256": "4307fa434fa31335d8a1c393fa915681bc821649c91eef4559c7ace5bc119440",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azureuser",
      "modernReferenceSlug": "azureuser",
      "legacyObjectPath": "objects/azureuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "e86f5b06f7a8dbeb3a19a94a0b95de104653661bdfc61126fe6b04f2a928e1f2",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azureuser.md",
    "fileSha256": "0545f8984cc1a0a950af39c35562eef2a95bd5bd041d70b956beee3310a2af89",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 12761,
      "bodyEndByte": 13333,
      "bodyStartLine": 437,
      "bodyEndLine": 452,
      "containerStartLine": 436,
      "containerEndLine": 453
    },
    "bodySha256": "d298c2b2f4d3007c08720aa2bd443a2eefc6d71630a175f281629efcd1d8d8d0",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azureuser",
      "modernReferenceSlug": "azureuser",
      "legacyObjectPath": "objects/azureuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "1e4d75565f754edaa9f34234e8cf6b32d1d25c868d674e053b491a3bdcdf66ad",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azureuser.md",
    "fileSha256": "0545f8984cc1a0a950af39c35562eef2a95bd5bd041d70b956beee3310a2af89",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 13476,
      "bodyEndByte": 14193,
      "bodyStartLine": 458,
      "bodyEndLine": 479,
      "containerStartLine": 457,
      "containerEndLine": 480
    },
    "bodySha256": "74b189b93c4f157698222849c8ffd46362fda762b977da4c9b5fae39de3acaf2",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azureuser",
      "modernReferenceSlug": "azureuser",
      "legacyObjectPath": "objects/azureuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "6a4eee1ab55a06ee1f5a384b2c317a08ac4e15ef7b508d8077ee8b2bc74cb195",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azureuser.md",
    "fileSha256": "0545f8984cc1a0a950af39c35562eef2a95bd5bd041d70b956beee3310a2af89",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 14352,
      "bodyEndByte": 14991,
      "bodyStartLine": 485,
      "bodyEndLine": 501,
      "containerStartLine": 484,
      "containerEndLine": 502
    },
    "bodySha256": "f361094698dff8bab0fb988adc362b56635f91b02fba279366868ec0a63b5a83",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azureuser",
      "modernReferenceSlug": "azureuser",
      "legacyObjectPath": "objects/azureuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "ec6897bc41e5a803af7e0c22c2a587106087dc5eb17a417b9a159e502628fdf9",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azureuser.md",
    "fileSha256": "0545f8984cc1a0a950af39c35562eef2a95bd5bd041d70b956beee3310a2af89",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 15118,
      "bodyEndByte": 17309,
      "bodyStartLine": 507,
      "bodyEndLine": 574,
      "containerStartLine": 506,
      "containerEndLine": 575
    },
    "bodySha256": "155a88bad8d92c801d3ed5577411eb9542ddea6ee1fc9948033ed769344c58ae",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azureuser",
      "modernReferenceSlug": "azureuser",
      "legacyObjectPath": "objects/azureuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "06df85a3cc35e169cda376d5fb8d8f0164b693f03bb23ee636235cd34586e9bd",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/azureuser.md",
    "fileSha256": "0545f8984cc1a0a950af39c35562eef2a95bd5bd041d70b956beee3310a2af89",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 17444,
      "bodyEndByte": 18255,
      "bodyStartLine": 580,
      "bodyEndLine": 604,
      "containerStartLine": 579,
      "containerEndLine": 605
    },
    "bodySha256": "0a4d03095f9d09b1431ca1445fe205e3024f6f576ade1111912c75cd9636661a",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "azureuser",
      "modernReferenceSlug": "azureuser",
      "legacyObjectPath": "objects/azureuser.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "f45417df9923130ab944b2e0940594650ed0cd3befc9e7e136f8c40501c7ba2d",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bfdtemplate.md",
    "fileSha256": "d7483383b64bea3dd0ccf16854351e44de2f78589112e3a0b3f7a0db262c7cac",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 13648,
      "bodyEndByte": 14116,
      "bodyStartLine": 464,
      "bodyEndLine": 474,
      "containerStartLine": 463,
      "containerEndLine": 475
    },
    "bodySha256": "984177ed05e1d7cc310f1830984d2c158f788b0693c6c61433ea8c7da98421e6",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bfdtemplate",
      "modernReferenceSlug": "bfdtemplate",
      "legacyObjectPath": "objects/bfdtemplate.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "7392115235ef0b5b2e4239cba301e29529c3a5a0b4e94a7801b92458f9ba9edc",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bfdtemplate.md",
    "fileSha256": "d7483383b64bea3dd0ccf16854351e44de2f78589112e3a0b3f7a0db262c7cac",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 14251,
      "bodyEndByte": 14801,
      "bodyStartLine": 480,
      "bodyEndLine": 495,
      "containerStartLine": 479,
      "containerEndLine": 496
    },
    "bodySha256": "51b59c227592c97cd81cce70212d1aabb1be7752f9e069de2e575ac719b80010",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bfdtemplate",
      "modernReferenceSlug": "bfdtemplate",
      "legacyObjectPath": "objects/bfdtemplate.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "dea97bf2c7a00fcdb04f6e85964b4a545c4c945838ba783d8b352bb7ae94d79c",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bfdtemplate.md",
    "fileSha256": "d7483383b64bea3dd0ccf16854351e44de2f78589112e3a0b3f7a0db262c7cac",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 14944,
      "bodyEndByte": 15643,
      "bodyStartLine": 501,
      "bodyEndLine": 522,
      "containerStartLine": 500,
      "containerEndLine": 523
    },
    "bodySha256": "06f1cc088739ad2b05dc5fd9bacc0d7a09f286f3d28eed52dbc6aab91dc754e9",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bfdtemplate",
      "modernReferenceSlug": "bfdtemplate",
      "legacyObjectPath": "objects/bfdtemplate.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "6fd7d6e3e07be01dd86e7ea7eefc12a73bdf427fdc56c1c809ac0ce3af54c8ed",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bfdtemplate.md",
    "fileSha256": "d7483383b64bea3dd0ccf16854351e44de2f78589112e3a0b3f7a0db262c7cac",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 15802,
      "bodyEndByte": 16419,
      "bodyStartLine": 528,
      "bodyEndLine": 544,
      "containerStartLine": 527,
      "containerEndLine": 545
    },
    "bodySha256": "3ffe9bf0d0e00c898bc8a90b99d5a047904e35bc6974153c0c55de5b90b20d55",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bfdtemplate",
      "modernReferenceSlug": "bfdtemplate",
      "legacyObjectPath": "objects/bfdtemplate.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "15c1faa371e6b1e8a7137d319e6ee83fdf9a74130b11fd34e89ff19013cebc36",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bfdtemplate.md",
    "fileSha256": "d7483383b64bea3dd0ccf16854351e44de2f78589112e3a0b3f7a0db262c7cac",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 16546,
      "bodyEndByte": 18713,
      "bodyStartLine": 550,
      "bodyEndLine": 617,
      "containerStartLine": 549,
      "containerEndLine": 618
    },
    "bodySha256": "4f1a0f56d3bd6d12f5ceab2bdf759a43ed8ea57c8cf77312e4f04a86e755acdc",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bfdtemplate",
      "modernReferenceSlug": "bfdtemplate",
      "legacyObjectPath": "objects/bfdtemplate.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "82f36264401e79d028d00323964b99ac45e1f2dc28c11458c7403c1764157f95",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bfdtemplate.md",
    "fileSha256": "d7483383b64bea3dd0ccf16854351e44de2f78589112e3a0b3f7a0db262c7cac",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 18848,
      "bodyEndByte": 19641,
      "bodyStartLine": 623,
      "bodyEndLine": 647,
      "containerStartLine": 622,
      "containerEndLine": 648
    },
    "bodySha256": "4198475c71f321af8f3578f8c964e08058ff26fdd103da0210981bf26974d57f",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bfdtemplate",
      "modernReferenceSlug": "bfdtemplate",
      "legacyObjectPath": "objects/bfdtemplate.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "2e801a08f3bbd28e73ca8c1a45595feedfc9a34e2aaf72e9d5a7953de3493b9d",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bulkhost.md",
    "fileSha256": "195e81b9a5b45bb17351c531fd7631cdcd4af86358d86ef16b7a7665f84f1138",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 28685,
      "bodyEndByte": 29162,
      "bodyStartLine": 1163,
      "bodyEndLine": 1173,
      "containerStartLine": 1162,
      "containerEndLine": 1174
    },
    "bodySha256": "0140b7705f94f87a6b59935d7c38ebbb6fb86cbda7f4828a484113f401d03ed9",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bulkhost",
      "modernReferenceSlug": "bulkhost",
      "legacyObjectPath": "objects/bulkhost.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "497c2abe02a9b7bd83a1c65a8efc309c35421ae1fec86fb97906c4dab04eea08",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bulkhost.md",
    "fileSha256": "195e81b9a5b45bb17351c531fd7631cdcd4af86358d86ef16b7a7665f84f1138",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 29297,
      "bodyEndByte": 29856,
      "bodyStartLine": 1179,
      "bodyEndLine": 1194,
      "containerStartLine": 1178,
      "containerEndLine": 1195
    },
    "bodySha256": "80088e63d44f5c6848a1902bacf14243780be6d5fd41afd0b8d5b5588aa98ec1",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "bash",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bulkhost",
      "modernReferenceSlug": "bulkhost",
      "legacyObjectPath": "objects/bulkhost.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "4577c7c3007072a38ee691ecc672450808e1c0156c5eba09078fdd78e122b329",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bulkhost.md",
    "fileSha256": "195e81b9a5b45bb17351c531fd7631cdcd4af86358d86ef16b7a7665f84f1138",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 29999,
      "bodyEndByte": 30705,
      "bodyStartLine": 1200,
      "bodyEndLine": 1221,
      "containerStartLine": 1199,
      "containerEndLine": 1222
    },
    "bodySha256": "601fbadf1a403cc7e5b4221b30ff7f26eb42060b11663b99cbb203d27e7f7979",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "python",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bulkhost",
      "modernReferenceSlug": "bulkhost",
      "legacyObjectPath": "objects/bulkhost.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "d703dabb1cb83cfcaa3a6ab03463b942e37b06f2960b72c68ce24e39675ceb7a",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bulkhost.md",
    "fileSha256": "195e81b9a5b45bb17351c531fd7631cdcd4af86358d86ef16b7a7665f84f1138",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 30864,
      "bodyEndByte": 31490,
      "bodyStartLine": 1227,
      "bodyEndLine": 1243,
      "containerStartLine": 1226,
      "containerEndLine": 1244
    },
    "bodySha256": "38d94ab215a0c339db61fa3b44a4142adddeac73351a40f2cf61e39d98e0e2fc",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "powershell",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bulkhost",
      "modernReferenceSlug": "bulkhost",
      "legacyObjectPath": "objects/bulkhost.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "be6f138618ec78530e219ba29e353ed5c8e22d71c8e48d2d559b10d8c898e850",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bulkhost.md",
    "fileSha256": "195e81b9a5b45bb17351c531fd7631cdcd4af86358d86ef16b7a7665f84f1138",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 31617,
      "bodyEndByte": 33794,
      "bodyStartLine": 1249,
      "bodyEndLine": 1316,
      "containerStartLine": 1248,
      "containerEndLine": 1317
    },
    "bodySha256": "b0245ca4fc9e312b77fc701e02ef978421020878babbb019ac289134ceb6ad40",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "go",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bulkhost",
      "modernReferenceSlug": "bulkhost",
      "legacyObjectPath": "objects/bulkhost.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  },
  {
    "id": "7456114d5a52f3b069971446c4d77092cf79f39845ca4f97afcf5931864cd850",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/bulkhost.md",
    "fileSha256": "195e81b9a5b45bb17351c531fd7631cdcd4af86358d86ef16b7a7665f84f1138",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 33929,
      "bodyEndByte": 34729,
      "bodyStartLine": 1322,
      "bodyEndLine": 1346,
      "containerStartLine": 1321,
      "containerEndLine": 1347
    },
    "bodySha256": "f115fd2f415d3d492c111dd9bbe984b950aa9ca79e28dfa3e1fc81a5a7c0cd47",
    "headingPath": [
      "Examples",
      "Read or search example"
    ],
    "occurrence": 1,
    "language": {
      "status": "authored",
      "authoredLabel": "rust",
      "containerClasses": null
    },
    "sourceVersion": {
      "value": null,
      "status": "unknown",
      "evidence": "mixed-manual-markdown-not-version-bound"
    },
    "explicitRequestVersions": [
      "2.13.7"
    ],
    "versionFlags": {
      "mixedExplicitVersions": false,
      "sourceMismatch": null,
      "endpointCompatibility": "not-assessed"
    },
    "objectContext": {
      "objectName": "bulkhost",
      "modernReferenceSlug": "bulkhost",
      "legacyObjectPath": "objects/bulkhost.html",
      "basis": "exact-source-path",
      "operationTarget": "not-established"
    },
    "method": {
      "value": null,
      "status": "unknown"
    },
    "role": {
      "value": "unknown",
      "basis": "unreviewed"
    },
    "classification": {
      "form": "partial/source-snippet",
      "runnable": "not-established",
      "invalid": "unknown",
      "review": "unreviewed",
      "sdk": "not-assessed",
      "endpoint": "not-assessed",
      "body": "not-assessed",
      "schema": "not-assessed",
      "error": "not-assessed",
      "parity": "not-assessed"
    }
  }
];
