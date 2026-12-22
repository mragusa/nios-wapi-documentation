import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const artifactPath = "new/sources/modern-read-example-review.json";
export const indexPath = "new/sources/documentation-example-inventory.json";
const scriptPath = "new/scripts/review-modern-read-examples.mjs";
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
export function reviewSelection(index, pages) {
  requireThat(Array.isArray(index.records), "Missing index records");
  const ids = index.records.map(r => r.id);
  requireThat(ids.every(id => /^[a-f0-9]{64}$/.test(id)) && new Set(ids).size === ids.length, "Invalid or duplicate IDs");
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
        form: { candidate: forms[i], status: "candidate-only" },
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
    schemaVersion: 1, checkpoint: "Pass42",
    scope: { selection: "96 read-tab records on 16 frozen pages; excludes record-a",
      bodyStorage: "metadata only; no raw bodies", fullIndexHashRequired: false,
      trust: "Static source-page and full indexed-record pins; changed source requires renewed review" },
    limitations: ["Source form candidates only, not syntax, completeness, execution, safety or approval.",
      "Authored calls, including Go Logout, establish no wire method, effects or SDK behavior.",
      "Source version, literal request version, SDK default/override and effective wire version are distinct."],
    stats: { selected: result.length, sourceFiles: pagePins.length,
      forms: Object.fromEntries(forms.map(form => [form, 16])),
      sourceVersionUnknown: 96, literalRequestVersionPresent: 64, literalRequestVersionAbsent: 32 },
    records: result,
  };
}

