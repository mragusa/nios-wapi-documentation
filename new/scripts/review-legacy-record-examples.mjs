import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hash } from "./inventory-active-search.mjs";
import { safePath, serialize } from "./inventory-documentation-examples.mjs";
import { pinnedMetadata } from "./review-legacy-dns-defaults.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
export const scriptPath = "new/scripts/review-legacy-record-examples.mjs";
export const artifactPath = "new/sources/legacy-record-example-review.json";
export const indexPath = "new/sources/documentation-example-inventory.json";
const requireThat = (ok, message) => { if (!ok) throw new Error(message); };
const same = (a, b) => serialize(a) === serialize(b);
const decode = bytes => new TextDecoder("utf-8", { fatal: true }).decode(bytes);

// Static source-review trust pins below; --write never refreshes them.
export function reviewSelection(index, pages) {
  requireThat(Array.isArray(index.records), "Missing index records");
  const ids = index.records.map(r => r.id);
  requireThat(ids.every(id => /^[a-f0-9]{64}$/.test(id)) && new Set(ids).size === ids.length, "Invalid or duplicate record IDs");
  requireThat(catalog.length === 10 && new Set(catalog.map(p => p.record.id)).size === 10, "Closed ten-ID catalog drift");
  for (const pin of pagePins) {
    const bytes = pages.get(pin.sourcePath);
    requireThat(Buffer.isBuffer(bytes) && hash(bytes) === pin.sha256, "Source hash mismatch: renewed source review required");
    const text = decode(bytes);
    requireThat(same([...new Set([...text.matchAll(/Infoblox WAPI ([0-9.]+) documentation/g)].map(m => m[1]))],
      ["2.13.7"]), "Source documentation version drift");
  }
  const selectedIds = new Set(catalog.map(p => p.record.id));
  // Other indexed records on these pages remain outside this closed review.
  const selected = index.records.filter(r => selectedIds.has(r.id));
  requireThat(selected.length === 10 && same(selected.map(r => r.id), catalog.map(p => p.record.id)),
    "Missing or reordered selected IDs");
  const records = catalog.map((pin, i) => {
    const r = selected[i], page = pages.get(r.sourcePath), l = r.locators;
    const source = pagePins.find(p => p.sourcePath === r.sourcePath);
    requireThat(source && same(pinnedMetadata(r), pin.record), "Pinned indexed metadata or selection drift");
    requireThat(r.sourcePopulation === "legacy-html" && r.kind === "pre" && r.fileSha256 === source.sha256,
      "Selected source binding drift");
    requireThat(same(r.sourceVersion, { value: "2.13.7", status: "verified-banner", evidence: "literal-documentation-banner" }) &&
      same(r.explicitRequestVersions, []) && same(r.method, { value: null, status: "unknown" }),
    "Source documentation/request version or method drift");
    const a = l.bodyStartByte, b = l.bodyEndByte;
    requireThat(Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b > a && b <= page.length, "Body byte bounds drift");
    requireThat(hash(page.subarray(a, b)) === r.bodySha256, "Body hash mismatch");
    const lineAt = byte => decode(page.subarray(0, byte)).split("\n").length;
    requireThat(lineAt(a) === l.bodyStartLine && lineAt(b) === l.bodyEndLine &&
      l.containerStartLine === l.bodyStartLine && l.containerEndLine === l.bodyEndLine, "Line locator drift");
    requireThat(hash(serialize([r.sourcePath, r.headingPath, r.kind, r.bodySha256]) + r.occurrence) === r.id,
      "Record identity drift");
    const context = pin.context;
    requireThat(context.startByte >= 0 && context.endByte <= a && context.endByte > context.startByte &&
      lineAt(context.startByte) === context.startLine && lineAt(context.endByte) === context.endLine &&
      context.endLine === l.bodyStartLine, "Context locator drift");
    const prefix = decode(page.subarray(context.startByte, context.endByte));
    requireThat(hash(prefix) === context.sha256 && prefix.startsWith(`<section id="${context.sectionAnchor}">`) &&
      prefix.includes(`id="${pin.objectName}.${pin.field}"`) && r.headingPath.includes("Fields"),
    "Field anchor/context drift");
    const fragment = pin.form === "insertion-object-function-fragment";
    if (fragment) {
      requireThat(["_object_function", "_parameters", "_object", "_result_field", "The following example"]
        .every(token => prefix.includes(token)), "Insertion explanation context drift");
      const caveat = pin.caveat;
      requireThat(caveat.startByte >= b && caveat.endByte > caveat.startByte && caveat.endByte <= page.length &&
        lineAt(caveat.startByte) === caveat.startLine && lineAt(caveat.endByte) === caveat.endLine,
      "Caveat locator drift");
      const prose = decode(page.subarray(caveat.startByte, caveat.endByte));
      requireThat(hash(prose) === caveat.sha256 &&
        prose.includes("Note this function call might not be valid for this particular") &&
        prose.includes("field, this is just an example."), "Authored caveat drift");
    } else {
      requireThat(pin.form === "property-default-illustration" && pin.caveat === null &&
        prefix.includes("<p><strong>Create</strong></p>\n<p>The default value is:</p>"),
      "Adjacent default context drift");
    }
    return {
      id: r.id, sourcePath: r.sourcePath, sourcePopulation: r.sourcePopulation,
      fileSha256: r.fileSha256, bodySha256: r.bodySha256, locators: r.locators,
      headingPath: r.headingPath, objectName: pin.objectName, field: pin.field, context,
      review: { status: "source-reviewed", basis: "closed-pinned-field-form-context" },
      form: pin.form, role: "neither-request-nor-response",
      authoredCaveat: fragment ? { status: "present", meaning: "May not be valid for this field; illustrative only",
        evidence: pin.caveat, establishesInvalidity: false } : { status: "not-applicable", establishesInvalidity: false },
      sourceVersion: r.sourceVersion, explicitRequestVersions: [],
      method: { value: null, status: "unknown" }, operationTarget: { value: null, status: "unknown" },
      validation: { syntax: "unknown", completeness: "unknown", runtime: "unknown",
        runnable: "not-established", schema: "unknown", wireMethod: "unknown", wireEffects: "unknown",
        security: "unknown", humanApproval: "unknown", invalid: "unknown", compatibility: "not-assessed" },
    };
  });
  return {
    schemaVersion: 1, checkpoint: "CP-22-LEGACY-RECORD-FORMS-01",
    scope: { selection: "Exactly ten pinned IDs on five legacy record pages; other indexed page records excluded",
      bodyStorage: "Metadata, hashes and locators only; no bodies or snippets",
      fullIndexHashRequired: false, trust: "Frozen source-page and indexed-record/context pins" },
    limitations: ["Passive source-form classification only; no execution, network, schema, safety or approval established.",
      "Insertion function names and Create/default prose establish no HTTP method, operation target or wire effects.",
      "Authored illustrative caveats are retained separately and do not establish invalidity.",
      "Documentation banner version is not a literal request version or compatibility proof.",
      "Repeated body hashes and occurrences retain distinct exact indexed identities."],
    stats: { selected: records.length, sourceFiles: 5,
      forms: { "insertion-object-function-fragment": 6, "property-default-illustration": 4 },
      sourceDocumentationVersions: { "2.13.7": 10 }, literalRequestVersionAbsent: 10,
      methodUnknown: 10, operationTargetUnknown: 10, authoredIllustrativeCaveats: 6 },
    records,
  };
}
export async function generate(repository = root) {
  const read = async relative => fs.readFile(await safePath(repository, relative));
  const [index, script, helper] = await Promise.all([indexPath, scriptPath, "new/scripts/review-legacy-dns-defaults.mjs"].map(read));
  const pages = new Map(await Promise.all(pagePins.map(async pin => [pin.sourcePath, await read(pin.sourcePath)])));
  return { ...reviewSelection(JSON.parse(index), pages), inputs: {
    script: { sourcePath: scriptPath, sha256: hash(script) },
    metadataHelper: { sourcePath: "new/scripts/review-legacy-dns-defaults.mjs", sha256: hash(helper) },
    index: { sourcePath: indexPath, binding: "selected-record-pins-only" }, pages: pagePins,
  } };
}
async function main() {
  const mode = process.argv[2] ?? "--check";
  requireThat(process.argv.length <= 3 && ["--write", "--check"].includes(mode), "Use --write or --check");
  const output = serialize(await generate());
  const target = await safePath(root, artifactPath, true);
  if (mode === "--write") await fs.writeFile(target, output);
  else requireThat(await fs.readFile(target, "utf8") === output, "Legacy record ledger drift; run --write");
  console.log(`${mode} ${artifactPath}: 10 source-reviewed forms (6 insertion fragments, 4 defaults); no execution`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => { console.error(error.message); process.exitCode = 1; });

// Frozen minimal metadata/context pins; no source bodies.
export const pagePins = [
  {
    "sourcePath": "current/10.113.21.71/wapidoc/objects/record.a.html",
    "sha256": "bff0892558cc23958f62939b3a7fdbe086035ebfef7582d595ad19f7b5cbaaff"
  },
  {
    "sourcePath": "current/10.113.21.71/wapidoc/objects/record.aaaa.html",
    "sha256": "bc11cc735cb0b7cc005cb4cdc86ff414035f1c1f9e64d80e36b77e1b1ae0be4c"
  },
  {
    "sourcePath": "current/10.113.21.71/wapidoc/objects/record.host_ipv4addr.html",
    "sha256": "e41a32af991ba10b9cfa0269a1e5b4288f9d62097a524113f3122a2543b09fe9"
  },
  {
    "sourcePath": "current/10.113.21.71/wapidoc/objects/record.host_ipv6addr.html",
    "sha256": "e35f8f9f594b2b6aece06ba1079a4af63d54f4b31729dba7ef589ffe5ac474bf"
  },
  {
    "sourcePath": "current/10.113.21.71/wapidoc/objects/record.ptr.html",
    "sha256": "28ac66f248d034e09f5345117133f0e9c9b52cac7d325efad545bf8521e68139"
  }
];
export const catalog = [
  {"objectName":"record:a","field":"ipv4addr","form":"insertion-object-function-fragment","record":{"id":"67532c9d93718fa7565cfdb225660ffceeb964508cab9a93c240b71dd442adf7","sourcePath":"current/10.113.21.71/wapidoc/objects/record.a.html","sourcePopulation":"legacy-html","fileSha256":"bff0892558cc23958f62939b3a7fdbe086035ebfef7582d595ad19f7b5cbaaff","kind":"pre","bodySha256":"05b44c999e5acc2f7d426e100e512a19d53a2921646fd776d558f422a9ef7d30","locators":{"bodyStartByte":21335,"bodyEndByte":22614,"bodyStartLine":426,"bodyEndLine":438,"containerStartLine":426,"containerEndLine":438},"headingPath":["record:a : DNS A record object.","Fields","ipv4addr"],"occurrence":1,"sourceVersion":{"value":"2.13.7","status":"verified-banner","evidence":"literal-documentation-banner"},"explicitRequestVersions":[],"method":{"value":null,"status":"unknown"}},"context":{"sectionAnchor":"ipv4addr","startByte":15958,"endByte":21264,"startLine":314,"endLine":426,"sha256":"9c92fa14309943574f315e4b44c22b2f3c549bb687c272bb442622e8b43c1301"},"caveat":{"startByte":22634,"endByte":22735,"startLine":440,"endLine":441,"sha256":"37d5c0956ed600657ea9b269d547c779abab1c3ea924858de2d403cb1e11e191"}},
  {"objectName":"record:aaaa","field":"ipv6addr","form":"insertion-object-function-fragment","record":{"id":"4d4ba93b35fabcc7855903dac2ed66ea9b9d374fdbd34d8528fb5c5c50acec76","sourcePath":"current/10.113.21.71/wapidoc/objects/record.aaaa.html","sourcePopulation":"legacy-html","fileSha256":"bc11cc735cb0b7cc005cb4cdc86ff414035f1c1f9e64d80e36b77e1b1ae0be4c","kind":"pre","bodySha256":"05b44c999e5acc2f7d426e100e512a19d53a2921646fd776d558f422a9ef7d30","locators":{"bodyStartByte":21611,"bodyEndByte":22890,"bodyStartLine":426,"bodyEndLine":438,"containerStartLine":426,"containerEndLine":438},"headingPath":["record:aaaa : DNS AAAA record object.","Fields","ipv6addr"],"occurrence":1,"sourceVersion":{"value":"2.13.7","status":"verified-banner","evidence":"literal-documentation-banner"},"explicitRequestVersions":[],"method":{"value":null,"status":"unknown"}},"context":{"sectionAnchor":"ipv6addr","startByte":16167,"endByte":21540,"startLine":314,"endLine":426,"sha256":"c2edbd13e921e1a66ae3eb3a861f129eb946935a37b7eb0dfd22aeb013d85cda"},"caveat":{"startByte":22910,"endByte":23011,"startLine":440,"endLine":441,"sha256":"37d5c0956ed600657ea9b269d547c779abab1c3ea924858de2d403cb1e11e191"}},
  {"objectName":"record:host_ipv4addr","field":"ipv4addr","form":"insertion-object-function-fragment","record":{"id":"ac72745c9cc5aead6c8091d361179454577cf5c3ef0857ae05ca8963b55af650","sourcePath":"current/10.113.21.71/wapidoc/objects/record.host_ipv4addr.html","sourcePopulation":"legacy-html","fileSha256":"e41a32af991ba10b9cfa0269a1e5b4288f9d62097a524113f3122a2543b09fe9","kind":"pre","bodySha256":"05b44c999e5acc2f7d426e100e512a19d53a2921646fd776d558f422a9ef7d30","locators":{"bodyStartByte":21194,"bodyEndByte":22473,"bodyStartLine":391,"bodyEndLine":403,"containerStartLine":391,"containerEndLine":403},"headingPath":["record:hostipv4addr : IPv4 Host address object.","Fields","ipv4addr"],"occurrence":1,"sourceVersion":{"value":"2.13.7","status":"verified-banner","evidence":"literal-documentation-banner"},"explicitRequestVersions":[],"method":{"value":null,"status":"unknown"}},"context":{"sectionAnchor":"ipv4addr","startByte":15759,"endByte":21123,"startLine":279,"endLine":391,"sha256":"46d7299b6c068f45e4dc90c04c167545bff3f255f7448822827f14f2188fbb46"},"caveat":{"startByte":22493,"endByte":22594,"startLine":405,"endLine":406,"sha256":"37d5c0956ed600657ea9b269d547c779abab1c3ea924858de2d403cb1e11e191"}},
  {"objectName":"record:host_ipv4addr","field":"logic_filter_rules","form":"property-default-illustration","record":{"id":"bb61f9dc0d82b3108ecef72808578ebea4991ddcb20f1aa3a92c2bb3deb0df29","sourcePath":"current/10.113.21.71/wapidoc/objects/record.host_ipv4addr.html","sourcePopulation":"legacy-html","fileSha256":"e41a32af991ba10b9cfa0269a1e5b4288f9d62097a524113f3122a2543b09fe9","kind":"pre","bodySha256":"1c96f8821e05733da63ea9658150ad8ac20bc6609c633e0f253ffb542f27c0fe","locators":{"bodyStartByte":25958,"bodyEndByte":26000,"bodyStartLine":467,"bodyEndLine":468,"containerStartLine":467,"containerEndLine":468},"headingPath":["record:hostipv4addr : IPv4 Host address object.","Fields","logicfilterrules"],"occurrence":1,"sourceVersion":{"value":"2.13.7","status":"verified-banner","evidence":"literal-documentation-banner"},"explicitRequestVersions":[],"method":{"value":null,"status":"unknown"}},"context":{"sectionAnchor":"logic-filter-rules","startByte":24849,"endByte":25887,"startLine":452,"endLine":467,"sha256":"4d8036ec62a67628ac503604f7c4a81f7f855de577ae6a1594ff69a68383f2ca"},"caveat":null},
  {"objectName":"record:host_ipv4addr","field":"options","form":"property-default-illustration","record":{"id":"e3fe96d669f98f217b826aa1341776f0b0b40298c0a68896dd2b973fca2e4c73","sourcePath":"current/10.113.21.71/wapidoc/objects/record.host_ipv4addr.html","sourcePopulation":"legacy-html","fileSha256":"e41a32af991ba10b9cfa0269a1e5b4288f9d62097a524113f3122a2543b09fe9","kind":"pre","bodySha256":"d347ed26130e94aad9272080f0665e3dd736ac1e283faa832550c8365f13ec93","locators":{"bodyStartByte":34375,"bodyEndByte":35074,"bodyStartLine":601,"bodyEndLine":606,"containerStartLine":601,"containerEndLine":606},"headingPath":["record:hostipv4addr : IPv4 Host address object.","Fields","options"],"occurrence":1,"sourceVersion":{"value":"2.13.7","status":"verified-banner","evidence":"literal-documentation-banner"},"explicitRequestVersions":[],"method":{"value":null,"status":"unknown"}},"context":{"sectionAnchor":"options","startByte":33323,"endByte":34304,"startLine":588,"endLine":601,"sha256":"d2b8f57aafa1bd5c29c17cd8fc4deed0ffd6db5ecf1fa141f34f17ac0b17497d"},"caveat":null},
  {"objectName":"record:host_ipv6addr","field":"ipv6addr","form":"insertion-object-function-fragment","record":{"id":"a8d924876db90ed5ecf9a6ec700d1eba5fb1b09cc2505b18c8db465b9f6fb80a","sourcePath":"current/10.113.21.71/wapidoc/objects/record.host_ipv6addr.html","sourcePopulation":"legacy-html","fileSha256":"e35f8f9f594b2b6aece06ba1079a4af63d54f4b31729dba7ef589ffe5ac474bf","kind":"pre","bodySha256":"05b44c999e5acc2f7d426e100e512a19d53a2921646fd776d558f422a9ef7d30","locators":{"bodyStartByte":20000,"bodyEndByte":21279,"bodyStartLine":393,"bodyEndLine":405,"containerStartLine":393,"containerEndLine":405},"headingPath":["record:hostipv6addr : IPv6 Host address object.","Fields","ipv6addr"],"occurrence":1,"sourceVersion":{"value":"2.13.7","status":"verified-banner","evidence":"literal-documentation-banner"},"explicitRequestVersions":[],"method":{"value":null,"status":"unknown"}},"context":{"sectionAnchor":"ipv6addr","startByte":14481,"endByte":19929,"startLine":281,"endLine":393,"sha256":"6fbd921ef603897271027b77576a401c568d1d4eb7e253eb7a6bf5344e8484ac"},"caveat":{"startByte":21299,"endByte":21400,"startLine":407,"endLine":408,"sha256":"37d5c0956ed600657ea9b269d547c779abab1c3ea924858de2d403cb1e11e191"}},
  {"objectName":"record:host_ipv6addr","field":"logic_filter_rules","form":"property-default-illustration","record":{"id":"e3599723eb3774e9d6d4c495823beb5a9a80d23a221dec47da0b2fb27b63e0c0","sourcePath":"current/10.113.21.71/wapidoc/objects/record.host_ipv6addr.html","sourcePopulation":"legacy-html","fileSha256":"e35f8f9f594b2b6aece06ba1079a4af63d54f4b31729dba7ef589ffe5ac474bf","kind":"pre","bodySha256":"1c96f8821e05733da63ea9658150ad8ac20bc6609c633e0f253ffb542f27c0fe","locators":{"bodyStartByte":26003,"bodyEndByte":26045,"bodyStartLine":491,"bodyEndLine":492,"containerStartLine":491,"containerEndLine":492},"headingPath":["record:hostipv6addr : IPv6 Host address object.","Fields","logicfilterrules"],"occurrence":1,"sourceVersion":{"value":"2.13.7","status":"verified-banner","evidence":"literal-documentation-banner"},"explicitRequestVersions":[],"method":{"value":null,"status":"unknown"}},"context":{"sectionAnchor":"logic-filter-rules","startByte":24894,"endByte":25932,"startLine":476,"endLine":491,"sha256":"cc365d31db3ad1446c79cea24c28af9e484ebb3efbc9b0348698145192afc090"},"caveat":null},
  {"objectName":"record:host_ipv6addr","field":"options","form":"property-default-illustration","record":{"id":"94af06f3ea15e6a23b017f36d06934c4506e86df7cfd3c8dba8f50bdc8dfcfc7","sourcePath":"current/10.113.21.71/wapidoc/objects/record.host_ipv6addr.html","sourcePopulation":"legacy-html","fileSha256":"e35f8f9f594b2b6aece06ba1079a4af63d54f4b31729dba7ef589ffe5ac474bf","kind":"pre","bodySha256":"d347ed26130e94aad9272080f0665e3dd736ac1e283faa832550c8365f13ec93","locators":{"bodyStartByte":32928,"bodyEndByte":33627,"bodyStartLine":616,"bodyEndLine":621,"containerStartLine":616,"containerEndLine":621},"headingPath":["record:hostipv6addr : IPv6 Host address object.","Fields","options"],"occurrence":1,"sourceVersion":{"value":"2.13.7","status":"verified-banner","evidence":"literal-documentation-banner"},"explicitRequestVersions":[],"method":{"value":null,"status":"unknown"}},"context":{"sectionAnchor":"options","startByte":31876,"endByte":32857,"startLine":603,"endLine":616,"sha256":"d1f03d372275dd5c79d8c7da823554531c639c03dd3c0046821bc54ef5402975"},"caveat":null},
  {"objectName":"record:ptr","field":"ipv4addr","form":"insertion-object-function-fragment","record":{"id":"a68f32329ad9c614437e91543ec93dd217be87a30de0933dfee263e8240ce4c7","sourcePath":"current/10.113.21.71/wapidoc/objects/record.ptr.html","sourcePopulation":"legacy-html","fileSha256":"28ac66f248d034e09f5345117133f0e9c9b52cac7d325efad545bf8521e68139","kind":"pre","bodySha256":"05b44c999e5acc2f7d426e100e512a19d53a2921646fd776d558f422a9ef7d30","locators":{"bodyStartByte":22584,"bodyEndByte":23863,"bodyStartLine":446,"bodyEndLine":458,"containerStartLine":446,"containerEndLine":458},"headingPath":["record:ptr : DNS PTR record object.","Fields","ipv4addr"],"occurrence":1,"sourceVersion":{"value":"2.13.7","status":"verified-banner","evidence":"literal-documentation-banner"},"explicitRequestVersions":[],"method":{"value":null,"status":"unknown"}},"context":{"sectionAnchor":"ipv4addr","startByte":17197,"endByte":22513,"startLine":334,"endLine":446,"sha256":"dd4f029a07f86fabde0584e7640b19d99621d3384bc52c145906462558a6d4a3"},"caveat":{"startByte":23883,"endByte":23984,"startLine":460,"endLine":461,"sha256":"37d5c0956ed600657ea9b269d547c779abab1c3ea924858de2d403cb1e11e191"}},
  {"objectName":"record:ptr","field":"ipv6addr","form":"insertion-object-function-fragment","record":{"id":"fe6e6c1b6a8a6fe09e5d94cd0ad7868a1957347863ccc9cc0b09eb62c51bf89f","sourcePath":"current/10.113.21.71/wapidoc/objects/record.ptr.html","sourcePopulation":"legacy-html","fileSha256":"28ac66f248d034e09f5345117133f0e9c9b52cac7d325efad545bf8521e68139","kind":"pre","bodySha256":"05b44c999e5acc2f7d426e100e512a19d53a2921646fd776d558f422a9ef7d30","locators":{"bodyStartByte":29733,"bodyEndByte":31012,"bodyStartLine":584,"bodyEndLine":596,"containerStartLine":584,"containerEndLine":596},"headingPath":["record:ptr : DNS PTR record object.","Fields","ipv6addr"],"occurrence":1,"sourceVersion":{"value":"2.13.7","status":"verified-banner","evidence":"literal-documentation-banner"},"explicitRequestVersions":[],"method":{"value":null,"status":"unknown"}},"context":{"sectionAnchor":"ipv6addr","startByte":24294,"endByte":29662,"startLine":472,"endLine":584,"sha256":"43ba7fdeef20df5295a328d00bc4c71ade5f8d120274cfa40cf3a40727ba2595"},"caveat":{"startByte":31032,"endByte":31133,"startLine":598,"endLine":599,"sha256":"37d5c0956ed600657ea9b269d547c779abab1c3ea924858de2d403cb1e11e191"}}
];
