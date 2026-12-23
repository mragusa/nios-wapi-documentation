import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hash, validateVersion } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";
import { generate as generateReview, artifactPath as reviewPath } from "./review-modern-read-examples-batch2.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const scriptPath = "new/scripts/review-batch2-go-source-semantics.mjs";
export const artifactPath = "new/sources/batch2-go-source-semantics.json";
export const metadataPath = "new/src/data/objects.json";
export const indexPath = "new/sources/documentation-example-inventory.json";
const oldReviewPath = "new/sources/modern-read-example-review.json";
const sdkCapturePath = "new/sources/go-sdk-batch2-request-capture.json";
const insist = (ok, label) => { if (!ok) throw new Error(`Batch2 Go source review rejected: ${label}; renewed review required`); };
const same = (a, b) => serialize(a) === serialize(b);
const decode = bytes => new TextDecoder("utf-8", { fatal: true }).decode(bytes);
const lineAt = (bytes, offset) => bytes.subarray(0, offset).toString("utf8").split("\n").length;

export function verifyRange(bytes, pin, expected) {
  const l = pin.locators;
  insist(Number.isInteger(l.startByte) && Number.isInteger(l.endByte) &&
    l.startByte >= 0 && l.endByte > l.startByte && l.endByte <= bytes.length, "anchor/route byte locator");
  const selected = bytes.subarray(l.startByte, l.endByte);
  insist(hash(selected) === pin.sha256 && decode(selected) === expected &&
    lineAt(bytes, l.startByte) === l.startLine && lineAt(bytes, l.endByte) === l.endLine,
  "anchor/route hash, literal or line locator");
}

// This looks up a prior closed review, not an HTML parser or general classifier.
// Generation verifies every source binding before using any review basis.
export function fieldReviewBasis(record, name) {
  const pin = closedCatalog.find(p => same(p.record, record));
  const field = pin?.fields.find(f => f.name === name);
  return field
    ? { status: "exact-anchored-definition-presence", anchorID: field.anchorID,
      basis: "closed-reviewed-unique-dt-start-tag", readability: "unknown", type: "unknown" }
    : { status: "unknown", anchorID: null, basis: "no-closed-review-basis",
      readability: "unknown", type: "unknown" };
}

