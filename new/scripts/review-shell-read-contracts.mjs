import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";
import { bindSelection } from "./validate-modern-read-syntax.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const scriptPath = "new/scripts/review-shell-read-contracts.mjs";
export const artifactPath = "new/sources/shell-read-example-contracts.json";
const indexPath = "new/sources/documentation-example-inventory.json";
const objectsPath = "new/src/data/objects.json";
const insist = (ok, message) => { if (!ok) throw new Error(message); };
const same = (a, b) => serialize(a) === serialize(b);
const requiredVariables = ["WAPI_HOST", "WAPI_USERNAME", "WAPI_PASSWORD"];
const cliOptions = [
  { token: "--fail-with-body", authoredValue: null },
  { token: "--show-error", authoredValue: null },
  { token: "--silent", authoredValue: null },
  { token: "--user", authoredValue: "${WAPI_USERNAME}:${WAPI_PASSWORD}" },
  { token: "--header", authoredValue: "Accept: application/json" },
];
export function parseLiteralUrl(literalUrl) {
  insist(typeof literalUrl === "string", "Unsupported literal URL; source review required");
  const match = literalUrl.match(/^https:\/\/\$\{WAPI_HOST\}\/wapi\/v(2\.13\.7)\/(record:[a-z0-9_]+)\?_return_fields=([a-z0-9_]+(?:%2C[a-z0-9_]+)*)&_max_results=25$/);
  insist(match, "Unsupported literal URL/query/placeholder shape; source review required");
  const url = new URL(literalUrl.replace("https://${WAPI_HOST}", "https://source-contract.invalid"));
  const fields = match[3].split("%2C");
  const query = [...url.searchParams];
  insist(url.protocol === "https:" && url.hostname === "source-contract.invalid" &&
    url.pathname === `/wapi/v${match[1]}/${match[2]}` &&
    same(query, [["_return_fields", fields.join(",")], ["_max_results", "25"]]),
  "Literal URL single-pass decoding or ordered-query drift");
  return {
    literalUrl, schemeLiteral: "https", hostPlaceholder: "${WAPI_HOST}",
    effectiveHostAndOverrideValues: "unobserved", path: url.pathname, literalRequestVersion: match[1],
    objectName: match[2], encodedQuery: literalUrl.split("?")[1], decodedOrderedQuery: query,
    returnFieldsSourceNames: fields, decoding: "URLSearchParams single pass; not schema validation",
    authoredVersionEnvironmentOverride: null,
  };
}
// These are two complete closed source templates, not a general shell/Markdown parser.
export function renderTemplate(language, literalUrl) {
  insist(["curl", "bash"].includes(language), "Unsupported shell source language");
  const guards = requiredVariables.map(name => `: "\${${name}:?Set ${name}}"`);
  const invocation = [
    `${language === "bash" ? "response=$(" : ""}curl --fail-with-body --show-error --silent \\`,
    '  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \\',
    '  --header "Accept: application/json" \\',
    `  "${literalUrl}"${language === "bash" ? ")" : ""}`,
  ];
  return (language === "curl" ? [
    "# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.",
    "# This GET searches the object collection and limits returned fields.",
    ...guards, "", ...invocation,
  ] : [
    "#!/usr/bin/env bash", "set -euo pipefail", "",
    "# Require connection settings at runtime instead of hard-coding credentials.",
    ...guards, "", "# Search the collection endpoint and return a small field set.",
    ...invocation, "", "printf '%s\\n' \"$response\"",
  ]).join("\n") + "\n";
}
export function recognizeTemplate(language, body, literalUrl) {
  const url = parseLiteralUrl(literalUrl);
  insist(typeof body === "string" && body === renderTemplate(language, literalUrl),
    "Unrecognized complete shell source template; source review required");
  return {
    template: language === "curl" ? "closed-curl-command-template" : "closed-Bash-response-template",
    requiredVariables: requiredVariables.map(name => ({ name, authoredGuard: "colon-parameter-error-if-unset-or-empty" })),
    placeholderExpressions: ["${WAPI_HOST}", "${WAPI_USERNAME}", "${WAPI_PASSWORD}"],
    authoredCliOptions: cliOptions,
    authoredMethodIntent: { value: "GET", basis: language === "curl" ? "literal-comment" : "read-tab-and-search-comment" },
    explicitMethodOption: null, wireMethod: "unknown",
    sourceOutputConstruction: language === "curl" ? "direct-curl-stdout" : "response-command-substitution-then-printf",
    bashSourceSettings: language === "bash" ? { shebang: "/usr/bin/env bash", settings: "set -euo pipefail" } : null,
    sourceOnlyObservations: { insecureOptionPresent: false, dataBodyOptionPresent: false,
      explicitMethodOptionPresent: false, fileRedirectionPresent: false, additionalExternalCommandsPresent: false,
      authenticationSemantics: "unknown", tlsSemantics: "unknown", cliOptionSemantics: "unknown" },
    url,
  };
}
export function verifyPairs(records) {
  const paths = [...new Set(records.map(r => r.sourcePath))];
  insist(records.length === 32 && paths.length === 16, "Expected 16 exact source-construction pairs");
  return paths.map(sourcePath => {
    const pair = records.filter(r => r.sourcePath === sourcePath);
    insist(pair.length === 2 && pair[0].language === "curl" && pair[1].language === "bash",
      "Missing, duplicated or reordered curl/Bash pair");
    const [curl, bash] = pair.map(r => r.contract);
    insist(curl.url.literalUrl === bash.url.literalUrl && same(curl.url.decodedOrderedQuery, bash.url.decodedOrderedQuery) &&
      same(curl.authoredCliOptions, bash.authoredCliOptions) && same(curl.requiredVariables, bash.requiredVariables) &&
      curl.url.objectName === bash.url.objectName, "Source-construction pair mismatch; review required");
    return { sourcePath, curlId: pair[0].id, bashId: pair[1].id, literalUrlEqual: true,
      decodedOrderedQueryEqual: true, authoredCliOptionsEqual: true, sourceConstructionEquivalent: true,
      wireParity: "unknown" };
  });
}
export function reviewContracts(bound, index, objects) {
  insist(Array.isArray(bound.records) && bound.records.length === 96 &&
    new Set(bound.records.map(r => r.id)).size === 96, "Exact source-bound 96-ID cohort drift");
  insist(Array.isArray(index.records) && Array.isArray(objects), "Missing index/object metadata");
  const indexIds = index.records.map(r => r.id);
  insist(new Set(indexIds).size === indexIds.length, "Duplicate index IDs");
  const selected = bound.records.filter(r => ["curl", "bash"].includes(r.panelLanguage));
  insist(catalog.length === 32 && new Set(catalog.map(p => p.record.id)).size === 32 &&
    selected.length === 32 && same(selected.map(r => r.id), catalog.map(p => p.record.id)),
  "Missing, duplicate, outside or reordered closed shell IDs");
  const records = selected.map((r, i) => {
    const pin = catalog[i];
    const metadata = { id: r.id, sourcePath: r.sourcePath, fileSha256: r.fileSha256,
      bodySha256: r.bodySha256, locators: r.locators, language: r.panelLanguage };
    insist(same(metadata, pin.record) && hash(r.body) === pin.record.bodySha256,
      "Pinned shell page/body/locator binding drift");
    insist(r.sourceVersion.value === null && r.sourceVersion.status === "unknown" &&
      same(r.explicitRequestVersions, ["2.13.7"]), "Source documentation/literal request version distinction drift");
    const original = index.records.find(s => s.id === r.id);
    insist(original && original.sourcePath === r.sourcePath && original.fileSha256 === r.fileSha256 &&
      original.bodySha256 === r.bodySha256 && same(original.locators, r.locators) &&
      same(original.objectContext, pin.objectContext), "Selected index object-context/source binding drift");
    const contract = recognizeTemplate(r.panelLanguage, r.body, pin.literalUrl);
    const matches = objects.filter(o => o.slug === pin.objectMetadata.slug);
    insist(matches.length === 1 &&
      same({ objectName: matches[0].objectName, slug: matches[0].slug, sourcePath: matches[0].sourcePath }, pin.objectMetadata) &&
      contract.url.objectName === pin.objectMetadata.objectName &&
      original.objectContext.objectName === contract.url.objectName &&
      original.objectContext.modernReferenceSlug === pin.objectMetadata.slug &&
      original.objectContext.legacyObjectPath === pin.objectMetadata.sourcePath,
    "Literal path object target/index/normalized metadata mismatch");
    return {
      ...metadata, sourceForm: r.form, sourceVersion: r.sourceVersion,
      explicitRequestVersions: r.explicitRequestVersions,
      constructionReview: { status: "source-construction-reviewed", basis: "closed-complete-template-and-static-URL-pins" },
      objectTarget: { ...pin.objectMetadata, basis: "literal-path-exact-index-and-normalized-metadata-match",
        operationTarget: "unknown", schemaFieldValidity: "unknown" },
      contract,
      independentStages: { syntax: "not-assessed-by-this-stage", completeness: "unknown", mockEligibility: "unknown",
        runnable: "not-established", schema: "unknown", runtime: "unknown", wireMethod: "unknown", wireEffects: "unknown",
        security: "unknown", humanApproval: "unknown", compatibility: "unknown" },
    };
  });
  const pairs = verifyPairs(records);
  return {
    schemaVersion: 1, checkpoint: "CP-28-SHELL-READ-CONTRACT-01",
    scope: "32 exact curl/Bash source-construction contracts, 16 page pairs in the existing 96-ID cohort; no new source-review IDs",
    limitations: ["Complete fixed-template comparison only, not a general shell parser or HTTP/CLI semantics proof.",
      "No parser, selected program, mock network, SDK or live request is executed by this stage.",
      "GET is authored intent only; wire method, authentication, TLS behavior and environment values are unknown.",
      "URL/source object matching does not validate fields, schema, compatibility, completeness, safety or runnability.",
      "Pair equality is source-construction equivalence only, not wire parity or API coverage."],
    stats: { selected: 32, sourceFiles: 16, languages: { curl: 16, bash: 16 }, sourceConstructionEquivalentPairs: pairs.length,
      sourceDocumentationVersionUnknown: 32, literalRequestVersionPresent: 32, sourceReviewUnionChanged: false },
    records, pairs,
  };
}
export async function generate(repository = root) {
  const bound = await bindSelection(repository); // Pure source binding only; no parser functions are called.
  const read = async relative => fs.readFile(await safePath(repository, relative));
  const [index, objects, script, binding] = await Promise.all([
    indexPath, objectsPath, scriptPath, "new/scripts/validate-modern-read-syntax.mjs",
  ].map(read));
  return { ...reviewContracts(bound, JSON.parse(index), JSON.parse(objects)), inputs: {
    script: { sourcePath: scriptPath, sha256: hash(script) },
    sourceBinding: { sourcePath: "new/scripts/validate-modern-read-syntax.mjs", sha256: hash(binding) },
    sourceFormReview: { sourcePath: "new/sources/modern-read-example-review.json", sha256: bound.reviewSha256 },
    index: { sourcePath: indexPath, binding: "selected-record-object-context-only" },
    objects: { sourcePath: objectsPath, binding: "selected-minimal-object-metadata-only; no field-validity inference" },
  } };
}
async function main() {
  const mode = process.argv[2] ?? "--check";
  insist(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check");
  const result = await generate();
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, serialize(result), { mode: 0o600 });
  else insist(await fs.readFile(target, "utf8") === serialize(result), "Shell construction ledger drift; inspect before --write");
  console.log(`${mode} ${artifactPath}: 32 source constructions, 16 equivalent curl/Bash source pairs; no execution`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(() => { console.error("Shell construction review failed: closed source/metadata/template drift; no raw bodies retained."); process.exitCode = 1; });

// Static source-reviewed metadata/URL pins; --write never refreshes these. No source bodies.
export const catalog = [
  {"record":{"id":"c94aa2e58b9478a7c3b9d0e6b8eb6dba749cc0e2a5fe8951ff3e36d8cdf201d0","sourcePath":"new/src/content/reference/objects/record-aaaa.md","fileSha256":"bdc5553347f2a43e53a4b50360f7d6e0285eeb31be7436834ac09e38b369fe83","bodySha256":"a3ab1383d0d46b3d1ee09d8a129701c40bccb72aaa4a981e98c554af31d36bd8","locators":{"bodyStartByte":181453,"bodyEndByte":181939,"bodyStartLine":5809,"bodyEndLine":5819,"containerStartLine":5808,"containerEndLine":5820},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:aaaa?_return_fields=ipv6addr%2Cname%2Cview&_max_results=25","objectContext":{"objectName":"record:aaaa","modernReferenceSlug":"record-aaaa","legacyObjectPath":"objects/record.aaaa.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:aaaa","slug":"record-aaaa","sourcePath":"objects/record.aaaa.html"}},
  {"record":{"id":"333149277c8147b95991f068160f8ab72719f380a47d4e800235d62fcc83f5fc","sourcePath":"new/src/content/reference/objects/record-aaaa.md","fileSha256":"bdc5553347f2a43e53a4b50360f7d6e0285eeb31be7436834ac09e38b369fe83","bodySha256":"c90ba504122882c427e9f8ef0ed8c6c69f3697eb344aee57298712e72cebb6d5","locators":{"bodyStartByte":182076,"bodyEndByte":182644,"bodyStartLine":5825,"bodyEndLine":5840,"containerStartLine":5824,"containerEndLine":5841},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:aaaa?_return_fields=ipv6addr%2Cname%2Cview&_max_results=25","objectContext":{"objectName":"record:aaaa","modernReferenceSlug":"record-aaaa","legacyObjectPath":"objects/record.aaaa.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:aaaa","slug":"record-aaaa","sourcePath":"objects/record.aaaa.html"}},
  {"record":{"id":"76119bf659a0fdbe53e5a903f7d46b81ca6a3476ae9f8d904f8bc530a16692be","sourcePath":"new/src/content/reference/objects/record-alias.md","fileSha256":"099276f865b2ffda33672abd454d0f064e3e9a8ab05418d945ba9b2e542c4989","bodySha256":"16518dc9f10dfbadbe63c6c95751603c9254946965702c5cbb8566fce4b00b78","locators":{"bodyStartByte":26381,"bodyEndByte":26885,"bodyStartLine":960,"bodyEndLine":970,"containerStartLine":959,"containerEndLine":971},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:alias?_return_fields=name%2Ctarget_name%2Ctarget_type%2Cview&_max_results=25","objectContext":{"objectName":"record:alias","modernReferenceSlug":"record-alias","legacyObjectPath":"objects/record.alias.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:alias","slug":"record-alias","sourcePath":"objects/record.alias.html"}},
  {"record":{"id":"6fa54436f18d2f539b6eb80cec05bb292ba42e48b9e0110dadc8073164c77d25","sourcePath":"new/src/content/reference/objects/record-alias.md","fileSha256":"099276f865b2ffda33672abd454d0f064e3e9a8ab05418d945ba9b2e542c4989","bodySha256":"6378914d547ac22d421f6aa9a52a3811d351949bf5b300db223fca184f3809d3","locators":{"bodyStartByte":27022,"bodyEndByte":27608,"bodyStartLine":976,"bodyEndLine":991,"containerStartLine":975,"containerEndLine":992},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:alias?_return_fields=name%2Ctarget_name%2Ctarget_type%2Cview&_max_results=25","objectContext":{"objectName":"record:alias","modernReferenceSlug":"record-alias","legacyObjectPath":"objects/record.alias.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:alias","slug":"record-alias","sourcePath":"objects/record.alias.html"}},
  {"record":{"id":"65ae1a4b286af007633987c43debf1ca7c02b2a0408896d383abdc3c1e3fe730","sourcePath":"new/src/content/reference/objects/record-caa.md","fileSha256":"0156fd2b2d41db37bfb2e554cf3899ef4369d22e4b9e6c3076cf8eba5d31bbe4","bodySha256":"cd71eb45ef0f57888429594750ec991d795778a14d29d8b54d9f62d000f24d84","locators":{"bodyStartByte":30733,"bodyEndByte":31207,"bodyStartLine":1211,"bodyEndLine":1221,"containerStartLine":1210,"containerEndLine":1222},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:caa?_return_fields=name%2Cview&_max_results=25","objectContext":{"objectName":"record:caa","modernReferenceSlug":"record-caa","legacyObjectPath":"objects/record.caa.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:caa","slug":"record-caa","sourcePath":"objects/record.caa.html"}},
  {"record":{"id":"6214fdc78fa8603dc618445d7f01f1de78e56a0737b5dd13f487d5bf1ba9b99d","sourcePath":"new/src/content/reference/objects/record-caa.md","fileSha256":"0156fd2b2d41db37bfb2e554cf3899ef4369d22e4b9e6c3076cf8eba5d31bbe4","bodySha256":"9331e9231ba6df580e8f401bb6f7bd92e2b679e5b6bcfd67fb00ee8f4cdc1b85","locators":{"bodyStartByte":31344,"bodyEndByte":31900,"bodyStartLine":1227,"bodyEndLine":1242,"containerStartLine":1226,"containerEndLine":1243},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:caa?_return_fields=name%2Cview&_max_results=25","objectContext":{"objectName":"record:caa","modernReferenceSlug":"record-caa","legacyObjectPath":"objects/record.caa.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:caa","slug":"record-caa","sourcePath":"objects/record.caa.html"}},
  {"record":{"id":"317897e2985604c0620d05cd97ef8db182882b0a43094406da45259e6f20b422","sourcePath":"new/src/content/reference/objects/record-cname.md","fileSha256":"3018a255c15bec9443c19803b14fa08ff38762a6976b587065b69145e4982d20","bodySha256":"66dea36efc25eb124c61ae2dfc1993e0d471cafae9396a21c366efb76601b467","locators":{"bodyStartByte":32684,"bodyEndByte":33172,"bodyStartLine":1224,"bodyEndLine":1234,"containerStartLine":1223,"containerEndLine":1235},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:cname?_return_fields=canonical%2Cname%2Cview&_max_results=25","objectContext":{"objectName":"record:cname","modernReferenceSlug":"record-cname","legacyObjectPath":"objects/record.cname.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:cname","slug":"record-cname","sourcePath":"objects/record.cname.html"}},
  {"record":{"id":"2b8caa118d3ec380c569bd4900d0d1241b6b593d99e0cfa1243fb1ab0ee8ab67","sourcePath":"new/src/content/reference/objects/record-cname.md","fileSha256":"3018a255c15bec9443c19803b14fa08ff38762a6976b587065b69145e4982d20","bodySha256":"771530df97596ace2be7e5140a7a52f20e4c3fe237a9f1c41387cd7b56afc823","locators":{"bodyStartByte":33309,"bodyEndByte":33879,"bodyStartLine":1240,"bodyEndLine":1255,"containerStartLine":1239,"containerEndLine":1256},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:cname?_return_fields=canonical%2Cname%2Cview&_max_results=25","objectContext":{"objectName":"record:cname","modernReferenceSlug":"record-cname","legacyObjectPath":"objects/record.cname.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:cname","slug":"record-cname","sourcePath":"objects/record.cname.html"}},
  {"record":{"id":"99f2223b89e48b80afe898eb2ba97d5e2c0203e60655a3fcfe184bc0551d8b6a","sourcePath":"new/src/content/reference/objects/record-dhcid.md","fileSha256":"6a5ca2cd8749e77f202dc041f34c644455ff1f6255cd45bb47c5230d5093d4b6","bodySha256":"004937cb7bb35d1e609582d6b5f4ee5525dde1ff0f39381fb8d61824953854b4","locators":{"bodyStartByte":15160,"bodyEndByte":15636,"bodyStartLine":539,"bodyEndLine":549,"containerStartLine":538,"containerEndLine":550},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:dhcid?_return_fields=name%2Cview&_max_results=25","objectContext":{"objectName":"record:dhcid","modernReferenceSlug":"record-dhcid","legacyObjectPath":"objects/record.dhcid.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:dhcid","slug":"record-dhcid","sourcePath":"objects/record.dhcid.html"}},
  {"record":{"id":"7936994f841f00d2132dee11110ffc33bed0c7d1ad22de75319788fd21ecd7ea","sourcePath":"new/src/content/reference/objects/record-dhcid.md","fileSha256":"6a5ca2cd8749e77f202dc041f34c644455ff1f6255cd45bb47c5230d5093d4b6","bodySha256":"6d914f9802387ac3a81bc4b06bd0e16d4179d26cbbfdb7d59571c3794111ae20","locators":{"bodyStartByte":15773,"bodyEndByte":16331,"bodyStartLine":555,"bodyEndLine":570,"containerStartLine":554,"containerEndLine":571},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:dhcid?_return_fields=name%2Cview&_max_results=25","objectContext":{"objectName":"record:dhcid","modernReferenceSlug":"record-dhcid","legacyObjectPath":"objects/record.dhcid.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:dhcid","slug":"record-dhcid","sourcePath":"objects/record.dhcid.html"}},
  {"record":{"id":"4bd378d6d890bf53bc43abcfd4638abf8f0672fd457e448c9e2607f91845b40c","sourcePath":"new/src/content/reference/objects/record-dname.md","fileSha256":"be7be624b9cb3fe3c11bbee2874f60ace30fbeaf69314e4f61a2dec6e5f88a4a","bodySha256":"a3135f855fd79a43a0f33771c5badfd42de55f2d9ab9387e000f22c8349c7adc","locators":{"bodyStartByte":30861,"bodyEndByte":31346,"bodyStartLine":1171,"bodyEndLine":1181,"containerStartLine":1170,"containerEndLine":1182},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:dname?_return_fields=name%2Ctarget%2Cview&_max_results=25","objectContext":{"objectName":"record:dname","modernReferenceSlug":"record-dname","legacyObjectPath":"objects/record.dname.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:dname","slug":"record-dname","sourcePath":"objects/record.dname.html"}},
  {"record":{"id":"7ac77f48b31cbf6cb7588a764dae770b1548c3243bcde5e03431922473eba77c","sourcePath":"new/src/content/reference/objects/record-dname.md","fileSha256":"be7be624b9cb3fe3c11bbee2874f60ace30fbeaf69314e4f61a2dec6e5f88a4a","bodySha256":"ce2003dc6f9b02a58d2aed90298adfd90e4b70812605bd82106ff0d79e97ed55","locators":{"bodyStartByte":31483,"bodyEndByte":32050,"bodyStartLine":1187,"bodyEndLine":1202,"containerStartLine":1186,"containerEndLine":1203},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:dname?_return_fields=name%2Ctarget%2Cview&_max_results=25","objectContext":{"objectName":"record:dname","modernReferenceSlug":"record-dname","legacyObjectPath":"objects/record.dname.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:dname","slug":"record-dname","sourcePath":"objects/record.dname.html"}},
  {"record":{"id":"5dc3e73fe722be36c8836a30af3c6a45dd582f45b8f1f0bcd96c547a0b4f400b","sourcePath":"new/src/content/reference/objects/record-dnskey.md","fileSha256":"e9a6f659455e607da36ed4ce472c3cd2d0d2906fdddb5f62933552da20d271cf","bodySha256":"9e013a2edb3f42ee67af736935035cc912d486c9b24730901546ad487b60fb24","locators":{"bodyStartByte":21889,"bodyEndByte":22366,"bodyStartLine":810,"bodyEndLine":820,"containerStartLine":809,"containerEndLine":821},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:dnskey?_return_fields=name%2Cview&_max_results=25","objectContext":{"objectName":"record:dnskey","modernReferenceSlug":"record-dnskey","legacyObjectPath":"objects/record.dnskey.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:dnskey","slug":"record-dnskey","sourcePath":"objects/record.dnskey.html"}},
  {"record":{"id":"6fe17f969a68e4f9e6645c22d618749ee6395caf8e853d8ba7cfda9d4699a840","sourcePath":"new/src/content/reference/objects/record-dnskey.md","fileSha256":"e9a6f659455e607da36ed4ce472c3cd2d0d2906fdddb5f62933552da20d271cf","bodySha256":"57d637a97616473b661ea59c6e3bb5124636ff8f464a7177985129573b78b51e","locators":{"bodyStartByte":22503,"bodyEndByte":23062,"bodyStartLine":826,"bodyEndLine":841,"containerStartLine":825,"containerEndLine":842},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:dnskey?_return_fields=name%2Cview&_max_results=25","objectContext":{"objectName":"record:dnskey","modernReferenceSlug":"record-dnskey","legacyObjectPath":"objects/record.dnskey.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:dnskey","slug":"record-dnskey","sourcePath":"objects/record.dnskey.html"}},
  {"record":{"id":"aa1bc9533d96ec80ad074df49684093bd840272e0faf102b5c32468290e74978","sourcePath":"new/src/content/reference/objects/record-ds.md","fileSha256":"df038aa418e987e5f2ab0618f2dde872df6142d9c55c81fb1b8fb6a10bac1e59","bodySha256":"507ce3ee7f6e9fbc3c3d3f153776d7c24da5da4c6a9d16c6b5219a23c59a3e52","locators":{"bodyStartByte":22878,"bodyEndByte":23351,"bodyStartLine":840,"bodyEndLine":850,"containerStartLine":839,"containerEndLine":851},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:ds?_return_fields=name%2Cview&_max_results=25","objectContext":{"objectName":"record:ds","modernReferenceSlug":"record-ds","legacyObjectPath":"objects/record.ds.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:ds","slug":"record-ds","sourcePath":"objects/record.ds.html"}},
  {"record":{"id":"5aa4c7ea571fa5edbc77c1f50e50b4f9a4aed86f7943c0f9800c49ba0ee2391e","sourcePath":"new/src/content/reference/objects/record-ds.md","fileSha256":"df038aa418e987e5f2ab0618f2dde872df6142d9c55c81fb1b8fb6a10bac1e59","bodySha256":"7cc7f9ecb255e9a103645b00e2aade4db7922eae4703b8f5a4f10202438c2b0e","locators":{"bodyStartByte":23488,"bodyEndByte":24043,"bodyStartLine":856,"bodyEndLine":871,"containerStartLine":855,"containerEndLine":872},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:ds?_return_fields=name%2Cview&_max_results=25","objectContext":{"objectName":"record:ds","modernReferenceSlug":"record-ds","legacyObjectPath":"objects/record.ds.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:ds","slug":"record-ds","sourcePath":"objects/record.ds.html"}},
  {"record":{"id":"90f0db68edd0f6af0a7915f661c91b0e06db05d01daa08cc0af072344b7e63e7","sourcePath":"new/src/content/reference/objects/record-dtclbdn.md","fileSha256":"a77d37b09516e799127e7c693eb47cdfd0547a57c6f2324c8a098fc9fe4dd920","bodySha256":"1a12dde79545612be54aa13fde4690ee23d199a355f9c6f509ce3a7f54f736e1","locators":{"bodyStartByte":16449,"bodyEndByte":16944,"bodyStartLine":558,"bodyEndLine":568,"containerStartLine":557,"containerEndLine":569},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:dtclbdn?_return_fields=comment%2Cname%2Cview%2Czone&_max_results=25","objectContext":{"objectName":"record:dtclbdn","modernReferenceSlug":"record-dtclbdn","legacyObjectPath":"objects/record.dtclbdn.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:dtclbdn","slug":"record-dtclbdn","sourcePath":"objects/record.dtclbdn.html"}},
  {"record":{"id":"2839da3dc9c46718975413d04f0979f2f33ead00f087f188a0d9ddad3ffb1284","sourcePath":"new/src/content/reference/objects/record-dtclbdn.md","fileSha256":"a77d37b09516e799127e7c693eb47cdfd0547a57c6f2324c8a098fc9fe4dd920","bodySha256":"eb0eefad8bdc21d30f4c31a1f460d5d3b259ec6575d496db1c959b51754bc74b","locators":{"bodyStartByte":17081,"bodyEndByte":17658,"bodyStartLine":574,"bodyEndLine":589,"containerStartLine":573,"containerEndLine":590},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:dtclbdn?_return_fields=comment%2Cname%2Cview%2Czone&_max_results=25","objectContext":{"objectName":"record:dtclbdn","modernReferenceSlug":"record-dtclbdn","legacyObjectPath":"objects/record.dtclbdn.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:dtclbdn","slug":"record-dtclbdn","sourcePath":"objects/record.dtclbdn.html"}},
  {"record":{"id":"339551de5d24e8089887c8c9ad2735d40ef88d3511207c9190c601fed25a111f","sourcePath":"new/src/content/reference/objects/record-host-ipv4addr.md","fileSha256":"ed4a465b3c8a663c5976ca14242343efcd69a6ecef43f3553146045b0489ea4f","bodySha256":"d2ad466d742c69c0e5a837b7bf71b2fc838e59b5926843d752ace43fc7b9f451","locators":{"bodyStartByte":195123,"bodyEndByte":195638,"bodyStartLine":6194,"bodyEndLine":6204,"containerStartLine":6193,"containerEndLine":6205},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:host_ipv4addr?_return_fields=configure_for_dhcp%2Chost%2Cipv4addr%2Cmac&_max_results=25","objectContext":{"objectName":"record:host_ipv4addr","modernReferenceSlug":"record-host-ipv4addr","legacyObjectPath":"objects/record.host_ipv4addr.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:host_ipv4addr","slug":"record-host-ipv4addr","sourcePath":"objects/record.host_ipv4addr.html"}},
  {"record":{"id":"2229577f9f2108664870cf52bc9f2cce67c21aeb38c743f0f69b44e04e903d8a","sourcePath":"new/src/content/reference/objects/record-host-ipv4addr.md","fileSha256":"ed4a465b3c8a663c5976ca14242343efcd69a6ecef43f3553146045b0489ea4f","bodySha256":"2717f6a2629a6abfa199fd258c1bdb556916b5e214cec14e08f69867f3dbf3a8","locators":{"bodyStartByte":195775,"bodyEndByte":196372,"bodyStartLine":6210,"bodyEndLine":6225,"containerStartLine":6209,"containerEndLine":6226},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:host_ipv4addr?_return_fields=configure_for_dhcp%2Chost%2Cipv4addr%2Cmac&_max_results=25","objectContext":{"objectName":"record:host_ipv4addr","modernReferenceSlug":"record-host-ipv4addr","legacyObjectPath":"objects/record.host_ipv4addr.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:host_ipv4addr","slug":"record-host-ipv4addr","sourcePath":"objects/record.host_ipv4addr.html"}},
  {"record":{"id":"4529f1c93c72a202fece5c990cf598643d85d70655fb6feb0b778eb3bed11603","sourcePath":"new/src/content/reference/objects/record-host-ipv6addr.md","fileSha256":"aa77f9a74a63b7cad4f73566f7b5673b9e3a635a1f4f12a8267ead4e412cce1e","bodySha256":"8244edd80db337f986a86a8b3ce9d724409ed1fc38910d847f3f0e31e4128540","locators":{"bodyStartByte":194203,"bodyEndByte":194719,"bodyStartLine":6177,"bodyEndLine":6187,"containerStartLine":6176,"containerEndLine":6188},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:host_ipv6addr?_return_fields=configure_for_dhcp%2Cduid%2Chost%2Cipv6addr&_max_results=25","objectContext":{"objectName":"record:host_ipv6addr","modernReferenceSlug":"record-host-ipv6addr","legacyObjectPath":"objects/record.host_ipv6addr.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:host_ipv6addr","slug":"record-host-ipv6addr","sourcePath":"objects/record.host_ipv6addr.html"}},
  {"record":{"id":"62ff43523ad6c4803b771b84f191410ebe461de047c2ec14bac158882f1bbfa3","sourcePath":"new/src/content/reference/objects/record-host-ipv6addr.md","fileSha256":"aa77f9a74a63b7cad4f73566f7b5673b9e3a635a1f4f12a8267ead4e412cce1e","bodySha256":"568f61cdaf88438664de9feeae317549af0f6c19e0988a1c1e606d2d7ddb8e8b","locators":{"bodyStartByte":194856,"bodyEndByte":195454,"bodyStartLine":6193,"bodyEndLine":6208,"containerStartLine":6192,"containerEndLine":6209},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:host_ipv6addr?_return_fields=configure_for_dhcp%2Cduid%2Chost%2Cipv6addr&_max_results=25","objectContext":{"objectName":"record:host_ipv6addr","modernReferenceSlug":"record-host-ipv6addr","legacyObjectPath":"objects/record.host_ipv6addr.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:host_ipv6addr","slug":"record-host-ipv6addr","sourcePath":"objects/record.host_ipv6addr.html"}},
  {"record":{"id":"c0b1a18a3551aa09cfd9a3be7d89510b1d519756e858e92399da3bb897edbda2","sourcePath":"new/src/content/reference/objects/record-host.md","fileSha256":"1e705db96ee9f7db04ac1ce0ceac87f217180e77490a2f8f7113ec48bbc874d1","bodySha256":"c6d9138d3412ccae742a40004eab3788e0405215769404b6bd21addc27282878","locators":{"bodyStartByte":60733,"bodyEndByte":61232,"bodyStartLine":2290,"bodyEndLine":2300,"containerStartLine":2289,"containerEndLine":2301},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:host?_return_fields=ipv4addrs%2Cipv6addrs%2Cname%2Cview&_max_results=25","objectContext":{"objectName":"record:host","modernReferenceSlug":"record-host","legacyObjectPath":"objects/record.host.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:host","slug":"record-host","sourcePath":"objects/record.host.html"}},
  {"record":{"id":"e8c35570c64e6d23b40611e9f4bc3465d6a5f2f4b3621e516eeb9c052173df9a","sourcePath":"new/src/content/reference/objects/record-host.md","fileSha256":"1e705db96ee9f7db04ac1ce0ceac87f217180e77490a2f8f7113ec48bbc874d1","bodySha256":"0fe3e94cc5a2ccc6f780df56cf48f0399d4174931d0af85fafdd06340b88891d","locators":{"bodyStartByte":61369,"bodyEndByte":61950,"bodyStartLine":2306,"bodyEndLine":2321,"containerStartLine":2305,"containerEndLine":2322},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:host?_return_fields=ipv4addrs%2Cipv6addrs%2Cname%2Cview&_max_results=25","objectContext":{"objectName":"record:host","modernReferenceSlug":"record-host","legacyObjectPath":"objects/record.host.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:host","slug":"record-host","sourcePath":"objects/record.host.html"}},
  {"record":{"id":"6b666b608e83ea1c2a07d3e07fadd3bc8af7436297ae584a232fc89c2c2303cb","sourcePath":"new/src/content/reference/objects/record-https.md","fileSha256":"a08425eadfeb3cefba595313fe978d9ec62e78a0054d75a997b82b9d0b2e5d5a","bodySha256":"4da7054bf4bbc11a616ff25b74efc9c4299dda4e579256d5d79adc68170e0ede","locators":{"bodyStartByte":31897,"bodyEndByte":32398,"bodyStartLine":1206,"bodyEndLine":1216,"containerStartLine":1205,"containerEndLine":1217},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:https?_return_fields=name%2Cpriority%2Ctarget_name%2Cview&_max_results=25","objectContext":{"objectName":"record:https","modernReferenceSlug":"record-https","legacyObjectPath":"objects/record.https.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:https","slug":"record-https","sourcePath":"objects/record.https.html"}},
  {"record":{"id":"dc0b868f8075ea8780c0c6411f57bc4e67687707738e7aa567f0a0192070b9aa","sourcePath":"new/src/content/reference/objects/record-https.md","fileSha256":"a08425eadfeb3cefba595313fe978d9ec62e78a0054d75a997b82b9d0b2e5d5a","bodySha256":"e70712f5be77e237368fb7acdbd65a824e9f46baa93b8a1e327784fd21fee310","locators":{"bodyStartByte":32535,"bodyEndByte":33118,"bodyStartLine":1222,"bodyEndLine":1237,"containerStartLine":1221,"containerEndLine":1238},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:https?_return_fields=name%2Cpriority%2Ctarget_name%2Cview&_max_results=25","objectContext":{"objectName":"record:https","modernReferenceSlug":"record-https","legacyObjectPath":"objects/record.https.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:https","slug":"record-https","sourcePath":"objects/record.https.html"}},
  {"record":{"id":"25706df0eba6ea2f9f6a447117c6df55551b6e4e6ef9ee12eb01f8d6d1d68c33","sourcePath":"new/src/content/reference/objects/record-mx.md","fileSha256":"ca5d9bc8d92b602c19e2761dde70ed95a77b01852c86503b55b08d18abbea712","bodySha256":"b85bccc565e590fc41e9ebda79e6757c801b44b8bebbb3e8b28d66e4ca31e632","locators":{"bodyStartByte":34107,"bodyEndByte":34610,"bodyStartLine":1288,"bodyEndLine":1298,"containerStartLine":1287,"containerEndLine":1299},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:mx?_return_fields=mail_exchanger%2Cname%2Cpreference%2Cview&_max_results=25","objectContext":{"objectName":"record:mx","modernReferenceSlug":"record-mx","legacyObjectPath":"objects/record.mx.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:mx","slug":"record-mx","sourcePath":"objects/record.mx.html"}},
  {"record":{"id":"d58540fc4af816c6f745cf036fe4ad404d85dcfafe1b0f193e0fa66e55bceb21","sourcePath":"new/src/content/reference/objects/record-mx.md","fileSha256":"ca5d9bc8d92b602c19e2761dde70ed95a77b01852c86503b55b08d18abbea712","bodySha256":"6b173deeabc93465815c4cd5bb6cf3040908b7d0dce6024ed71d2c56a741c322","locators":{"bodyStartByte":34747,"bodyEndByte":35332,"bodyStartLine":1304,"bodyEndLine":1319,"containerStartLine":1303,"containerEndLine":1320},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:mx?_return_fields=mail_exchanger%2Cname%2Cpreference%2Cview&_max_results=25","objectContext":{"objectName":"record:mx","modernReferenceSlug":"record-mx","legacyObjectPath":"objects/record.mx.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:mx","slug":"record-mx","sourcePath":"objects/record.mx.html"}},
  {"record":{"id":"71757d01ef2b62b9941228a254a07c0842ccd3d93e7777c28be8dabbde66796a","sourcePath":"new/src/content/reference/objects/record-naptr.md","fileSha256":"a0f97ecbac474976f9c01bac0f21801cfaa817c52f7242d72a5ca18e1913eacc","bodySha256":"be86c63b31024fbddea24db780f499320aa853a61891daee94dff1af50727faa","locators":{"bodyStartByte":38227,"bodyEndByte":38726,"bodyStartLine":1460,"bodyEndLine":1470,"containerStartLine":1459,"containerEndLine":1471},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:naptr?_return_fields=name%2Corder%2Cpreference%2Cregexp&_max_results=25","objectContext":{"objectName":"record:naptr","modernReferenceSlug":"record-naptr","legacyObjectPath":"objects/record.naptr.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:naptr","slug":"record-naptr","sourcePath":"objects/record.naptr.html"}},
  {"record":{"id":"efc804ec58a605d51fbcfc80f9504ccd810015e6c687072461420cfb4f6a8d9d","sourcePath":"new/src/content/reference/objects/record-naptr.md","fileSha256":"a0f97ecbac474976f9c01bac0f21801cfaa817c52f7242d72a5ca18e1913eacc","bodySha256":"febcf8ac16c2ead48faa2e56e3b5c7b9247d2ec17ebfa4ef2744cdddce53c960","locators":{"bodyStartByte":38863,"bodyEndByte":39444,"bodyStartLine":1476,"bodyEndLine":1491,"containerStartLine":1475,"containerEndLine":1492},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:naptr?_return_fields=name%2Corder%2Cpreference%2Cregexp&_max_results=25","objectContext":{"objectName":"record:naptr","modernReferenceSlug":"record-naptr","legacyObjectPath":"objects/record.naptr.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:naptr","slug":"record-naptr","sourcePath":"objects/record.naptr.html"}},
  {"record":{"id":"e1d499c543043426edbfda1758c3a5e949203b738f65f0cd4e0a345c9bfda532","sourcePath":"new/src/content/reference/objects/record-ns.md","fileSha256":"8cc46b0f0469fc9445a5ed5c22734344dc1783a3f78094a12c7e758d886da0fe","bodySha256":"118da83686981a9a702534f602e0d5ee509f5180b98dbf33662e00795aa4a389","locators":{"bodyStartByte":20631,"bodyEndByte":21117,"bodyStartLine":731,"bodyEndLine":741,"containerStartLine":730,"containerEndLine":742},"language":"curl"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:ns?_return_fields=name%2Cnameserver%2Cview&_max_results=25","objectContext":{"objectName":"record:ns","modernReferenceSlug":"record-ns","legacyObjectPath":"objects/record.ns.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:ns","slug":"record-ns","sourcePath":"objects/record.ns.html"}},
  {"record":{"id":"e4972d1881c09035e9c55df33028487c8bef5de54fc9519660d7ee2261965048","sourcePath":"new/src/content/reference/objects/record-ns.md","fileSha256":"8cc46b0f0469fc9445a5ed5c22734344dc1783a3f78094a12c7e758d886da0fe","bodySha256":"f18619b2ac53622f3244d571b8dbd557ba2bedd233ea74404acf38a4310b2a4b","locators":{"bodyStartByte":21254,"bodyEndByte":21822,"bodyStartLine":747,"bodyEndLine":762,"containerStartLine":746,"containerEndLine":763},"language":"bash"},"literalUrl":"https://${WAPI_HOST}/wapi/v2.13.7/record:ns?_return_fields=name%2Cnameserver%2Cview&_max_results=25","objectContext":{"objectName":"record:ns","modernReferenceSlug":"record-ns","legacyObjectPath":"objects/record.ns.html","basis":"exact-source-path","operationTarget":"not-established"},"objectMetadata":{"objectName":"record:ns","slug":"record-ns","sourcePath":"objects/record.ns.html"}}
];