export async function generate(repository = root) {
  const read = async relative => fs.readFile(await safePath(repository, relative));
  const index = JSON.parse(await read(indexPath));
  const pages = new Map(await Promise.all(pagePins.map(async pin => [pin.sourcePath, await read(pin.sourcePath)])));
  const result = reviewSelection(index, pages);
  return { ...result, inputs: { script: { sourcePath: scriptPath, sha256: hash(await read(scriptPath)) },
    index: { sourcePath: indexPath, binding: "selected-record-pins-only" }, pages: pagePins } };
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

// Immutable metadata-only pins from the reviewed baseline index (not example bodies).
export const pagePins = [
  {
    "sourcePath": "new/src/content/reference/objects/record-aaaa.md",
    "sha256": "bdc5553347f2a43e53a4b50360f7d6e0285eeb31be7436834ac09e38b369fe83"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-alias.md",
    "sha256": "099276f865b2ffda33672abd454d0f064e3e9a8ab05418d945ba9b2e542c4989"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-caa.md",
    "sha256": "0156fd2b2d41db37bfb2e554cf3899ef4369d22e4b9e6c3076cf8eba5d31bbe4"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-cname.md",
    "sha256": "3018a255c15bec9443c19803b14fa08ff38762a6976b587065b69145e4982d20"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-dhcid.md",
    "sha256": "6a5ca2cd8749e77f202dc041f34c644455ff1f6255cd45bb47c5230d5093d4b6"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-dname.md",
    "sha256": "be7be624b9cb3fe3c11bbee2874f60ace30fbeaf69314e4f61a2dec6e5f88a4a"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-dnskey.md",
    "sha256": "e9a6f659455e607da36ed4ce472c3cd2d0d2906fdddb5f62933552da20d271cf"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-ds.md",
    "sha256": "df038aa418e987e5f2ab0618f2dde872df6142d9c55c81fb1b8fb6a10bac1e59"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-dtclbdn.md",
    "sha256": "a77d37b09516e799127e7c693eb47cdfd0547a57c6f2324c8a098fc9fe4dd920"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-host-ipv4addr.md",
    "sha256": "ed4a465b3c8a663c5976ca14242343efcd69a6ecef43f3553146045b0489ea4f"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-host-ipv6addr.md",
    "sha256": "aa77f9a74a63b7cad4f73566f7b5673b9e3a635a1f4f12a8267ead4e412cce1e"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-host.md",
    "sha256": "1e705db96ee9f7db04ac1ce0ceac87f217180e77490a2f8f7113ec48bbc874d1"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-https.md",
    "sha256": "a08425eadfeb3cefba595313fe978d9ec62e78a0054d75a997b82b9d0b2e5d5a"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-mx.md",
    "sha256": "ca5d9bc8d92b602c19e2761dde70ed95a77b01852c86503b55b08d18abbea712"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-naptr.md",
    "sha256": "a0f97ecbac474976f9c01bac0f21801cfaa817c52f7242d72a5ca18e1913eacc"
  },
  {
    "sourcePath": "new/src/content/reference/objects/record-ns.md",
    "sha256": "8cc46b0f0469fc9445a5ed5c22734344dc1783a3f78094a12c7e758d886da0fe"
  }
];
export const catalog = [
  {
    "id": "c94aa2e58b9478a7c3b9d0e6b8eb6dba749cc0e2a5fe8951ff3e36d8cdf201d0",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-aaaa.md",
    "fileSha256": "bdc5553347f2a43e53a4b50360f7d6e0285eeb31be7436834ac09e38b369fe83",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 181453,
      "bodyEndByte": 181939,
      "bodyStartLine": 5809,
      "bodyEndLine": 5819,
      "containerStartLine": 5808,
      "containerEndLine": 5820
    },
    "bodySha256": "a3ab1383d0d46b3d1ee09d8a129701c40bccb72aaa4a981e98c554af31d36bd8",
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
      "objectName": "record:aaaa",
      "modernReferenceSlug": "record-aaaa",
      "legacyObjectPath": "objects/record.aaaa.html",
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
    "id": "333149277c8147b95991f068160f8ab72719f380a47d4e800235d62fcc83f5fc",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-aaaa.md",
    "fileSha256": "bdc5553347f2a43e53a4b50360f7d6e0285eeb31be7436834ac09e38b369fe83",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 182076,
      "bodyEndByte": 182644,
      "bodyStartLine": 5825,
      "bodyEndLine": 5840,
      "containerStartLine": 5824,
      "containerEndLine": 5841
    },
    "bodySha256": "c90ba504122882c427e9f8ef0ed8c6c69f3697eb344aee57298712e72cebb6d5",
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
      "objectName": "record:aaaa",
      "modernReferenceSlug": "record-aaaa",
      "legacyObjectPath": "objects/record.aaaa.html",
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
    "id": "59d2ecdc5ff97c09ec95fb9e27151676da6665bf3d909cc612acd9829a02f9b7",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-aaaa.md",
    "fileSha256": "bdc5553347f2a43e53a4b50360f7d6e0285eeb31be7436834ac09e38b369fe83",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 182789,
      "bodyEndByte": 183502,
      "bodyStartLine": 5846,
      "bodyEndLine": 5867,
      "containerStartLine": 5845,
      "containerEndLine": 5868
    },
    "bodySha256": "1b2cf08f2475cbd9814f9d46d9c4663ec38308c675b743885e9dd5f67b1033ec",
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
      "objectName": "record:aaaa",
      "modernReferenceSlug": "record-aaaa",
      "legacyObjectPath": "objects/record.aaaa.html",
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
    "id": "af7a3530fd23649b5c056a618360023d7515afb09ca3d74c42e2bc4ac0fa1d73",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-aaaa.md",
    "fileSha256": "bdc5553347f2a43e53a4b50360f7d6e0285eeb31be7436834ac09e38b369fe83",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 183663,
      "bodyEndByte": 184298,
      "bodyStartLine": 5873,
      "bodyEndLine": 5889,
      "containerStartLine": 5872,
      "containerEndLine": 5890
    },
    "bodySha256": "f2e9d4d682c0dd4dfd10fe6265a53ab1687034ed95af51560ab1d254ad414840",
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
      "objectName": "record:aaaa",
      "modernReferenceSlug": "record-aaaa",
      "legacyObjectPath": "objects/record.aaaa.html",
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
    "id": "79e69955cf796f4f985555362e4bcf9d558c7b425a01cbbf491d3999d8d030d8",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-aaaa.md",
    "fileSha256": "bdc5553347f2a43e53a4b50360f7d6e0285eeb31be7436834ac09e38b369fe83",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 184427,
      "bodyEndByte": 186614,
      "bodyStartLine": 5895,
      "bodyEndLine": 5962,
      "containerStartLine": 5894,
      "containerEndLine": 5963
    },
    "bodySha256": "80924e574eb37dcbe19ba7b77c06e5c801a09d9e1dacfdc4f30098cd7beaadeb",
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
      "objectName": "record:aaaa",
      "modernReferenceSlug": "record-aaaa",
      "legacyObjectPath": "objects/record.aaaa.html",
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
    "id": "c3191b807cbd8b9696efa8236004c8be76d991f7324132c75949828a0f171f89",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-aaaa.md",
    "fileSha256": "bdc5553347f2a43e53a4b50360f7d6e0285eeb31be7436834ac09e38b369fe83",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 186751,
      "bodyEndByte": 187558,
      "bodyStartLine": 5968,
      "bodyEndLine": 5992,
      "containerStartLine": 5967,
      "containerEndLine": 5993
    },
    "bodySha256": "10a02d7f350725299a2578b813beeaa8a5bbd8ad6ddfeefbd1a19e3bbc884883",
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
      "objectName": "record:aaaa",
      "modernReferenceSlug": "record-aaaa",
      "legacyObjectPath": "objects/record.aaaa.html",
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
    "id": "76119bf659a0fdbe53e5a903f7d46b81ca6a3476ae9f8d904f8bc530a16692be",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-alias.md",
    "fileSha256": "099276f865b2ffda33672abd454d0f064e3e9a8ab05418d945ba9b2e542c4989",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 26381,
      "bodyEndByte": 26885,
      "bodyStartLine": 960,
      "bodyEndLine": 970,
      "containerStartLine": 959,
      "containerEndLine": 971
    },
    "bodySha256": "16518dc9f10dfbadbe63c6c95751603c9254946965702c5cbb8566fce4b00b78",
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
      "objectName": "record:alias",
      "modernReferenceSlug": "record-alias",
      "legacyObjectPath": "objects/record.alias.html",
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
    "id": "6fa54436f18d2f539b6eb80cec05bb292ba42e48b9e0110dadc8073164c77d25",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-alias.md",
    "fileSha256": "099276f865b2ffda33672abd454d0f064e3e9a8ab05418d945ba9b2e542c4989",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 27022,
      "bodyEndByte": 27608,
      "bodyStartLine": 976,
      "bodyEndLine": 991,
      "containerStartLine": 975,
      "containerEndLine": 992
    },
    "bodySha256": "6378914d547ac22d421f6aa9a52a3811d351949bf5b300db223fca184f3809d3",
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
      "objectName": "record:alias",
      "modernReferenceSlug": "record-alias",
      "legacyObjectPath": "objects/record.alias.html",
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
    "id": "45c475824810357036a957b5c451cfd6713927a305509de74ac43754b042e98e",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-alias.md",
    "fileSha256": "099276f865b2ffda33672abd454d0f064e3e9a8ab05418d945ba9b2e542c4989",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 27753,
      "bodyEndByte": 28482,
      "bodyStartLine": 997,
      "bodyEndLine": 1018,
      "containerStartLine": 996,
      "containerEndLine": 1019
    },
    "bodySha256": "c481cfa58ebaea0a21172f2ce0e1f0fa47d81f9a450a6314a31ef556bdf4383d",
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
      "objectName": "record:alias",
      "modernReferenceSlug": "record-alias",
      "legacyObjectPath": "objects/record.alias.html",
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
    "id": "f952ff4529d03557db86258c5663d4f5ecdf822254cec364c485d9e5078be73b",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-alias.md",
    "fileSha256": "099276f865b2ffda33672abd454d0f064e3e9a8ab05418d945ba9b2e542c4989",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 28643,
      "bodyEndByte": 29296,
      "bodyStartLine": 1024,
      "bodyEndLine": 1040,
      "containerStartLine": 1023,
      "containerEndLine": 1041
    },
    "bodySha256": "99292d39e32436d183b580ec128cf4c34b2ebfe229cc3a769eea396e90713a44",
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
      "objectName": "record:alias",
      "modernReferenceSlug": "record-alias",
      "legacyObjectPath": "objects/record.alias.html",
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
    "id": "d2f16d5e91787e1e364222c89ea7643767e81d3ce62d9a5c3ac6bc01ec0b45e7",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-alias.md",
    "fileSha256": "099276f865b2ffda33672abd454d0f064e3e9a8ab05418d945ba9b2e542c4989",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 29425,
      "bodyEndByte": 31631,
      "bodyStartLine": 1046,
      "bodyEndLine": 1113,
      "containerStartLine": 1045,
      "containerEndLine": 1114
    },
    "bodySha256": "ea04f8e3b96b8d1ee6310ad6250afc32c9ed678580bb0bd3a33bd842246aa886",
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
      "objectName": "record:alias",
      "modernReferenceSlug": "record-alias",
      "legacyObjectPath": "objects/record.alias.html",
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
    "id": "831fd57d6bbd1019fece81e87f08eb16bddaa704cd3e85d083973baf9ba25da4",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-alias.md",
    "fileSha256": "099276f865b2ffda33672abd454d0f064e3e9a8ab05418d945ba9b2e542c4989",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 31768,
      "bodyEndByte": 32591,
      "bodyStartLine": 1119,
      "bodyEndLine": 1143,
      "containerStartLine": 1118,
      "containerEndLine": 1144
    },
    "bodySha256": "b0a4acbcea622316822bf9de63bea124079c3fb64bbd7344212e5afeec45066c",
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
      "objectName": "record:alias",
      "modernReferenceSlug": "record-alias",
      "legacyObjectPath": "objects/record.alias.html",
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
    "id": "65ae1a4b286af007633987c43debf1ca7c02b2a0408896d383abdc3c1e3fe730",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-caa.md",
    "fileSha256": "0156fd2b2d41db37bfb2e554cf3899ef4369d22e4b9e6c3076cf8eba5d31bbe4",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 30733,
      "bodyEndByte": 31207,
      "bodyStartLine": 1211,
      "bodyEndLine": 1221,
      "containerStartLine": 1210,
      "containerEndLine": 1222
    },
    "bodySha256": "cd71eb45ef0f57888429594750ec991d795778a14d29d8b54d9f62d000f24d84",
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
      "objectName": "record:caa",
      "modernReferenceSlug": "record-caa",
      "legacyObjectPath": "objects/record.caa.html",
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
    "id": "6214fdc78fa8603dc618445d7f01f1de78e56a0737b5dd13f487d5bf1ba9b99d",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-caa.md",
    "fileSha256": "0156fd2b2d41db37bfb2e554cf3899ef4369d22e4b9e6c3076cf8eba5d31bbe4",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 31344,
      "bodyEndByte": 31900,
      "bodyStartLine": 1227,
      "bodyEndLine": 1242,
      "containerStartLine": 1226,
      "containerEndLine": 1243
    },
    "bodySha256": "9331e9231ba6df580e8f401bb6f7bd92e2b679e5b6bcfd67fb00ee8f4cdc1b85",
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
      "objectName": "record:caa",
      "modernReferenceSlug": "record-caa",
      "legacyObjectPath": "objects/record.caa.html",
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
    "id": "fd6fe14c0d592ca1694e8d211eeaebc10ae15fc5faa930e18393818c18b4dd72",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-caa.md",
    "fileSha256": "0156fd2b2d41db37bfb2e554cf3899ef4369d22e4b9e6c3076cf8eba5d31bbe4",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 32045,
      "bodyEndByte": 32748,
      "bodyStartLine": 1248,
      "bodyEndLine": 1269,
      "containerStartLine": 1247,
      "containerEndLine": 1270
    },
    "bodySha256": "1295111328582d4814d8c280fc8e53536e40037ebd1b35ede220aa6aa84a467a",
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
      "objectName": "record:caa",
      "modernReferenceSlug": "record-caa",
      "legacyObjectPath": "objects/record.caa.html",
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
    "id": "bbc65cfc174fe733b2d118bc0bc3c04796eee20c7e45aa911ff042a6db8405ef",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-caa.md",
    "fileSha256": "0156fd2b2d41db37bfb2e554cf3899ef4369d22e4b9e6c3076cf8eba5d31bbe4",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 32909,
      "bodyEndByte": 33532,
      "bodyStartLine": 1275,
      "bodyEndLine": 1291,
      "containerStartLine": 1274,
      "containerEndLine": 1292
    },
    "bodySha256": "022d5f8143036247af1cf37fdc6e7c6e0acc92da2a0794d3bd162adfa47ae04e",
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
      "objectName": "record:caa",
      "modernReferenceSlug": "record-caa",
      "legacyObjectPath": "objects/record.caa.html",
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
    "id": "eac12c3949c911e88ceddbb7d3300f0cdcd88a1f109b2b263bda91c861d004f9",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-caa.md",
    "fileSha256": "0156fd2b2d41db37bfb2e554cf3899ef4369d22e4b9e6c3076cf8eba5d31bbe4",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 33661,
      "bodyEndByte": 35835,
      "bodyStartLine": 1297,
      "bodyEndLine": 1364,
      "containerStartLine": 1296,
      "containerEndLine": 1365
    },
    "bodySha256": "a50b1efabd2bfcf022fa8f7d049e193892fc670cf83f40c62a0770500ad478a3",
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
      "objectName": "record:caa",
      "modernReferenceSlug": "record-caa",
      "legacyObjectPath": "objects/record.caa.html",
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
    "id": "99a882709ec4cb8a929ae8d10408f6f3e9a14a6c7f9df7f51b0d477fbb42f883",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-caa.md",
    "fileSha256": "0156fd2b2d41db37bfb2e554cf3899ef4369d22e4b9e6c3076cf8eba5d31bbe4",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 35972,
      "bodyEndByte": 36769,
      "bodyStartLine": 1370,
      "bodyEndLine": 1394,
      "containerStartLine": 1369,
      "containerEndLine": 1395
    },
    "bodySha256": "a2a37b1e9b6a250c46be0a9b2fcac996f34b4ee4cbe077f200d727f81a6d8ca1",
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
      "objectName": "record:caa",
      "modernReferenceSlug": "record-caa",
      "legacyObjectPath": "objects/record.caa.html",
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
    "id": "317897e2985604c0620d05cd97ef8db182882b0a43094406da45259e6f20b422",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-cname.md",
    "fileSha256": "3018a255c15bec9443c19803b14fa08ff38762a6976b587065b69145e4982d20",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 32684,
      "bodyEndByte": 33172,
      "bodyStartLine": 1224,
      "bodyEndLine": 1234,
      "containerStartLine": 1223,
      "containerEndLine": 1235
    },
    "bodySha256": "66dea36efc25eb124c61ae2dfc1993e0d471cafae9396a21c366efb76601b467",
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
      "objectName": "record:cname",
      "modernReferenceSlug": "record-cname",
      "legacyObjectPath": "objects/record.cname.html",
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
    "id": "2b8caa118d3ec380c569bd4900d0d1241b6b593d99e0cfa1243fb1ab0ee8ab67",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-cname.md",
    "fileSha256": "3018a255c15bec9443c19803b14fa08ff38762a6976b587065b69145e4982d20",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 33309,
      "bodyEndByte": 33879,
      "bodyStartLine": 1240,
      "bodyEndLine": 1255,
      "containerStartLine": 1239,
      "containerEndLine": 1256
    },
    "bodySha256": "771530df97596ace2be7e5140a7a52f20e4c3fe237a9f1c41387cd7b56afc823",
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
      "objectName": "record:cname",
      "modernReferenceSlug": "record-cname",
      "legacyObjectPath": "objects/record.cname.html",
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
    "id": "14e88e7b6bed461eb740ccf292d025eb4c9cc0c70c6e4ecbb30625578f6338af",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-cname.md",
    "fileSha256": "3018a255c15bec9443c19803b14fa08ff38762a6976b587065b69145e4982d20",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 34024,
      "bodyEndByte": 34739,
      "bodyStartLine": 1261,
      "bodyEndLine": 1282,
      "containerStartLine": 1260,
      "containerEndLine": 1283
    },
    "bodySha256": "e8adec908ed4861125bb59b0e03351f2486f96e16e8021ba1eb072d42b0fd634",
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
      "objectName": "record:cname",
      "modernReferenceSlug": "record-cname",
      "legacyObjectPath": "objects/record.cname.html",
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
    "id": "00f6b81e4e469ccb50f9b8061f15aae685527994c8d2b6c0fe9f6e29fb981421",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-cname.md",
    "fileSha256": "3018a255c15bec9443c19803b14fa08ff38762a6976b587065b69145e4982d20",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 34900,
      "bodyEndByte": 35537,
      "bodyStartLine": 1288,
      "bodyEndLine": 1304,
      "containerStartLine": 1287,
      "containerEndLine": 1305
    },
    "bodySha256": "20b2483a6fed9f0b424139dec19c9b77d49d50d5287553f89794d2e6669433d5",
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
      "objectName": "record:cname",
      "modernReferenceSlug": "record-cname",
      "legacyObjectPath": "objects/record.cname.html",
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
    "id": "42997c50c72b357df425b6fb113e563e0e2e48262b5f40f5e4d89de39cf6a068",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-cname.md",
    "fileSha256": "3018a255c15bec9443c19803b14fa08ff38762a6976b587065b69145e4982d20",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 35666,
      "bodyEndByte": 37855,
      "bodyStartLine": 1310,
      "bodyEndLine": 1377,
      "containerStartLine": 1309,
      "containerEndLine": 1378
    },
    "bodySha256": "e92e706ee7e4b80fd228b84636629552856da24fbae0a08ba6f6f4586879bfa5",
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
      "objectName": "record:cname",
      "modernReferenceSlug": "record-cname",
      "legacyObjectPath": "objects/record.cname.html",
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
    "id": "3dad5645ff1de17dd12c9bcad8be2c81419e2299d5bf1cce4882a2042eaf651f",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-cname.md",
    "fileSha256": "3018a255c15bec9443c19803b14fa08ff38762a6976b587065b69145e4982d20",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 37992,
      "bodyEndByte": 38801,
      "bodyStartLine": 1383,
      "bodyEndLine": 1407,
      "containerStartLine": 1382,
      "containerEndLine": 1408
    },
    "bodySha256": "05ed5a077b58be7bb17cc3ad99e73f24d378036ce8b0eff5bbcf11b5c86f10d2",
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
      "objectName": "record:cname",
      "modernReferenceSlug": "record-cname",
      "legacyObjectPath": "objects/record.cname.html",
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
    "id": "99f2223b89e48b80afe898eb2ba97d5e2c0203e60655a3fcfe184bc0551d8b6a",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dhcid.md",
    "fileSha256": "6a5ca2cd8749e77f202dc041f34c644455ff1f6255cd45bb47c5230d5093d4b6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 15160,
      "bodyEndByte": 15636,
      "bodyStartLine": 539,
      "bodyEndLine": 549,
      "containerStartLine": 538,
      "containerEndLine": 550
    },
    "bodySha256": "004937cb7bb35d1e609582d6b5f4ee5525dde1ff0f39381fb8d61824953854b4",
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
      "objectName": "record:dhcid",
      "modernReferenceSlug": "record-dhcid",
      "legacyObjectPath": "objects/record.dhcid.html",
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
    "id": "7936994f841f00d2132dee11110ffc33bed0c7d1ad22de75319788fd21ecd7ea",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dhcid.md",
    "fileSha256": "6a5ca2cd8749e77f202dc041f34c644455ff1f6255cd45bb47c5230d5093d4b6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 15773,
      "bodyEndByte": 16331,
      "bodyStartLine": 555,
      "bodyEndLine": 570,
      "containerStartLine": 554,
      "containerEndLine": 571
    },
    "bodySha256": "6d914f9802387ac3a81bc4b06bd0e16d4179d26cbbfdb7d59571c3794111ae20",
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
      "objectName": "record:dhcid",
      "modernReferenceSlug": "record-dhcid",
      "legacyObjectPath": "objects/record.dhcid.html",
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
    "id": "2f97884e191fa1e85eb1fc54c41ee41fb4a1364e6290bb7a4fc79c38d8257f52",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dhcid.md",
    "fileSha256": "6a5ca2cd8749e77f202dc041f34c644455ff1f6255cd45bb47c5230d5093d4b6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 16476,
      "bodyEndByte": 17181,
      "bodyStartLine": 576,
      "bodyEndLine": 597,
      "containerStartLine": 575,
      "containerEndLine": 598
    },
    "bodySha256": "852ba6657bf1b09a2ed11445520baa98d4f21391ecc534d84d11ae76d76c729a",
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
      "objectName": "record:dhcid",
      "modernReferenceSlug": "record-dhcid",
      "legacyObjectPath": "objects/record.dhcid.html",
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
    "id": "0d2c2f5269a8b0df01022ab9c7685278009611d4f02c11c1a1048aa0a9f570c1",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dhcid.md",
    "fileSha256": "6a5ca2cd8749e77f202dc041f34c644455ff1f6255cd45bb47c5230d5093d4b6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 17342,
      "bodyEndByte": 17967,
      "bodyStartLine": 603,
      "bodyEndLine": 619,
      "containerStartLine": 602,
      "containerEndLine": 620
    },
    "bodySha256": "10e68617aa9637e04509f6197c931a24a7a3cf6813b9d7fca58c1fa3abab42ae",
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
      "objectName": "record:dhcid",
      "modernReferenceSlug": "record-dhcid",
      "legacyObjectPath": "objects/record.dhcid.html",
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
    "id": "fb3644325c18c9e87b3b414c6a905f1ebd43049eec5c30ea7e9b8d46b30f4803",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dhcid.md",
    "fileSha256": "6a5ca2cd8749e77f202dc041f34c644455ff1f6255cd45bb47c5230d5093d4b6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 18096,
      "bodyEndByte": 20272,
      "bodyStartLine": 625,
      "bodyEndLine": 692,
      "containerStartLine": 624,
      "containerEndLine": 693
    },
    "bodySha256": "409221ce160b6a9febe718db35a53c61656468181d3369966624fdd1ffcc2ed5",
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
      "objectName": "record:dhcid",
      "modernReferenceSlug": "record-dhcid",
      "legacyObjectPath": "objects/record.dhcid.html",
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
    "id": "5db44b4c8b55bc9872f924acb2acf4358f5e4c06bc91680e9dfebf49b466caca",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dhcid.md",
    "fileSha256": "6a5ca2cd8749e77f202dc041f34c644455ff1f6255cd45bb47c5230d5093d4b6",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 20409,
      "bodyEndByte": 21208,
      "bodyStartLine": 698,
      "bodyEndLine": 722,
      "containerStartLine": 697,
      "containerEndLine": 723
    },
    "bodySha256": "c5c24569eeaf682d859fda18cf8c3510a31e43af40d7e0adef69f9b91f8c2b08",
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
      "objectName": "record:dhcid",
      "modernReferenceSlug": "record-dhcid",
      "legacyObjectPath": "objects/record.dhcid.html",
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
    "id": "4bd378d6d890bf53bc43abcfd4638abf8f0672fd457e448c9e2607f91845b40c",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dname.md",
    "fileSha256": "be7be624b9cb3fe3c11bbee2874f60ace30fbeaf69314e4f61a2dec6e5f88a4a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 30861,
      "bodyEndByte": 31346,
      "bodyStartLine": 1171,
      "bodyEndLine": 1181,
      "containerStartLine": 1170,
      "containerEndLine": 1182
    },
    "bodySha256": "a3135f855fd79a43a0f33771c5badfd42de55f2d9ab9387e000f22c8349c7adc",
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
      "objectName": "record:dname",
      "modernReferenceSlug": "record-dname",
      "legacyObjectPath": "objects/record.dname.html",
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
    "id": "7ac77f48b31cbf6cb7588a764dae770b1548c3243bcde5e03431922473eba77c",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dname.md",
    "fileSha256": "be7be624b9cb3fe3c11bbee2874f60ace30fbeaf69314e4f61a2dec6e5f88a4a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 31483,
      "bodyEndByte": 32050,
      "bodyStartLine": 1187,
      "bodyEndLine": 1202,
      "containerStartLine": 1186,
      "containerEndLine": 1203
    },
    "bodySha256": "ce2003dc6f9b02a58d2aed90298adfd90e4b70812605bd82106ff0d79e97ed55",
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
      "objectName": "record:dname",
      "modernReferenceSlug": "record-dname",
      "legacyObjectPath": "objects/record.dname.html",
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
    "id": "f1e2d90646c68ec824dd940a91720c1cb63b355c2b6f0fee4f17fbd9e4ba47cb",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dname.md",
    "fileSha256": "be7be624b9cb3fe3c11bbee2874f60ace30fbeaf69314e4f61a2dec6e5f88a4a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 32195,
      "bodyEndByte": 32907,
      "bodyStartLine": 1208,
      "bodyEndLine": 1229,
      "containerStartLine": 1207,
      "containerEndLine": 1230
    },
    "bodySha256": "893f70c3e197e014f3df2a272a7dbd908c03accf999a8986701e0ab219961c0b",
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
      "objectName": "record:dname",
      "modernReferenceSlug": "record-dname",
      "legacyObjectPath": "objects/record.dname.html",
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
    "id": "7f78a85b0052f2832b22158a9ead56beb4c28ea2b94b3e9996eb1a0777c6b122",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dname.md",
    "fileSha256": "be7be624b9cb3fe3c11bbee2874f60ace30fbeaf69314e4f61a2dec6e5f88a4a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 33068,
      "bodyEndByte": 33702,
      "bodyStartLine": 1235,
      "bodyEndLine": 1251,
      "containerStartLine": 1234,
      "containerEndLine": 1252
    },
    "bodySha256": "b64076daae20b6b0801581d6accc765f88d3f8f5f60f4891af22058438199189",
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
      "objectName": "record:dname",
      "modernReferenceSlug": "record-dname",
      "legacyObjectPath": "objects/record.dname.html",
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
    "id": "7797e70344d8d4d58eee9116de46a7bfe8612d994398bb7199b3594ee3625684",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dname.md",
    "fileSha256": "be7be624b9cb3fe3c11bbee2874f60ace30fbeaf69314e4f61a2dec6e5f88a4a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 33831,
      "bodyEndByte": 36017,
      "bodyStartLine": 1257,
      "bodyEndLine": 1324,
      "containerStartLine": 1256,
      "containerEndLine": 1325
    },
    "bodySha256": "8c9e2cd40013d16603528cbcfba1da3825a88766501c62525d4fdc08778356fd",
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
      "objectName": "record:dname",
      "modernReferenceSlug": "record-dname",
      "legacyObjectPath": "objects/record.dname.html",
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
    "id": "8ed8485b2934664e11ad2ac0b04c5cd7dd829d2b8f79938c6f8a097af5a658e5",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dname.md",
    "fileSha256": "be7be624b9cb3fe3c11bbee2874f60ace30fbeaf69314e4f61a2dec6e5f88a4a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 36154,
      "bodyEndByte": 36960,
      "bodyStartLine": 1330,
      "bodyEndLine": 1354,
      "containerStartLine": 1329,
      "containerEndLine": 1355
    },
    "bodySha256": "f2c98bf319b64054238e37274fa2e06601b93116772e2d820eebca2c5d40071c",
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
      "objectName": "record:dname",
      "modernReferenceSlug": "record-dname",
      "legacyObjectPath": "objects/record.dname.html",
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
    "id": "5dc3e73fe722be36c8836a30af3c6a45dd582f45b8f1f0bcd96c547a0b4f400b",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dnskey.md",
    "fileSha256": "e9a6f659455e607da36ed4ce472c3cd2d0d2906fdddb5f62933552da20d271cf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 21889,
      "bodyEndByte": 22366,
      "bodyStartLine": 810,
      "bodyEndLine": 820,
      "containerStartLine": 809,
      "containerEndLine": 821
    },
    "bodySha256": "9e013a2edb3f42ee67af736935035cc912d486c9b24730901546ad487b60fb24",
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
      "objectName": "record:dnskey",
      "modernReferenceSlug": "record-dnskey",
      "legacyObjectPath": "objects/record.dnskey.html",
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
    "id": "6fe17f969a68e4f9e6645c22d618749ee6395caf8e853d8ba7cfda9d4699a840",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dnskey.md",
    "fileSha256": "e9a6f659455e607da36ed4ce472c3cd2d0d2906fdddb5f62933552da20d271cf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 22503,
      "bodyEndByte": 23062,
      "bodyStartLine": 826,
      "bodyEndLine": 841,
      "containerStartLine": 825,
      "containerEndLine": 842
    },
    "bodySha256": "57d637a97616473b661ea59c6e3bb5124636ff8f464a7177985129573b78b51e",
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
      "objectName": "record:dnskey",
      "modernReferenceSlug": "record-dnskey",
      "legacyObjectPath": "objects/record.dnskey.html",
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
    "id": "98b5dbfc294cfd22bace38d124667db375b5f99aad9b0915e1297987876181f9",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dnskey.md",
    "fileSha256": "e9a6f659455e607da36ed4ce472c3cd2d0d2906fdddb5f62933552da20d271cf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 23207,
      "bodyEndByte": 23913,
      "bodyStartLine": 847,
      "bodyEndLine": 868,
      "containerStartLine": 846,
      "containerEndLine": 869
    },
    "bodySha256": "951c0b1292778172cd4d8173db6330f3835a1fd5fb438299a6364d408ef357a8",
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
      "objectName": "record:dnskey",
      "modernReferenceSlug": "record-dnskey",
      "legacyObjectPath": "objects/record.dnskey.html",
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
    "id": "dd7f28dbc7514ce3c06db66422b5f74e07b29cb4c2f92b048d67dd8de8da3747",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dnskey.md",
    "fileSha256": "e9a6f659455e607da36ed4ce472c3cd2d0d2906fdddb5f62933552da20d271cf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 24074,
      "bodyEndByte": 24700,
      "bodyStartLine": 874,
      "bodyEndLine": 890,
      "containerStartLine": 873,
      "containerEndLine": 891
    },
    "bodySha256": "fdfab1d7e9cc4bc7121b18d1aca65de346725cd324961a68a82af3f4852b19a8",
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
      "objectName": "record:dnskey",
      "modernReferenceSlug": "record-dnskey",
      "legacyObjectPath": "objects/record.dnskey.html",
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
    "id": "d34f01e75190435d0529cf4e2260b1de6d0381d433048d8bebe18f01e26742ea",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dnskey.md",
    "fileSha256": "e9a6f659455e607da36ed4ce472c3cd2d0d2906fdddb5f62933552da20d271cf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 24829,
      "bodyEndByte": 27006,
      "bodyStartLine": 896,
      "bodyEndLine": 963,
      "containerStartLine": 895,
      "containerEndLine": 964
    },
    "bodySha256": "7d74c398e4bbf0878d95c9a9683331f67dd508cd984f71ebb31771e6519c39ed",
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
      "objectName": "record:dnskey",
      "modernReferenceSlug": "record-dnskey",
      "legacyObjectPath": "objects/record.dnskey.html",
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
    "id": "11b2e5d90c86c54abba8924f5c1fa4ab4a0b4db69f8260a1fb096aa3353aa843",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dnskey.md",
    "fileSha256": "e9a6f659455e607da36ed4ce472c3cd2d0d2906fdddb5f62933552da20d271cf",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 27143,
      "bodyEndByte": 27943,
      "bodyStartLine": 969,
      "bodyEndLine": 993,
      "containerStartLine": 968,
      "containerEndLine": 994
    },
    "bodySha256": "458ba8a878ff18bafb7ce2bddb22bb4fa5b573c2b611c0ab4673b6742b17749b",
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
      "objectName": "record:dnskey",
      "modernReferenceSlug": "record-dnskey",
      "legacyObjectPath": "objects/record.dnskey.html",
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
    "id": "aa1bc9533d96ec80ad074df49684093bd840272e0faf102b5c32468290e74978",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ds.md",
    "fileSha256": "df038aa418e987e5f2ab0618f2dde872df6142d9c55c81fb1b8fb6a10bac1e59",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 22878,
      "bodyEndByte": 23351,
      "bodyStartLine": 840,
      "bodyEndLine": 850,
      "containerStartLine": 839,
      "containerEndLine": 851
    },
    "bodySha256": "507ce3ee7f6e9fbc3c3d3f153776d7c24da5da4c6a9d16c6b5219a23c59a3e52",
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
      "objectName": "record:ds",
      "modernReferenceSlug": "record-ds",
      "legacyObjectPath": "objects/record.ds.html",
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
    "id": "5aa4c7ea571fa5edbc77c1f50e50b4f9a4aed86f7943c0f9800c49ba0ee2391e",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ds.md",
    "fileSha256": "df038aa418e987e5f2ab0618f2dde872df6142d9c55c81fb1b8fb6a10bac1e59",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 23488,
      "bodyEndByte": 24043,
      "bodyStartLine": 856,
      "bodyEndLine": 871,
      "containerStartLine": 855,
      "containerEndLine": 872
    },
    "bodySha256": "7cc7f9ecb255e9a103645b00e2aade4db7922eae4703b8f5a4f10202438c2b0e",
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
      "objectName": "record:ds",
      "modernReferenceSlug": "record-ds",
      "legacyObjectPath": "objects/record.ds.html",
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
    "id": "b7cf59f7573be8f6085a1b8f001d7756f8c43c0a9e4ceb3859412c540f323e64",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ds.md",
    "fileSha256": "df038aa418e987e5f2ab0618f2dde872df6142d9c55c81fb1b8fb6a10bac1e59",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 24188,
      "bodyEndByte": 24890,
      "bodyStartLine": 877,
      "bodyEndLine": 898,
      "containerStartLine": 876,
      "containerEndLine": 899
    },
    "bodySha256": "1a47f4c190b6057403a6b67c0a50505d98e3f62798934efdd35a19b3eb1e7b95",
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
      "objectName": "record:ds",
      "modernReferenceSlug": "record-ds",
      "legacyObjectPath": "objects/record.ds.html",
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
    "id": "87e7e3b8ad0586a3946ff4ba2adbccf81fa5097959fe5608d36020c7de1dd8cd",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ds.md",
    "fileSha256": "df038aa418e987e5f2ab0618f2dde872df6142d9c55c81fb1b8fb6a10bac1e59",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 25051,
      "bodyEndByte": 25673,
      "bodyStartLine": 904,
      "bodyEndLine": 920,
      "containerStartLine": 903,
      "containerEndLine": 921
    },
    "bodySha256": "a3c005733e2ccb274f517a4e6ef4fbab7c33d59420ce2c6df306e1773a40e7d5",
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
      "objectName": "record:ds",
      "modernReferenceSlug": "record-ds",
      "legacyObjectPath": "objects/record.ds.html",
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
    "id": "ed5ec37fc2d1f13658275b872fa6e9872d347fbf87f17a5f95c74bdc3ec85484",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ds.md",
    "fileSha256": "df038aa418e987e5f2ab0618f2dde872df6142d9c55c81fb1b8fb6a10bac1e59",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 25802,
      "bodyEndByte": 27975,
      "bodyStartLine": 926,
      "bodyEndLine": 993,
      "containerStartLine": 925,
      "containerEndLine": 994
    },
    "bodySha256": "d1e23a3c40f342d6012490867b3183f96e8e8efadeaa1f059f2a5bd6a4405c34",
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
      "objectName": "record:ds",
      "modernReferenceSlug": "record-ds",
      "legacyObjectPath": "objects/record.ds.html",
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
    "id": "72fe8320560d511145b17d3b35bd038df9ecf7a3bc85898175a69d15a6b2413d",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ds.md",
    "fileSha256": "df038aa418e987e5f2ab0618f2dde872df6142d9c55c81fb1b8fb6a10bac1e59",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 28112,
      "bodyEndByte": 28908,
      "bodyStartLine": 999,
      "bodyEndLine": 1023,
      "containerStartLine": 998,
      "containerEndLine": 1024
    },
    "bodySha256": "4bee411dcdb8d84834d713a4b1a1f065ec32908255f0fa24df7138f0ce1bb0af",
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
      "objectName": "record:ds",
      "modernReferenceSlug": "record-ds",
      "legacyObjectPath": "objects/record.ds.html",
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
    "id": "90f0db68edd0f6af0a7915f661c91b0e06db05d01daa08cc0af072344b7e63e7",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dtclbdn.md",
    "fileSha256": "a77d37b09516e799127e7c693eb47cdfd0547a57c6f2324c8a098fc9fe4dd920",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 16449,
      "bodyEndByte": 16944,
      "bodyStartLine": 558,
      "bodyEndLine": 568,
      "containerStartLine": 557,
      "containerEndLine": 569
    },
    "bodySha256": "1a12dde79545612be54aa13fde4690ee23d199a355f9c6f509ce3a7f54f736e1",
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
      "objectName": "record:dtclbdn",
      "modernReferenceSlug": "record-dtclbdn",
      "legacyObjectPath": "objects/record.dtclbdn.html",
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
    "id": "2839da3dc9c46718975413d04f0979f2f33ead00f087f188a0d9ddad3ffb1284",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dtclbdn.md",
    "fileSha256": "a77d37b09516e799127e7c693eb47cdfd0547a57c6f2324c8a098fc9fe4dd920",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 17081,
      "bodyEndByte": 17658,
      "bodyStartLine": 574,
      "bodyEndLine": 589,
      "containerStartLine": 573,
      "containerEndLine": 590
    },
    "bodySha256": "eb0eefad8bdc21d30f4c31a1f460d5d3b259ec6575d496db1c959b51754bc74b",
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
      "objectName": "record:dtclbdn",
      "modernReferenceSlug": "record-dtclbdn",
      "legacyObjectPath": "objects/record.dtclbdn.html",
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
    "id": "3f3f8ac26c9283e86e117e45a26ef5118dd200335cfa3cb970be8962b0bbf055",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dtclbdn.md",
    "fileSha256": "a77d37b09516e799127e7c693eb47cdfd0547a57c6f2324c8a098fc9fe4dd920",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 17803,
      "bodyEndByte": 18523,
      "bodyStartLine": 595,
      "bodyEndLine": 616,
      "containerStartLine": 594,
      "containerEndLine": 617
    },
    "bodySha256": "aff0e8485a1e43265c1ca464352b1232f0017edaba15be356220b49b888e9c04",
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
      "objectName": "record:dtclbdn",
      "modernReferenceSlug": "record-dtclbdn",
      "legacyObjectPath": "objects/record.dtclbdn.html",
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
    "id": "c122d210063b6fc53acfc0c3c0d19202a7901e459379cb3afcc77ee00fd3a2d1",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dtclbdn.md",
    "fileSha256": "a77d37b09516e799127e7c693eb47cdfd0547a57c6f2324c8a098fc9fe4dd920",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 18684,
      "bodyEndByte": 19328,
      "bodyStartLine": 622,
      "bodyEndLine": 638,
      "containerStartLine": 621,
      "containerEndLine": 639
    },
    "bodySha256": "fa04662f85f6ba012426567a5052385927f1822e4251ca7e9ed8869627ec71af",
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
      "objectName": "record:dtclbdn",
      "modernReferenceSlug": "record-dtclbdn",
      "legacyObjectPath": "objects/record.dtclbdn.html",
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
    "id": "e73515dce1777dea9044d5f742995c6ec3c79bd79ce3cd8cb67ac944f7bb34be",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dtclbdn.md",
    "fileSha256": "a77d37b09516e799127e7c693eb47cdfd0547a57c6f2324c8a098fc9fe4dd920",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 19457,
      "bodyEndByte": 21654,
      "bodyStartLine": 644,
      "bodyEndLine": 711,
      "containerStartLine": 643,
      "containerEndLine": 712
    },
    "bodySha256": "b81d721177d8919537676a690066a9adc6b3ff1f1af4525cad76a3d4b8d1c400",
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
      "objectName": "record:dtclbdn",
      "modernReferenceSlug": "record-dtclbdn",
      "legacyObjectPath": "objects/record.dtclbdn.html",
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
    "id": "a204f6ef806d918f654a356cdfe9ec0616180e655fa5ccf1d639b7f1f1f6052d",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-dtclbdn.md",
    "fileSha256": "a77d37b09516e799127e7c693eb47cdfd0547a57c6f2324c8a098fc9fe4dd920",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 21791,
      "bodyEndByte": 22605,
      "bodyStartLine": 717,
      "bodyEndLine": 741,
      "containerStartLine": 716,
      "containerEndLine": 742
    },
    "bodySha256": "96207a67ebdfe6d0432603d9f3d6451c3b05d83b781558ed189bf10b688fa69a",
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
      "objectName": "record:dtclbdn",
      "modernReferenceSlug": "record-dtclbdn",
      "legacyObjectPath": "objects/record.dtclbdn.html",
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
    "id": "339551de5d24e8089887c8c9ad2735d40ef88d3511207c9190c601fed25a111f",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv4addr.md",
    "fileSha256": "ed4a465b3c8a663c5976ca14242343efcd69a6ecef43f3553146045b0489ea4f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 195123,
      "bodyEndByte": 195638,
      "bodyStartLine": 6194,
      "bodyEndLine": 6204,
      "containerStartLine": 6193,
      "containerEndLine": 6205
    },
    "bodySha256": "d2ad466d742c69c0e5a837b7bf71b2fc838e59b5926843d752ace43fc7b9f451",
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
      "objectName": "record:host_ipv4addr",
      "modernReferenceSlug": "record-host-ipv4addr",
      "legacyObjectPath": "objects/record.host_ipv4addr.html",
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
    "id": "2229577f9f2108664870cf52bc9f2cce67c21aeb38c743f0f69b44e04e903d8a",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv4addr.md",
    "fileSha256": "ed4a465b3c8a663c5976ca14242343efcd69a6ecef43f3553146045b0489ea4f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 195775,
      "bodyEndByte": 196372,
      "bodyStartLine": 6210,
      "bodyEndLine": 6225,
      "containerStartLine": 6209,
      "containerEndLine": 6226
    },
    "bodySha256": "2717f6a2629a6abfa199fd258c1bdb556916b5e214cec14e08f69867f3dbf3a8",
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
      "objectName": "record:host_ipv4addr",
      "modernReferenceSlug": "record-host-ipv4addr",
      "legacyObjectPath": "objects/record.host_ipv4addr.html",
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
    "id": "317af87a3cd6b3edb1f2a94d35d4d51dcab48f76eabed616ff6027623d5e8042",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv4addr.md",
    "fileSha256": "ed4a465b3c8a663c5976ca14242343efcd69a6ecef43f3553146045b0489ea4f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 196517,
      "bodyEndByte": 197257,
      "bodyStartLine": 6231,
      "bodyEndLine": 6252,
      "containerStartLine": 6230,
      "containerEndLine": 6253
    },
    "bodySha256": "46a51e00c26dfcf8f48d951f9cd541e63b522f8b306b69b653e7fb880f478488",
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
      "objectName": "record:host_ipv4addr",
      "modernReferenceSlug": "record-host-ipv4addr",
      "legacyObjectPath": "objects/record.host_ipv4addr.html",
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
    "id": "88baf9b3018b9211c34a89d221378a2e73ae1bae5c1018ed5d610f11805e3e1a",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv4addr.md",
    "fileSha256": "ed4a465b3c8a663c5976ca14242343efcd69a6ecef43f3553146045b0489ea4f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 197418,
      "bodyEndByte": 198082,
      "bodyStartLine": 6258,
      "bodyEndLine": 6274,
      "containerStartLine": 6257,
      "containerEndLine": 6275
    },
    "bodySha256": "752a4ffb809f2a3a7660a74483abd3b311f297ebe823f35cc49f9eebb6743d91",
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
      "objectName": "record:host_ipv4addr",
      "modernReferenceSlug": "record-host-ipv4addr",
      "legacyObjectPath": "objects/record.host_ipv4addr.html",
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
    "id": "4d32ef39c25c24ff16d5258a4568d4b7ac2cf6c6526466b97c86a05877129145",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv4addr.md",
    "fileSha256": "ed4a465b3c8a663c5976ca14242343efcd69a6ecef43f3553146045b0489ea4f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 198211,
      "bodyEndByte": 200428,
      "bodyStartLine": 6280,
      "bodyEndLine": 6347,
      "containerStartLine": 6279,
      "containerEndLine": 6348
    },
    "bodySha256": "550e45e02052cb19e608f713830236588d919136b751a8c2d8cef1843379b55d",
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
      "objectName": "record:host_ipv4addr",
      "modernReferenceSlug": "record-host-ipv4addr",
      "legacyObjectPath": "objects/record.host_ipv4addr.html",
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
    "id": "3a55ef0cf3912faf14c8088d9665aca32387b0d98279034a0c08d4e38a379522",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv4addr.md",
    "fileSha256": "ed4a465b3c8a663c5976ca14242343efcd69a6ecef43f3553146045b0489ea4f",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 200565,
      "bodyEndByte": 201399,
      "bodyStartLine": 6353,
      "bodyEndLine": 6377,
      "containerStartLine": 6352,
      "containerEndLine": 6378
    },
    "bodySha256": "f38421b878b11a63ba45c946ba5dccab4dbd9dba3a32025b4fe30ccf2f56ae76",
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
      "objectName": "record:host_ipv4addr",
      "modernReferenceSlug": "record-host-ipv4addr",
      "legacyObjectPath": "objects/record.host_ipv4addr.html",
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
    "id": "4529f1c93c72a202fece5c990cf598643d85d70655fb6feb0b778eb3bed11603",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv6addr.md",
    "fileSha256": "aa77f9a74a63b7cad4f73566f7b5673b9e3a635a1f4f12a8267ead4e412cce1e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 194203,
      "bodyEndByte": 194719,
      "bodyStartLine": 6177,
      "bodyEndLine": 6187,
      "containerStartLine": 6176,
      "containerEndLine": 6188
    },
    "bodySha256": "8244edd80db337f986a86a8b3ce9d724409ed1fc38910d847f3f0e31e4128540",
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
      "objectName": "record:host_ipv6addr",
      "modernReferenceSlug": "record-host-ipv6addr",
      "legacyObjectPath": "objects/record.host_ipv6addr.html",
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
    "id": "62ff43523ad6c4803b771b84f191410ebe461de047c2ec14bac158882f1bbfa3",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv6addr.md",
    "fileSha256": "aa77f9a74a63b7cad4f73566f7b5673b9e3a635a1f4f12a8267ead4e412cce1e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 194856,
      "bodyEndByte": 195454,
      "bodyStartLine": 6193,
      "bodyEndLine": 6208,
      "containerStartLine": 6192,
      "containerEndLine": 6209
    },
    "bodySha256": "568f61cdaf88438664de9feeae317549af0f6c19e0988a1c1e606d2d7ddb8e8b",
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
      "objectName": "record:host_ipv6addr",
      "modernReferenceSlug": "record-host-ipv6addr",
      "legacyObjectPath": "objects/record.host_ipv6addr.html",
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
    "id": "b1323c852f6e3e1c52973e74428f2d46dbaa58ad87773b2847c0d691bca7e7f7",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv6addr.md",
    "fileSha256": "aa77f9a74a63b7cad4f73566f7b5673b9e3a635a1f4f12a8267ead4e412cce1e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 195599,
      "bodyEndByte": 196340,
      "bodyStartLine": 6214,
      "bodyEndLine": 6235,
      "containerStartLine": 6213,
      "containerEndLine": 6236
    },
    "bodySha256": "48234b575ef3ba92e1669ac9ed6993530bd917bc8b03b99bc83e74cf026da6ae",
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
      "objectName": "record:host_ipv6addr",
      "modernReferenceSlug": "record-host-ipv6addr",
      "legacyObjectPath": "objects/record.host_ipv6addr.html",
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
    "id": "c63518c19a61b7ce47a3341d331c141348db2c254a4e91f452abab78cc573c31",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv6addr.md",
    "fileSha256": "aa77f9a74a63b7cad4f73566f7b5673b9e3a635a1f4f12a8267ead4e412cce1e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 196501,
      "bodyEndByte": 197166,
      "bodyStartLine": 6241,
      "bodyEndLine": 6257,
      "containerStartLine": 6240,
      "containerEndLine": 6258
    },
    "bodySha256": "df53ca7889e84c2fcbf948e7bb4cd17c68fc024ead9aa7486657a514a15df9c2",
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
      "objectName": "record:host_ipv6addr",
      "modernReferenceSlug": "record-host-ipv6addr",
      "legacyObjectPath": "objects/record.host_ipv6addr.html",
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
    "id": "08c6783d525e17190e1ffee2aa2e1069c5aeb5d96364277127aa5d427516d1f7",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv6addr.md",
    "fileSha256": "aa77f9a74a63b7cad4f73566f7b5673b9e3a635a1f4f12a8267ead4e412cce1e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 197295,
      "bodyEndByte": 199513,
      "bodyStartLine": 6263,
      "bodyEndLine": 6330,
      "containerStartLine": 6262,
      "containerEndLine": 6331
    },
    "bodySha256": "104aed560472feec33a0b1bada0ffbb33395743ee2d2f3dc26cd3578d63a5255",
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
      "objectName": "record:host_ipv6addr",
      "modernReferenceSlug": "record-host-ipv6addr",
      "legacyObjectPath": "objects/record.host_ipv6addr.html",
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
    "id": "f941f58036a5a1cf8c4aab242a927fdbc183c729258e3b6193919e83601d252a",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host-ipv6addr.md",
    "fileSha256": "aa77f9a74a63b7cad4f73566f7b5673b9e3a635a1f4f12a8267ead4e412cce1e",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 199650,
      "bodyEndByte": 200485,
      "bodyStartLine": 6336,
      "bodyEndLine": 6360,
      "containerStartLine": 6335,
      "containerEndLine": 6361
    },
    "bodySha256": "6647871abeb4440ac7f1e8eb8c5f1e47228b515c39f04abbb5833c29625721e1",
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
      "objectName": "record:host_ipv6addr",
      "modernReferenceSlug": "record-host-ipv6addr",
      "legacyObjectPath": "objects/record.host_ipv6addr.html",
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
    "id": "c0b1a18a3551aa09cfd9a3be7d89510b1d519756e858e92399da3bb897edbda2",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host.md",
    "fileSha256": "1e705db96ee9f7db04ac1ce0ceac87f217180e77490a2f8f7113ec48bbc874d1",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 60733,
      "bodyEndByte": 61232,
      "bodyStartLine": 2290,
      "bodyEndLine": 2300,
      "containerStartLine": 2289,
      "containerEndLine": 2301
    },
    "bodySha256": "c6d9138d3412ccae742a40004eab3788e0405215769404b6bd21addc27282878",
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
      "objectName": "record:host",
      "modernReferenceSlug": "record-host",
      "legacyObjectPath": "objects/record.host.html",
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
    "id": "e8c35570c64e6d23b40611e9f4bc3465d6a5f2f4b3621e516eeb9c052173df9a",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host.md",
    "fileSha256": "1e705db96ee9f7db04ac1ce0ceac87f217180e77490a2f8f7113ec48bbc874d1",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 61369,
      "bodyEndByte": 61950,
      "bodyStartLine": 2306,
      "bodyEndLine": 2321,
      "containerStartLine": 2305,
      "containerEndLine": 2322
    },
    "bodySha256": "0fe3e94cc5a2ccc6f780df56cf48f0399d4174931d0af85fafdd06340b88891d",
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
      "objectName": "record:host",
      "modernReferenceSlug": "record-host",
      "legacyObjectPath": "objects/record.host.html",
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
    "id": "fa0638f4fa471e9c72e91a8e4a93545c7e3f666caeb6839212cfec29017dc055",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host.md",
    "fileSha256": "1e705db96ee9f7db04ac1ce0ceac87f217180e77490a2f8f7113ec48bbc874d1",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 62095,
      "bodyEndByte": 62819,
      "bodyStartLine": 2327,
      "bodyEndLine": 2348,
      "containerStartLine": 2326,
      "containerEndLine": 2349
    },
    "bodySha256": "b7c449758d781c35a1e6d29838f6fe6405d63466eaf7254a2605508655457eba",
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
      "objectName": "record:host",
      "modernReferenceSlug": "record-host",
      "legacyObjectPath": "objects/record.host.html",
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
    "id": "56afa5260b0e48d29eff5716e758bb164b4566c35b3e6f076ddba203753ae9ef",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host.md",
    "fileSha256": "1e705db96ee9f7db04ac1ce0ceac87f217180e77490a2f8f7113ec48bbc874d1",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 62980,
      "bodyEndByte": 63628,
      "bodyStartLine": 2354,
      "bodyEndLine": 2370,
      "containerStartLine": 2353,
      "containerEndLine": 2371
    },
    "bodySha256": "6a76666145bf757e5e6af199aef9152bfe63614620ebb68627d111e2089037fd",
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
      "objectName": "record:host",
      "modernReferenceSlug": "record-host",
      "legacyObjectPath": "objects/record.host.html",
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
    "id": "4b1e2ca1053ada93c450041f138e9ece1f3b42ee72ffa963a797e57d99d23e51",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host.md",
    "fileSha256": "1e705db96ee9f7db04ac1ce0ceac87f217180e77490a2f8f7113ec48bbc874d1",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 63757,
      "bodyEndByte": 65958,
      "bodyStartLine": 2376,
      "bodyEndLine": 2443,
      "containerStartLine": 2375,
      "containerEndLine": 2444
    },
    "bodySha256": "8f21b920d6e7f14cfe7d166b8421d3bca24cef19c484086c3075e409b4844f8b",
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
      "objectName": "record:host",
      "modernReferenceSlug": "record-host",
      "legacyObjectPath": "objects/record.host.html",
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
    "id": "12b2cb7abad025236e100dccfa73f0c22a9baaf991d17c9fed54f28d2ba6008e",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-host.md",
    "fileSha256": "1e705db96ee9f7db04ac1ce0ceac87f217180e77490a2f8f7113ec48bbc874d1",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 66095,
      "bodyEndByte": 66913,
      "bodyStartLine": 2449,
      "bodyEndLine": 2473,
      "containerStartLine": 2448,
      "containerEndLine": 2474
    },
    "bodySha256": "51918929a1e11287560dbbe3ed1f129b4073ddb1efca5e61e9e5e7634989768a",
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
      "objectName": "record:host",
      "modernReferenceSlug": "record-host",
      "legacyObjectPath": "objects/record.host.html",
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
    "id": "6b666b608e83ea1c2a07d3e07fadd3bc8af7436297ae584a232fc89c2c2303cb",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-https.md",
    "fileSha256": "a08425eadfeb3cefba595313fe978d9ec62e78a0054d75a997b82b9d0b2e5d5a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 31897,
      "bodyEndByte": 32398,
      "bodyStartLine": 1206,
      "bodyEndLine": 1216,
      "containerStartLine": 1205,
      "containerEndLine": 1217
    },
    "bodySha256": "4da7054bf4bbc11a616ff25b74efc9c4299dda4e579256d5d79adc68170e0ede",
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
      "objectName": "record:https",
      "modernReferenceSlug": "record-https",
      "legacyObjectPath": "objects/record.https.html",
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
    "id": "dc0b868f8075ea8780c0c6411f57bc4e67687707738e7aa567f0a0192070b9aa",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-https.md",
    "fileSha256": "a08425eadfeb3cefba595313fe978d9ec62e78a0054d75a997b82b9d0b2e5d5a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 32535,
      "bodyEndByte": 33118,
      "bodyStartLine": 1222,
      "bodyEndLine": 1237,
      "containerStartLine": 1221,
      "containerEndLine": 1238
    },
    "bodySha256": "e70712f5be77e237368fb7acdbd65a824e9f46baa93b8a1e327784fd21fee310",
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
      "objectName": "record:https",
      "modernReferenceSlug": "record-https",
      "legacyObjectPath": "objects/record.https.html",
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
    "id": "baf1b4b7e7890447ab8aa57d0bc571b15e3fc5b91cb517c62603376cc3860114",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-https.md",
    "fileSha256": "a08425eadfeb3cefba595313fe978d9ec62e78a0054d75a997b82b9d0b2e5d5a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 33263,
      "bodyEndByte": 33989,
      "bodyStartLine": 1243,
      "bodyEndLine": 1264,
      "containerStartLine": 1242,
      "containerEndLine": 1265
    },
    "bodySha256": "742704e3ae22bb52d4f3a42b2e09513a8ee4ab306ed7965554b2d1461b8a79fa",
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
      "objectName": "record:https",
      "modernReferenceSlug": "record-https",
      "legacyObjectPath": "objects/record.https.html",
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
    "id": "02e02b70268bf6dcc05e3560c78e44d453a2817375b85313886d76c3ae53e4bb",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-https.md",
    "fileSha256": "a08425eadfeb3cefba595313fe978d9ec62e78a0054d75a997b82b9d0b2e5d5a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 34150,
      "bodyEndByte": 34800,
      "bodyStartLine": 1270,
      "bodyEndLine": 1286,
      "containerStartLine": 1269,
      "containerEndLine": 1287
    },
    "bodySha256": "7ecf54cbc6e6e9895f3c306264593674b46039d8f0be2925363096698b78d820",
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
      "objectName": "record:https",
      "modernReferenceSlug": "record-https",
      "legacyObjectPath": "objects/record.https.html",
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
    "id": "ca7c3c0fac9a2a31c9669aad3f5ff4768808b3a86ff3cd3457da905da5266ed4",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-https.md",
    "fileSha256": "a08425eadfeb3cefba595313fe978d9ec62e78a0054d75a997b82b9d0b2e5d5a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 34929,
      "bodyEndByte": 37132,
      "bodyStartLine": 1292,
      "bodyEndLine": 1359,
      "containerStartLine": 1291,
      "containerEndLine": 1360
    },
    "bodySha256": "39db33c2eb05689a34dedcaa418b626a14d33f21b1c53a2970a004efa969348e",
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
      "objectName": "record:https",
      "modernReferenceSlug": "record-https",
      "legacyObjectPath": "objects/record.https.html",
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
    "id": "94c8cbde6bf73156b21eb65170c7bd72406a7d7d172ff084dc58169af3527d48",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-https.md",
    "fileSha256": "a08425eadfeb3cefba595313fe978d9ec62e78a0054d75a997b82b9d0b2e5d5a",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 37269,
      "bodyEndByte": 38089,
      "bodyStartLine": 1365,
      "bodyEndLine": 1389,
      "containerStartLine": 1364,
      "containerEndLine": 1390
    },
    "bodySha256": "753af03bd1bbf7233a25d623c5fb3dcae03b993bf9685a31a7cd9234dd2c5026",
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
      "objectName": "record:https",
      "modernReferenceSlug": "record-https",
      "legacyObjectPath": "objects/record.https.html",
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
    "id": "25706df0eba6ea2f9f6a447117c6df55551b6e4e6ef9ee12eb01f8d6d1d68c33",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-mx.md",
    "fileSha256": "ca5d9bc8d92b602c19e2761dde70ed95a77b01852c86503b55b08d18abbea712",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 34107,
      "bodyEndByte": 34610,
      "bodyStartLine": 1288,
      "bodyEndLine": 1298,
      "containerStartLine": 1287,
      "containerEndLine": 1299
    },
    "bodySha256": "b85bccc565e590fc41e9ebda79e6757c801b44b8bebbb3e8b28d66e4ca31e632",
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
      "objectName": "record:mx",
      "modernReferenceSlug": "record-mx",
      "legacyObjectPath": "objects/record.mx.html",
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
    "id": "d58540fc4af816c6f745cf036fe4ad404d85dcfafe1b0f193e0fa66e55bceb21",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-mx.md",
    "fileSha256": "ca5d9bc8d92b602c19e2761dde70ed95a77b01852c86503b55b08d18abbea712",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 34747,
      "bodyEndByte": 35332,
      "bodyStartLine": 1304,
      "bodyEndLine": 1319,
      "containerStartLine": 1303,
      "containerEndLine": 1320
    },
    "bodySha256": "6b173deeabc93465815c4cd5bb6cf3040908b7d0dce6024ed71d2c56a741c322",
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
      "objectName": "record:mx",
      "modernReferenceSlug": "record-mx",
      "legacyObjectPath": "objects/record.mx.html",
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
    "id": "02138f0af19c3bd5ee4a8faca6d30b381a9988a4b21435f509297ffdadde9028",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-mx.md",
    "fileSha256": "ca5d9bc8d92b602c19e2761dde70ed95a77b01852c86503b55b08d18abbea712",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 35477,
      "bodyEndByte": 36205,
      "bodyStartLine": 1325,
      "bodyEndLine": 1346,
      "containerStartLine": 1324,
      "containerEndLine": 1347
    },
    "bodySha256": "b6584e7f9f48bb8933b308bbdf40701b3c3852f493f594d6c8eb9932c206752e",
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
      "objectName": "record:mx",
      "modernReferenceSlug": "record-mx",
      "legacyObjectPath": "objects/record.mx.html",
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
    "id": "28758b19da303d542568b65731634c5df944b93f247738cdd9bc2e9adc6ff8ab",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-mx.md",
    "fileSha256": "ca5d9bc8d92b602c19e2761dde70ed95a77b01852c86503b55b08d18abbea712",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 36366,
      "bodyEndByte": 37018,
      "bodyStartLine": 1352,
      "bodyEndLine": 1368,
      "containerStartLine": 1351,
      "containerEndLine": 1369
    },
    "bodySha256": "c23e03adea13e9e78ea07ff286c04fc5621c430777d99ead0abc92b996fef3dc",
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
      "objectName": "record:mx",
      "modernReferenceSlug": "record-mx",
      "legacyObjectPath": "objects/record.mx.html",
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
    "id": "57a720272d846f44755f79cc50ddb9bb39ea88002c5f966a3a80e04b7e35ba12",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-mx.md",
    "fileSha256": "ca5d9bc8d92b602c19e2761dde70ed95a77b01852c86503b55b08d18abbea712",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 37147,
      "bodyEndByte": 39352,
      "bodyStartLine": 1374,
      "bodyEndLine": 1441,
      "containerStartLine": 1373,
      "containerEndLine": 1442
    },
    "bodySha256": "ec6903d066c994f76ab5410e2cd3a07e7535dc5128726883590e76fbc2ec7439",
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
      "objectName": "record:mx",
      "modernReferenceSlug": "record-mx",
      "legacyObjectPath": "objects/record.mx.html",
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
    "id": "c83733480a3082d5075fae1a6f4496934d7ba435c2374e0fa857bcbc85f2d11f",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-mx.md",
    "fileSha256": "ca5d9bc8d92b602c19e2761dde70ed95a77b01852c86503b55b08d18abbea712",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 39489,
      "bodyEndByte": 40311,
      "bodyStartLine": 1447,
      "bodyEndLine": 1471,
      "containerStartLine": 1446,
      "containerEndLine": 1472
    },
    "bodySha256": "591e441af9f968ae6ecfa913dd02c966198bcca018bd48bd9f1059e28d79dcdd",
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
      "objectName": "record:mx",
      "modernReferenceSlug": "record-mx",
      "legacyObjectPath": "objects/record.mx.html",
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
    "id": "71757d01ef2b62b9941228a254a07c0842ccd3d93e7777c28be8dabbde66796a",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-naptr.md",
    "fileSha256": "a0f97ecbac474976f9c01bac0f21801cfaa817c52f7242d72a5ca18e1913eacc",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 38227,
      "bodyEndByte": 38726,
      "bodyStartLine": 1460,
      "bodyEndLine": 1470,
      "containerStartLine": 1459,
      "containerEndLine": 1471
    },
    "bodySha256": "be86c63b31024fbddea24db780f499320aa853a61891daee94dff1af50727faa",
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
      "objectName": "record:naptr",
      "modernReferenceSlug": "record-naptr",
      "legacyObjectPath": "objects/record.naptr.html",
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
    "id": "efc804ec58a605d51fbcfc80f9504ccd810015e6c687072461420cfb4f6a8d9d",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-naptr.md",
    "fileSha256": "a0f97ecbac474976f9c01bac0f21801cfaa817c52f7242d72a5ca18e1913eacc",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 38863,
      "bodyEndByte": 39444,
      "bodyStartLine": 1476,
      "bodyEndLine": 1491,
      "containerStartLine": 1475,
      "containerEndLine": 1492
    },
    "bodySha256": "febcf8ac16c2ead48faa2e56e3b5c7b9247d2ec17ebfa4ef2744cdddce53c960",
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
      "objectName": "record:naptr",
      "modernReferenceSlug": "record-naptr",
      "legacyObjectPath": "objects/record.naptr.html",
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
    "id": "fab607899988076f3c3d3c6f91250425f234c8249014a7cfd42a7c29d6cd4fc4",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-naptr.md",
    "fileSha256": "a0f97ecbac474976f9c01bac0f21801cfaa817c52f7242d72a5ca18e1913eacc",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 39589,
      "bodyEndByte": 40313,
      "bodyStartLine": 1497,
      "bodyEndLine": 1518,
      "containerStartLine": 1496,
      "containerEndLine": 1519
    },
    "bodySha256": "fb94d5b8dc54ea93443b8c999004f7fac37a8d2b6619c910028ecfcea6f7d3ea",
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
      "objectName": "record:naptr",
      "modernReferenceSlug": "record-naptr",
      "legacyObjectPath": "objects/record.naptr.html",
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
    "id": "fb80ff6b1aa607b09c001f393baa5789df6c608bb84c2e2055126c39b67cd92a",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-naptr.md",
    "fileSha256": "a0f97ecbac474976f9c01bac0f21801cfaa817c52f7242d72a5ca18e1913eacc",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 40474,
      "bodyEndByte": 41122,
      "bodyStartLine": 1524,
      "bodyEndLine": 1540,
      "containerStartLine": 1523,
      "containerEndLine": 1541
    },
    "bodySha256": "cf8bbdb2f8afcf026bf21493de4f5d5876e94153c4410d6a3503e0a3d00f8d94",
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
      "objectName": "record:naptr",
      "modernReferenceSlug": "record-naptr",
      "legacyObjectPath": "objects/record.naptr.html",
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
    "id": "d938ec94ee8ff66843739c1e26cd675b68c4d1e74d8dbc2924d9a8401641f1c6",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-naptr.md",
    "fileSha256": "a0f97ecbac474976f9c01bac0f21801cfaa817c52f7242d72a5ca18e1913eacc",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 41251,
      "bodyEndByte": 43452,
      "bodyStartLine": 1546,
      "bodyEndLine": 1613,
      "containerStartLine": 1545,
      "containerEndLine": 1614
    },
    "bodySha256": "d1d534e6318af9ab17c1a8af20c7ba965552167b47f01b689c110aa72c50b976",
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
      "objectName": "record:naptr",
      "modernReferenceSlug": "record-naptr",
      "legacyObjectPath": "objects/record.naptr.html",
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
    "id": "f6b699bc1954cb36237635b1677ec70267a05ec0fc9db776aceac0213582948c",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-naptr.md",
    "fileSha256": "a0f97ecbac474976f9c01bac0f21801cfaa817c52f7242d72a5ca18e1913eacc",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 43589,
      "bodyEndByte": 44407,
      "bodyStartLine": 1619,
      "bodyEndLine": 1643,
      "containerStartLine": 1618,
      "containerEndLine": 1644
    },
    "bodySha256": "b34ba69efdfb9544f2a0582f4368480d6ff28000cd2ec3836e0e07d05a56e323",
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
      "objectName": "record:naptr",
      "modernReferenceSlug": "record-naptr",
      "legacyObjectPath": "objects/record.naptr.html",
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
    "id": "e1d499c543043426edbfda1758c3a5e949203b738f65f0cd4e0a345c9bfda532",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ns.md",
    "fileSha256": "8cc46b0f0469fc9445a5ed5c22734344dc1783a3f78094a12c7e758d886da0fe",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 20631,
      "bodyEndByte": 21117,
      "bodyStartLine": 731,
      "bodyEndLine": 741,
      "containerStartLine": 730,
      "containerEndLine": 742
    },
    "bodySha256": "118da83686981a9a702534f602e0d5ee509f5180b98dbf33662e00795aa4a389",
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
      "objectName": "record:ns",
      "modernReferenceSlug": "record-ns",
      "legacyObjectPath": "objects/record.ns.html",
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
    "id": "e4972d1881c09035e9c55df33028487c8bef5de54fc9519660d7ee2261965048",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ns.md",
    "fileSha256": "8cc46b0f0469fc9445a5ed5c22734344dc1783a3f78094a12c7e758d886da0fe",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 21254,
      "bodyEndByte": 21822,
      "bodyStartLine": 747,
      "bodyEndLine": 762,
      "containerStartLine": 746,
      "containerEndLine": 763
    },
    "bodySha256": "f18619b2ac53622f3244d571b8dbd557ba2bedd233ea74404acf38a4310b2a4b",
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
      "objectName": "record:ns",
      "modernReferenceSlug": "record-ns",
      "legacyObjectPath": "objects/record.ns.html",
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
    "id": "f3e893c63eaa1fd9c041a1735f1589e07aee91d7afa301999fb49e9264e134f7",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ns.md",
    "fileSha256": "8cc46b0f0469fc9445a5ed5c22734344dc1783a3f78094a12c7e758d886da0fe",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 21967,
      "bodyEndByte": 22680,
      "bodyStartLine": 768,
      "bodyEndLine": 789,
      "containerStartLine": 767,
      "containerEndLine": 790
    },
    "bodySha256": "3a386082da75ee4b50fca6a3376984d79489f6384e7ce808590a1a7be25a6ec4",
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
      "objectName": "record:ns",
      "modernReferenceSlug": "record-ns",
      "legacyObjectPath": "objects/record.ns.html",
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
    "id": "256ae958314e1e6a72a1f8e625d6c46d69d837c5d3aadfd6a8414938df3a7d90",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ns.md",
    "fileSha256": "8cc46b0f0469fc9445a5ed5c22734344dc1783a3f78094a12c7e758d886da0fe",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 22841,
      "bodyEndByte": 23476,
      "bodyStartLine": 795,
      "bodyEndLine": 811,
      "containerStartLine": 794,
      "containerEndLine": 812
    },
    "bodySha256": "b03b72a429181d528117671ca5166022fc79f51d087258b3ef62f461cfd2fb9b",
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
      "objectName": "record:ns",
      "modernReferenceSlug": "record-ns",
      "legacyObjectPath": "objects/record.ns.html",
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
    "id": "753422ad8f76d00064c21018e2ac9da43126e9d5f9f6b858a8fd634a05e2565d",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ns.md",
    "fileSha256": "8cc46b0f0469fc9445a5ed5c22734344dc1783a3f78094a12c7e758d886da0fe",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 23605,
      "bodyEndByte": 25792,
      "bodyStartLine": 817,
      "bodyEndLine": 884,
      "containerStartLine": 816,
      "containerEndLine": 885
    },
    "bodySha256": "123aff3abb0e6851a895d099f332ac3677496f92473ed3b9576de6d22a141351",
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
      "objectName": "record:ns",
      "modernReferenceSlug": "record-ns",
      "legacyObjectPath": "objects/record.ns.html",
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
    "id": "2fb60e3b55ce5f790999fb2e8ea8d8976fc2c8e27c10ccc6a644b2ff149b6703",
    "sourcePopulation": "markdown",
    "sourcePath": "new/src/content/reference/objects/record-ns.md",
    "fileSha256": "8cc46b0f0469fc9445a5ed5c22734344dc1783a3f78094a12c7e758d886da0fe",
    "kind": "fence",
    "locators": {
      "bodyStartByte": 25929,
      "bodyEndByte": 26736,
      "bodyStartLine": 890,
      "bodyEndLine": 914,
      "containerStartLine": 889,
      "containerEndLine": 915
    },
    "bodySha256": "1d3baf659c8a25419815088aec79b46d95a0007f400e1da7737949fe69e72d86",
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
      "objectName": "record:ns",
      "modernReferenceSlug": "record-ns",
      "legacyObjectPath": "objects/record.ns.html",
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