export function reviewSelection(index, review, metadata, pages, preservedPages, oldReview, sdkCapture) {
  insist(hash(serialize(review)) === inputPins.find(p => p.sourcePath === reviewPath).sha256,
    "closed source-form review metadata");
  insist(Array.isArray(index.records) && new Set(index.records.map(r => r.id)).size === index.records.length,
    "index unique IDs");
  const selected = review.records.filter(r => r.panelLanguage === "go");
  insist(review.records.length === 96 && selected.length === 16 &&
    same(selected.map(r => r.id), closedCatalog.map(p => p.record.id)), "exact Go selection");
  insist(closedCatalog.length === 16 && new Set(closedCatalog.map(p => p.record.id)).size === 16,
    "closed catalog population");
  insist(!selected.some(r => oldReview.records.some(old => old.id === r.id)), "original cohort overlap");
  const verified = [];
  for (const pin of closedCatalog) {
    const matches = index.records.filter(r => r.id === pin.record.id);
    insist(matches.length === 1 && same(matches[0], pin.record), "full indexed record binding");
    const r = matches[0], reviewed = selected.find(item => item.id === r.id);
    insist(reviewed && reviewed.bodySha256 === r.bodySha256 && reviewed.fileSha256 === r.fileSha256 &&
      same(reviewed.locators, r.locators) && same(reviewed.headingPath, r.headingPath) &&
      same(reviewed.sourceVersion, r.sourceVersion) && same(reviewed.explicitRequestVersions, r.explicitRequestVersions),
    "source-form metadata binding");
    const page = pages.get(r.sourcePath);
    insist(Buffer.isBuffer(page) && hash(page) === r.fileSha256, "modern page hash");
    const modern = decode(page), l = r.locators;
    const bodyBytes = page.subarray(l.bodyStartByte, l.bodyEndByte);
    insist(hash(bodyBytes) === r.bodySha256 &&
      lineAt(page, l.bodyStartByte) === l.bodyStartLine && lineAt(page, l.bodyEndByte) === l.bodyEndLine &&
      l.containerStartLine === l.bodyStartLine - 1 && l.containerEndLine === l.bodyEndLine + 1,
    "body hash or locators");
    const body = decode(bodyBytes);
    const canonical = metadata.filter(o => o.sourcePath === pin.canonical.sourcePath &&
      o.objectName === pin.canonical.objectName &&
      r.sourcePath === `new/src/content/reference/objects/${o.slug}.md`);
    insist(canonical.length === 1 && Object.entries(pin.canonical).every(([k, v]) => canonical[0][k] === v) &&
      r.objectContext.legacyObjectPath === pin.canonical.sourcePath &&
      r.objectContext.objectName === pin.canonical.objectName, "exact canonical metadata join");
    const constructor = `object := newWAPIObject("${pin.authored.objectType}", []string{${pin.authored.returnFields.map(f => JSON.stringify(f)).join(", ")}}, nil)`;
    insist(pin.authored.objectType === pin.canonical.objectName && body.split(constructor).length === 2 &&
      body.split('conn.GetObject(object, "", query, &result)').length === 2 &&
      body.includes('map[string]string{"_max_results": "25"}') &&
      body.includes('envDefault("WAPI_VERSION", "2.13.7")') &&
      same(pin.authored.returnFields, pin.fields.map(f => f.name)), "closed reviewed authored intent");
    const preserved = preservedPages.get(pin.preserved.sourcePath);
    insist(Buffer.isBuffer(preserved) && hash(preserved) === pin.preserved.sha256, "preserved page hash");
    const html = decode(preserved);
    validateVersion(html); // Only the preserved banner establishes this source version.
    for (const field of pin.fields) {
      const literal = `<dt class="sig sig-object wapi" id="${field.anchorID}">`;
      insist(field.anchorID === `${pin.canonical.objectName}.${field.name}` &&
        html.split(`id="${field.anchorID}"`).length === 2, "unique literal field ID");
      verifyRange(preserved, field, literal); // Start tag only; no nested-markup/readability inference.
    }
    const route = `| GET | \`https://<host>/wapi/v2.13.7/${pin.canonical.objectName}\` | Collection query. Returns matching objects; request body is not used. |`;
    insist(modern.split(route).length === 2, "modern collection GET route uniqueness");
    verifyRange(page, pin.modernRoute, route);
    verified.push({ pin, reviewed });
  }
  // Separate historical construction evidence is bound, never rerun or generalized.
  insist(sdkCapture.source.id === closedCatalog[0].record.id &&
    sdkCapture.source.bodySha256 === closedCatalog[0].record.bodySha256 &&
    sdkCapture.checkpoint === "CP-28-GO-SDK-CONSTRUCTION-02", "indirect SDK stage binding");
  return verified.map(({ pin, reviewed }) => ({
    id: pin.record.id, sourcePath: pin.record.sourcePath, fileSha256: pin.record.fileSha256,
    bodySha256: pin.record.bodySha256, locators: pin.record.locators,
    headingPath: pin.record.headingPath, authoredFenceLanguage: "go",
    canonical: pin.canonical, authoredIntent: pin.authored,
    objectIdentifier: { status: "exact-canonical-objectName-match",
      basis: "reviewed-literal-Go-objectType-and-exact-metadata-path/name-join" },
    returnFields: pin.fields.map(field => ({ name: field.name, ...fieldReviewBasis(pin.record, field.name),
      sourcePath: pin.preserved.sourcePath, fileSha256: pin.preserved.sha256,
      locators: field.locators, startTagSha256: field.sha256 })),
    collectionGET: { status: "documented-on-modern-page-only", locators: pin.modernRoute.locators,
      sha256: pin.modernRoute.sha256, preservedMethodProof: "not-assessed", liveAcceptance: "unknown" },
    modernSourceVersion: reviewed.sourceVersion,
    preservedSourceVersion: { value: "2.13.7", status: "verified-literal-banner",
      sourcePath: pin.preserved.sourcePath, sha256: pin.preserved.sha256 },
    explicitRequestVersions: reviewed.explicitRequestVersions,
    sdkVersionConfiguration: reviewed.sdkVersionConfiguration,
    indirectSDKStage: pin.record.id === sdkCapture.source.id
      ? { status: "separate-historical-single-candidate-stage", sourcePath: sdkCapturePath,
        candidateID: sdkCapture.source.id, creditToOtherCandidates: false }
      : { status: "not-established", sourcePath: null },
    independentStages: { fieldReadability: "unknown", fieldTypes: "unknown", authorization: "unknown",
      safety: "unknown", runtime: "unknown", wireEffects: "unknown", runnable: "not-established" },
  }));
}

export async function generate(repository = root, { read = fs.readFile } = {}) {
  const load = async relative => read(await safePath(repository, relative));
  const review = await generateReview(repository); // Pure existing full closed cohort revalidation.
  const reviewBytes = await load(reviewPath);
  insist(reviewBytes.equals(Buffer.from(serialize(review))), "stored source review byte drift");
  const inputs = [];
  for (const pin of inputPins) {
    const bytes = await load(pin.sourcePath);
    insist(hash(bytes) === pin.sha256, "closed helper/metadata/review input hash");
    inputs.push(pin);
  }
  const metadata = JSON.parse(await load(metadataPath)), index = JSON.parse(await load(indexPath));
  const pages = new Map(await Promise.all(closedCatalog.map(async p =>
    [p.record.sourcePath, await load(p.record.sourcePath)])));
  const preserved = new Map(await Promise.all(closedCatalog.map(async p =>
    [p.preserved.sourcePath, await load(p.preserved.sourcePath)])));
  const records = reviewSelection(index, review, metadata, pages, preserved,
    JSON.parse(await load(oldReviewPath)), JSON.parse(await load(sdkCapturePath)));
  return {
    schemaVersion: 1, checkpoint: "CP-22-GO-SOURCE-SEMANTICS-01",
    scope: "Metadata-only source-presence overlay on 16 existing batch2 stable IDs; no new source-review IDs or syntax/runtime promotion",
    inputs: { script: { sourcePath: scriptPath, sha256: hash(await load(scriptPath)) },
      closedInputs: inputs, index: { sourcePath: indexPath, binding: "full-selected-record-pins-only" } },
    stats: { candidates: records.length, authoredReturnFieldEntries: records.reduce((n, r) => n + r.returnFields.length, 0) },
    limitations: ["Full-body hash-pinned source review, not a Go parser or semantic analysis algorithm.",
      "Field evidence covers unique literal DT definition start tags only, not nested HTML, types, readability or authorization.",
      "Collection GET is documented on modern pages; no independent preserved-method or live acceptance proof is claimed.",
      "max_results=25 is authored intent, not an object-specific requirement.",
      "Modern unknown source-version, preserved 2.13.7 banner, SDK default/override and unknown effective wire version remain separate.",
      "Pass52 single-candidate SDK construction is indirect, historical and not credited to the other 15 candidates.",
      "No raw example bodies, diagnostics or header values are retained; no execution, parser, SDK, build or network operations."],
    records,
  };
}

async function main() {
  const mode = process.argv[2] ?? "--check";
  insist(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check");
  const result = Buffer.from(serialize(await generate()));
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, result, { mode: 0o600 });
  else insist((await fs.readFile(target)).equals(result), "artifact byte drift; no pin refresh");
  console.log(`${mode} ${artifactPath}: 16 existing Go IDs; 44 authored field definition anchors; source-presence only`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(() => { console.error("Batch2 Go source overlay failed: binding or artifact drift; no source bodies retained."); process.exitCode = 1; });

// Immutable metadata-only catalog follows. --write never rediscovers or refreshes pins.
export const inputPins = [
  {
    "sourcePath": "new/src/data/objects.json",
    "sha256": "bba21b646bde1ff9175b4fb1ed6cb5e064600f930cb4716aa41300b5ab7ae3f3"
  },
  {
    "sourcePath": "new/sources/modern-read-example-review-batch2.json",
    "sha256": "851ad7fc7a1fd1ac8716b168b16fa5bc2fa70ee9617516df9d5b50650bdd9d18"
  },
  {
    "sourcePath": "new/sources/modern-read-example-review.json",
    "sha256": "33e9141e63b1de17769b522672577c9e488d1a34ad6db8d5f8beb70130f6fba1"
  },
  {
    "sourcePath": "new/sources/go-sdk-batch2-request-capture.json",
    "sha256": "a1553bf182637c2dcc0026a3048451919485689341f634d64948c56960afe4a6"
  },
  {
    "sourcePath": "new/scripts/review-modern-read-examples-batch2.mjs",
    "sha256": "e9fe3a186d287cd8c45189ed592e56fe474e31d015bb6305b1e6d4d462139ed4"
  },
  {
    "sourcePath": "new/scripts/inventory-active-search.mjs",
    "sha256": "55a7ef00fde705b227c81fbf3603e3f0d5cd23bb4ad6bbaedaedb9a0e4d91a94"
  },
  {
    "sourcePath": "new/scripts/inventory-documentation-examples.mjs",
    "sha256": "fa3471c58809837ba8626f355df019285105c2247a3087c8e4aa50b69dcd4960"
  }
];
export const closedCatalog = [
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/ad_auth_service.html",
      "objectName": "ad_auth_service",
      "slug": "ad-auth-service"
    },
    "authored": {
      "objectType": "ad_auth_service",
      "returnFields": [
        "name"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/ad_auth_service.html",
      "sha256": "5355a56b97585f7f76ec69996b8688f20bdac96e42721695e7dbfcd6f44a05bd"
    },
    "fields": [
      {
        "name": "name",
        "anchorID": "ad_auth_service.name",
        "sha256": "5138eb79d0bddce021f2af2544460c92ddee8a20bf79298eefad4123b8eeec70",
        "locators": {
          "startByte": 8909,
          "endByte": 8967,
          "startLine": 184,
          "endLine": 184
        }
      }
    ],
    "modernRoute": {
      "sha256": "8f38fbcf9f77d57b8e9921ca4040f605ba56a6b34990deb742a3f1ca954669f7",
      "locators": {
        "startByte": 1081,
        "endByte": 1208,
        "startLine": 27,
        "endLine": 27
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/admingroup.html",
      "objectName": "admingroup",
      "slug": "admingroup"
    },
    "authored": {
      "objectType": "admingroup",
      "returnFields": [
        "comment",
        "name"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/admingroup.html",
      "sha256": "fbada326aa3a89eb39163a02e076dca2dc73e541d7c2cc81ebe94a3307938c1f"
    },
    "fields": [
      {
        "name": "comment",
        "anchorID": "admingroup.comment",
        "sha256": "17ba1e614480a62947a9e63fd78f3c9ff2a4cb9ac3535a6202cb3368affbb43f",
        "locators": {
          "startByte": 23275,
          "endByte": 23331,
          "startLine": 306,
          "endLine": 306
        }
      },
      {
        "name": "name",
        "anchorID": "admingroup.name",
        "sha256": "73592b8c3476105885a26343aa45b77fb1ac18c4f6f4da4ef178e87fb4d75261",
        "locators": {
          "startByte": 58952,
          "endByte": 59005,
          "startLine": 771,
          "endLine": 771
        }
      }
    ],
    "modernRoute": {
      "sha256": "0f32efba61a68f2215aa5634e692950e9703cef2073feadffcd78897b00a8730",
      "locators": {
        "startByte": 736,
        "endByte": 858,
        "startLine": 21,
        "endLine": 21
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/adminrole.html",
      "objectName": "adminrole",
      "slug": "adminrole"
    },
    "authored": {
      "objectType": "adminrole",
      "returnFields": [
        "comment",
        "name"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/adminrole.html",
      "sha256": "26c093aacf5e13dc7ea4334d034a37372094bcf793ddfedcc022b03278bb8f69"
    },
    "fields": [
      {
        "name": "comment",
        "anchorID": "adminrole.comment",
        "sha256": "131333b77c6e86940982a53cc2da34e87318f0296cd58f410ce6823419082a3c",
        "locators": {
          "startByte": 4753,
          "endByte": 4808,
          "startLine": 105,
          "endLine": 105
        }
      },
      {
        "name": "name",
        "anchorID": "adminrole.name",
        "sha256": "f4e4e3c918668356ba7aa11b2929cda71aa85e4f535dbde9d4e8c08f60595577",
        "locators": {
          "startByte": 7771,
          "endByte": 7823,
          "startLine": 160,
          "endLine": 160
        }
      }
    ],
    "modernRoute": {
      "sha256": "eb85bca373715dc916b9eea5602b357bf6933e24b4176940a74019e1ec71f432",
      "locators": {
        "startByte": 696,
        "endByte": 817,
        "startLine": 21,
        "endLine": 21
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/adminuser.html",
      "objectName": "adminuser",
      "slug": "adminuser"
    },
    "authored": {
      "objectType": "adminuser",
      "returnFields": [
        "admin_groups",
        "comment",
        "name"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/adminuser.html",
      "sha256": "c76d8289175f5c5fb9ec1a364ed175f8274306f7484357c5e8d549359a363844"
    },
    "fields": [
      {
        "name": "admin_groups",
        "anchorID": "adminuser.admin_groups",
        "sha256": "3646bf0d79c55a02a94aa39aa2fb8202bbf7ffc57161230f7b659601fab277b3",
        "locators": {
          "startByte": 4934,
          "endByte": 4994,
          "startLine": 110,
          "endLine": 110
        }
      },
      {
        "name": "comment",
        "anchorID": "adminuser.comment",
        "sha256": "d786f24f24b690e46cc89e141335459b1ddd7fcad587e159d959787060db6e6e",
        "locators": {
          "startByte": 9852,
          "endByte": 9907,
          "startLine": 216,
          "endLine": 216
        }
      },
      {
        "name": "name",
        "anchorID": "adminuser.name",
        "sha256": "eedb53ec86282af38b85de30fef3d881142babadf209fef6f2dbcd5382dd95ab",
        "locators": {
          "startByte": 14757,
          "endByte": 14809,
          "startLine": 305,
          "endLine": 305
        }
      }
    ],
    "modernRoute": {
      "sha256": "f62cd016384b337cc76973efd5977ea5b05efe8e601a91017a23d94748fadf82",
      "locators": {
        "startByte": 876,
        "endByte": 997,
        "startLine": 27,
        "endLine": 27
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/allendpoints.html",
      "objectName": "allendpoints",
      "slug": "allendpoints"
    },
    "authored": {
      "objectType": "allendpoints",
      "returnFields": [
        "address",
        "comment",
        "disable",
        "subscribing_member"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/allendpoints.html",
      "sha256": "fdeb220cc16b53ef3b6f3674d0fda3eb898f9a34e1dffa26611bed849f3ca299"
    },
    "fields": [
      {
        "name": "address",
        "anchorID": "allendpoints.address",
        "sha256": "9b59313dbc455031991d253c407b3f5abdb64a102ae1125c11952692264297b4",
        "locators": {
          "startByte": 4450,
          "endByte": 4508,
          "startLine": 91,
          "endLine": 91
        }
      },
      {
        "name": "comment",
        "anchorID": "allendpoints.comment",
        "sha256": "b16854b6765aa2f4bf32759d50a6401d098d03786bf63130e188d249bd1f9eef",
        "locators": {
          "startByte": 5661,
          "endByte": 5719,
          "startLine": 113,
          "endLine": 113
        }
      },
      {
        "name": "disable",
        "anchorID": "allendpoints.disable",
        "sha256": "97a7d1847653e5f2e44b1e3b4a49ec5202e54c9ee3dc32a614fa9016d17f60ee",
        "locators": {
          "startByte": 6585,
          "endByte": 6643,
          "startLine": 134,
          "endLine": 134
        }
      },
      {
        "name": "subscribing_member",
        "anchorID": "allendpoints.subscribing_member",
        "sha256": "78f0967b4a174bccfa4b82e6eb31ba7a9efcdfe1d43a897172f292b3ce5bfc68",
        "locators": {
          "startByte": 7461,
          "endByte": 7530,
          "startLine": 151,
          "endLine": 151
        }
      }
    ],
    "modernRoute": {
      "sha256": "2eff4dd839ca5b1099e2219cbba0d9ab600ded62b753f042965d04efa67dd768",
      "locators": {
        "startByte": 933,
        "endByte": 1057,
        "startLine": 28,
        "endLine": 28
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/allnsgroup.html",
      "objectName": "allnsgroup",
      "slug": "allnsgroup"
    },
    "authored": {
      "objectType": "allnsgroup",
      "returnFields": [
        "name",
        "type"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/allnsgroup.html",
      "sha256": "5dbc4502982496c4a8cd0c9afd0d487b3119457c8c039a45c65d35e86824bbe7"
    },
    "fields": [
      {
        "name": "name",
        "anchorID": "allnsgroup.name",
        "sha256": "dcc221aac27e47cde031620f61d552a99d1b905e46b567a22ec3e6f12d253846",
        "locators": {
          "startByte": 5524,
          "endByte": 5577,
          "startLine": 115,
          "endLine": 115
        }
      },
      {
        "name": "type",
        "anchorID": "allnsgroup.type",
        "sha256": "4167bc57b4c9a08777e33110db638ffc75a4aa192570d81dac38d7d5107c618d",
        "locators": {
          "startByte": 6532,
          "endByte": 6585,
          "startLine": 138,
          "endLine": 138
        }
      }
    ],
    "modernRoute": {
      "sha256": "e51ba356167e7fb619b7a16d06a33698dd5f27d32810adadae8cda875c991c89",
      "locators": {
        "startByte": 935,
        "endByte": 1057,
        "startLine": 29,
        "endLine": 29
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/allrecords.html",
      "objectName": "allrecords",
      "slug": "allrecords"
    },
    "authored": {
      "objectType": "allrecords",
      "returnFields": [
        "comment",
        "name",
        "type",
        "view"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/allrecords.html",
      "sha256": "8e5e6ad51c0d1dfbe77954763ea1080b159f3f57f1baac63f70c34c61114f3e6"
    },
    "fields": [
      {
        "name": "comment",
        "anchorID": "allrecords.comment",
        "sha256": "8b2ecf7800279daf9d42e54039d89858d099afcebd8da9f74effb766c2625f5d",
        "locators": {
          "startByte": 5552,
          "endByte": 5608,
          "startLine": 111,
          "endLine": 111
        }
      },
      {
        "name": "name",
        "anchorID": "allrecords.name",
        "sha256": "fff946f1fcc3f1f6204884c175fc6653d42844c8bb86499f689e52460bbee25f",
        "locators": {
          "startByte": 11111,
          "endByte": 11164,
          "startLine": 232,
          "endLine": 232
        }
      },
      {
        "name": "type",
        "anchorID": "allrecords.type",
        "sha256": "ab40a678cac47172f9674493e06fd1d47719c9115da0f318fcfa2cf863441a0c",
        "locators": {
          "startByte": 14837,
          "endByte": 14890,
          "startLine": 309,
          "endLine": 309
        }
      },
      {
        "name": "view",
        "anchorID": "allrecords.view",
        "sha256": "75dbb2e60134d93df06722d5580591e875066cf269151693c8fea5c8ceca7817",
        "locators": {
          "startByte": 16524,
          "endByte": 16577,
          "startLine": 357,
          "endLine": 357
        }
      }
    ],
    "modernRoute": {
      "sha256": "b5d009c3929b15995849ef726118f1e85d9a4dfc64fa03c63b87ebd434cf497c",
      "locators": {
        "startByte": 905,
        "endByte": 1027,
        "startLine": 28,
        "endLine": 28
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/allrpzrecords.html",
      "objectName": "allrpzrecords",
      "slug": "allrpzrecords"
    },
    "authored": {
      "objectType": "allrpzrecords",
      "returnFields": [
        "comment",
        "name",
        "type",
        "view"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/allrpzrecords.html",
      "sha256": "d0cbef902c6f25199617b8f5947aa1e6fe2970d9dc091674e8799b10e94095fd"
    },
    "fields": [
      {
        "name": "comment",
        "anchorID": "allrpzrecords.comment",
        "sha256": "1c218387af432324421d456ace67975059e7173ecde674a18eef4cc6c4a28ff2",
        "locators": {
          "startByte": 5864,
          "endByte": 5923,
          "startLine": 119,
          "endLine": 119
        }
      },
      {
        "name": "name",
        "anchorID": "allrpzrecords.name",
        "sha256": "5d6f70291f44ab90f2bb924a642dcc4d60a555607b84eb76c0834b4f198802b7",
        "locators": {
          "startByte": 9268,
          "endByte": 9324,
          "startLine": 188,
          "endLine": 188
        }
      },
      {
        "name": "type",
        "anchorID": "allrpzrecords.type",
        "sha256": "bb8973c5b434911292a9f1a4daf6bf6f731d35a6e2f964f0dff898ff9bda4635",
        "locators": {
          "startByte": 13974,
          "endByte": 14030,
          "startLine": 295,
          "endLine": 295
        }
      },
      {
        "name": "view",
        "anchorID": "allrpzrecords.view",
        "sha256": "3e5a7782f2c90fad0bab78a2ab6e184f34a1be00e75a4d6da7416e33e64d2711",
        "locators": {
          "startByte": 15623,
          "endByte": 15679,
          "startLine": 338,
          "endLine": 338
        }
      }
    ],
    "modernRoute": {
      "sha256": "577d5f0abcb59a5d1ea5791ebf5fa71804df6e7fdeaf6dbd04c38e4133622a5a",
      "locators": {
        "startByte": 947,
        "endByte": 1072,
        "startLine": 28,
        "endLine": 28
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/approvalworkflow.html",
      "objectName": "approvalworkflow",
      "slug": "approvalworkflow"
    },
    "authored": {
      "objectType": "approvalworkflow",
      "returnFields": [
        "approval_group",
        "submitter_group"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/approvalworkflow.html",
      "sha256": "f0b4cd1c989cf22a0efb83893a8f3b7c0cb05558ba442708f0406051620c1e22"
    },
    "fields": [
      {
        "name": "approval_group",
        "anchorID": "approvalworkflow.approval_group",
        "sha256": "d967dfb4074104806ea61b1ea2645ca1ec19edc76b0fd57c1dd4c821c728c536",
        "locators": {
          "startByte": 5522,
          "endByte": 5591,
          "startLine": 117,
          "endLine": 117
        }
      },
      {
        "name": "submitter_group",
        "anchorID": "approvalworkflow.submitter_group",
        "sha256": "6d24c9ef921f4b5df15c5263eea32cc4a471d5ded90b1e1112f0104ede055d4b",
        "locators": {
          "startByte": 21963,
          "endByte": 22033,
          "startLine": 440,
          "endLine": 440
        }
      }
    ],
    "modernRoute": {
      "sha256": "dd471444a4ba6a49997cbbf48da7eeeed0b990d4a32f7d168833c93cb92d806c",
      "locators": {
        "startByte": 1433,
        "endByte": 1561,
        "startLine": 32,
        "endLine": 32
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/authpolicy.html",
      "objectName": "authpolicy",
      "slug": "authpolicy"
    },
    "authored": {
      "objectType": "authpolicy",
      "returnFields": [
        "default_group",
        "usage_type"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/authpolicy.html",
      "sha256": "dab719c30bfc271cab0100eab92b4ef53abb21f77dd47159ff58f71a15e6be8b"
    },
    "fields": [
      {
        "name": "default_group",
        "anchorID": "authpolicy.default_group",
        "sha256": "93289198382961fd5d3c054696c0048539452c9c5fef0930a7cd23a046d1d84d",
        "locators": {
          "startByte": 8371,
          "endByte": 8433,
          "startLine": 131,
          "endLine": 131
        }
      },
      {
        "name": "usage_type",
        "anchorID": "authpolicy.usage_type",
        "sha256": "650a08960921cd5752c10f5f703d8b4a41f32598a6e5c810576f6a24d584c4e8",
        "locators": {
          "startByte": 9321,
          "endByte": 9380,
          "startLine": 152,
          "endLine": 152
        }
      }
    ],
    "modernRoute": {
      "sha256": "984994551140806f5adb8759703538920302d4b859492f14c54a2635c7b78fa6",
      "locators": {
        "startByte": 990,
        "endByte": 1112,
        "startLine": 28,
        "endLine": 28
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/awsrte53taskgroup.html",
      "objectName": "awsrte53taskgroup",
      "slug": "awsrte53taskgroup"
    },
    "authored": {
      "objectType": "awsrte53taskgroup",
      "returnFields": [
        "account_id",
        "comment",
        "disabled",
        "name"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/awsrte53taskgroup.html",
      "sha256": "b0dcbcd47e6d9c3a33db491633081693cfaf699716c8cb8083eb37149721d51b"
    },
    "fields": [
      {
        "name": "account_id",
        "anchorID": "awsrte53taskgroup.account_id",
        "sha256": "93acafb10a051eb4149bcb7d8924fb8edd309cbad10169d478faf34232b6c6bf",
        "locators": {
          "startByte": 5642,
          "endByte": 5708,
          "startLine": 121,
          "endLine": 121
        }
      },
      {
        "name": "comment",
        "anchorID": "awsrte53taskgroup.comment",
        "sha256": "c73363f19eb71c99bf83fb9ceb3d93b9771c6f9ae6e2257499b98f750de1e852",
        "locators": {
          "startByte": 8517,
          "endByte": 8580,
          "startLine": 178,
          "endLine": 178
        }
      },
      {
        "name": "disabled",
        "anchorID": "awsrte53taskgroup.disabled",
        "sha256": "1888aed84f9238878c272663011728ca6e84609ac6d7c5867ff51c8a84097869",
        "locators": {
          "startByte": 11738,
          "endByte": 11802,
          "startLine": 242,
          "endLine": 242
        }
      },
      {
        "name": "name",
        "anchorID": "awsrte53taskgroup.name",
        "sha256": "d259ad2e114513c39a1308b36b2e1e0483b1e70b5dc7acb9c0fef37f80906e28",
        "locators": {
          "startByte": 14697,
          "endByte": 14757,
          "startLine": 306,
          "endLine": 306
        }
      }
    ],
    "modernRoute": {
      "sha256": "1ed85f8c3ed394504aee7f801eba46b2700d05f7fd9c3550fdd4e4eb5df4639f",
      "locators": {
        "startByte": 1195,
        "endByte": 1324,
        "startLine": 28,
        "endLine": 28
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/awsuser.html",
      "objectName": "awsuser",
      "slug": "awsuser"
    },
    "authored": {
      "objectType": "awsuser",
      "returnFields": [
        "access_key_id",
        "account_id",
        "govcloud_enabled",
        "name"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/awsuser.html",
      "sha256": "4c305d5b27f299d87b5a34f50b6d87ec15840ed958520e330b37ce45c67fa60f"
    },
    "fields": [
      {
        "name": "access_key_id",
        "anchorID": "awsuser.access_key_id",
        "sha256": "4f7442db0e896c1509f3a27243ebccecb780354167635499607bfeccaa85c883",
        "locators": {
          "startByte": 4993,
          "endByte": 5052,
          "startLine": 112,
          "endLine": 112
        }
      },
      {
        "name": "account_id",
        "anchorID": "awsuser.account_id",
        "sha256": "cf93f3861d91103451129a2361b87c2b99a0a438bd35eedf71966ca88181ca50",
        "locators": {
          "startByte": 5988,
          "endByte": 6044,
          "startLine": 134,
          "endLine": 134
        }
      },
      {
        "name": "govcloud_enabled",
        "anchorID": "awsuser.govcloud_enabled",
        "sha256": "642221851a13d89e7aac3768287b61afb96ace10bc8b6c384b514192e79140ac",
        "locators": {
          "startByte": 6907,
          "endByte": 6969,
          "startLine": 155,
          "endLine": 155
        }
      },
      {
        "name": "name",
        "anchorID": "awsuser.name",
        "sha256": "0ab853d0eb588fa2d1b51aadd53ec41ef81b2d2f30e4b1cdf38900e274420695",
        "locators": {
          "startByte": 8567,
          "endByte": 8617,
          "startLine": 191,
          "endLine": 191
        }
      }
    ],
    "modernRoute": {
      "sha256": "33da950580b69345115f29806fa02ab98a852e369f71f0e5afe7f98b5e6c5073",
      "locators": {
        "startByte": 817,
        "endByte": 936,
        "startLine": 27,
        "endLine": 27
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/azurednstaskgroup.html",
      "objectName": "azurednstaskgroup",
      "slug": "azurednstaskgroup"
    },
    "authored": {
      "objectType": "azurednstaskgroup",
      "returnFields": [
        "comment",
        "disabled",
        "name",
        "sync_status"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/azurednstaskgroup.html",
      "sha256": "d793ae593a22e4e91b1ab404631d64ac17bd7e3c60d23f3b4556203c2080a5f5"
    },
    "fields": [
      {
        "name": "comment",
        "anchorID": "azurednstaskgroup.comment",
        "sha256": "f643c7629a5cd8388955250d5c57ae3140f198435a132235bb7bd706b872106c",
        "locators": {
          "startByte": 6660,
          "endByte": 6723,
          "startLine": 139,
          "endLine": 139
        }
      },
      {
        "name": "disabled",
        "anchorID": "azurednstaskgroup.disabled",
        "sha256": "d297b5794b6998f61b5c03ec21f05dfcd95524165257a385534736c833f71ecd",
        "locators": {
          "startByte": 9881,
          "endByte": 9945,
          "startLine": 203,
          "endLine": 203
        }
      },
      {
        "name": "name",
        "anchorID": "azurednstaskgroup.name",
        "sha256": "c5f51d6cb24f97b4f3d7c205665fd8e872ae0b50b46327824d5d888e76ce63f7",
        "locators": {
          "startByte": 12986,
          "endByte": 13046,
          "startLine": 268,
          "endLine": 268
        }
      },
      {
        "name": "sync_status",
        "anchorID": "azurednstaskgroup.sync_status",
        "sha256": "1be63534d216745ffdce8b27f589228cb7f585d159503868d093c2fc281d2407",
        "locators": {
          "startByte": 17289,
          "endByte": 17356,
          "startLine": 358,
          "endLine": 358
        }
      }
    ],
    "modernRoute": {
      "sha256": "78b795782d39e38916fc13381072b438454dd5a5a21721f534b31a75c517dd77",
      "locators": {
        "startByte": 1185,
        "endByte": 1314,
        "startLine": 28,
        "endLine": 28
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/azureuser.html",
      "objectName": "azureuser",
      "slug": "azureuser"
    },
    "authored": {
      "objectType": "azureuser",
      "returnFields": [
        "client_id",
        "name",
        "tenant_id"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/azureuser.html",
      "sha256": "6428461910354423412aa1fcc4239213f81acd86c589a8a7fc8db2e4bede132d"
    },
    "fields": [
      {
        "name": "client_id",
        "anchorID": "azureuser.client_id",
        "sha256": "4d2482172a30c5a2b78ea0eebcf6a4c48a30f4dc9be9f0eaf4cabc15328ed484",
        "locators": {
          "startByte": 4974,
          "endByte": 5031,
          "startLine": 112,
          "endLine": 112
        }
      },
      {
        "name": "name",
        "anchorID": "azureuser.name",
        "sha256": "d7994f270f7109b07a6117da0b1f53f27c17dd6615f97f0bcb494e8b2c472800",
        "locators": {
          "startByte": 7706,
          "endByte": 7758,
          "startLine": 169,
          "endLine": 169
        }
      },
      {
        "name": "tenant_id",
        "anchorID": "azureuser.tenant_id",
        "sha256": "bd8307863135678fbfc5ec33f581583521d534d598de22cd8e4d388e2368f317",
        "locators": {
          "startByte": 9644,
          "endByte": 9701,
          "startLine": 219,
          "endLine": 219
        }
      }
    ],
    "modernRoute": {
      "sha256": "8cd43b2bf393beb8a6d4cc2f63dcf787d767e8d550c9fa2c2acc82651eba7cf1",
      "locators": {
        "startByte": 868,
        "endByte": 989,
        "startLine": 27,
        "endLine": 27
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/bfdtemplate.html",
      "objectName": "bfdtemplate",
      "slug": "bfdtemplate"
    },
    "authored": {
      "objectType": "bfdtemplate",
      "returnFields": [
        "name"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/bfdtemplate.html",
      "sha256": "aaedb3a4ce1c6d6a5d7ed59482c9d9d690280f237ccd5d12eefbf02081133d23"
    },
    "fields": [
      {
        "name": "name",
        "anchorID": "bfdtemplate.name",
        "sha256": "6997dc13fcb95eda6db3d2df087f6a91e2baa6cf764972cddbd0c51bd57fc5fc",
        "locators": {
          "startByte": 10428,
          "endByte": 10482,
          "startLine": 216,
          "endLine": 216
        }
      }
    ],
    "modernRoute": {
      "sha256": "f0b1a4a661747082cd422bfb09df5e1229657700330efb2a938eb281505cddec",
      "locators": {
        "startByte": 908,
        "endByte": 1031,
        "startLine": 28,
        "endLine": 28
      }
    }
  },
  {
    "record": {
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
    "canonical": {
      "sourcePath": "objects/bulkhost.html",
      "objectName": "bulkhost",
      "slug": "bulkhost"
    },
    "authored": {
      "objectType": "bulkhost",
      "returnFields": [
        "comment",
        "prefix"
      ],
      "methodCall": "GetObject",
      "maxResults": "25",
      "sdkDefault": "2.13.7",
      "sdkEnvironmentOverride": "WAPI_VERSION"
    },
    "preserved": {
      "sourcePath": "current/10.113.21.71/wapidoc/objects/bulkhost.html",
      "sha256": "ce459824d8888e8b152c15c53447012a53e46629e1cb5a0f4c996f34ec85ab93"
    },
    "fields": [
      {
        "name": "comment",
        "anchorID": "bulkhost.comment",
        "sha256": "a5e34146e638ca27fd7dba14f9477d8116705af7a8895af75d002923de9c179c",
        "locators": {
          "startByte": 6446,
          "endByte": 6500,
          "startLine": 139,
          "endLine": 139
        }
      },
      {
        "name": "prefix",
        "anchorID": "bulkhost.prefix",
        "sha256": "076b0043c6e2573bb4229db181aaa5e4e5ece5b158a07e45f4723c35857054b8",
        "locators": {
          "startByte": 14746,
          "endByte": 14799,
          "startLine": 299,
          "endLine": 299
        }
      }
    ],
    "modernRoute": {
      "sha256": "979a26b67fef608cddb2af71185611c022f2544cedcc30eeaca7a3ebcd6a3c42",
      "locators": {
        "startByte": 1456,
        "endByte": 1576,
        "startLine": 32,
        "endLine": 32
      }
    }
  }
];
