import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { safeRead } from "./inventory-ea-search-evidence.mjs";
import { hash } from "./inventory-active-search.mjs";
import { memberIdentity, sourcePath as structureSourcePath, sourceSha256 as structureSourceSha256,
  metadataPath as structureMetadataPath } from "./inventory-structure-members.mjs";

export const artifactPath = "new/sources/wapi-coverage-populations.json";
export const inputs = {
  openapi: "new/src/openapi.json",
  objects: "new/src/data/objects.json",
  structures: "new/src/data/structures.json",
  structureMembers: "new/sources/wapi-2.13.7.structure-members.json",
  search: "new/sources/wapi-2.13.7.search-inventory.json",
  examples: "new/sources/documentation-example-inventory.json",
  ea: "new/sources/legacy-ea-example-review.json",
  historical: "new/sources/example-historical-version-review.json",
  modern: "new/sources/modern-read-example-review.json",
  gridDnsDefaults: "new/sources/legacy-dns-default-review.json",
  recordForms: "new/sources/legacy-record-example-review.json",
  preview: "new/sources/wapi-2.14.manifest.json",
  historicalSchema: "LIVE_LAB_CASE_MATRIX.json",
};
export function identity(...parts) {
  return parts.map(p => encodeURIComponent(String(p))).join("|");
}
function unique(records) {
  const seen = new Set();
  for (const r of records) {
    if (!r.id || seen.has(r.id)) throw new Error(`Missing or duplicate identity: ${r.id}`);
    seen.add(r.id);
  }
  return records.sort((a, b) => a.id.localeCompare(b.id, "en"));
}
function population(version, dimension, records, extra = {}) {
  return { id: identity(version, dimension), version, dimension, status: "INVENTORIED",
    applicableToScope: "Only the named source population; not all API behavior",
    count: records.length, eligibleForValidationLevels: {
      sourceAccounting: { count: records.length, rule: "Unique exact source identities only" },
      runnable: null, mock: null, liveRead: null, liveWrite: null, operational: null,
      reason: "No complete fixture, safety, authorization or executable-case review linked" },
    authorizedCount: null, executableCount: null, records: unique(records), ...extra };
}
function countMatches(actual, declared, label) {
  if (!Number.isInteger(declared) || declared < 0 || actual !== declared)
    throw new Error(`Declared count missing or drift: ${label}`);
}
export function reviewUnion(examples, ea, historical, modern, gridDnsDefaults, recordForms, indexHash) {
  unique([...examples].map(r => ({ ...r })));
  const index = new Map(examples.map(r => [r.id, r]));
  if (ea.inputs.index.sha256 !== indexHash || historical.baselineIndex.sha256 !== indexHash)
    throw new Error("Review index hash drift");
  const sets = [];
  for (const entries of [ea.records, historical.entries, modern.records, gridDnsDefaults.records, recordForms.records]) {
    if (!Array.isArray(entries)) throw new Error("Missing named review records array");
    unique([...entries].map(r => ({ ...r })));
    sets.push(new Set(entries.map(r => {
      const original = index.get(r.id);
      if (!original) throw new Error("Missing reviewed example ID");
      if ((r.fileSha256 ?? r.sourceSha256) !== original.fileSha256 ||
          r.bodySha256 !== original.bodySha256 || r.sourcePath !== original.sourcePath)
        throw new Error("Reviewed source hash drift");
      return r.id;
    })));
  }
  const [a, b, c, d, e] = sets;
  return { ea: a, historical: b, modern: c, gridDnsDefaults: d, recordForms: e,
    intersection: [...a].filter(id => b.has(id)).length,
    intersections: { eaHistorical: [...a].filter(id => b.has(id)).length,
      eaModern: [...a].filter(id => c.has(id)).length,
      historicalModern: [...b].filter(id => c.has(id)).length,
      allThree: [...a].filter(id => b.has(id) && c.has(id)).length,
      eaGridDnsDefaults: [...a].filter(id => d.has(id)).length,
      historicalGridDnsDefaults: [...b].filter(id => d.has(id)).length,
      modernGridDnsDefaults: [...c].filter(id => d.has(id)).length,
      allFour: [...a].filter(id => b.has(id) && c.has(id) && d.has(id)).length,
      eaRecordForms: [...a].filter(id => e.has(id)).length,
      historicalRecordForms: [...b].filter(id => e.has(id)).length,
      modernRecordForms: [...c].filter(id => e.has(id)).length,
      gridDnsDefaultsRecordForms: [...d].filter(id => e.has(id)).length,
      allFive: [...a].filter(id => b.has(id) && c.has(id) && d.has(id) && e.has(id)).length },
    union: new Set([...a, ...b, ...c, ...d, ...e]) };
}
export function validateStructureMembers(inventory, metadata, metadataHash, version) {
  if (!inventory || inventory.version !== version || inventory.completeSourceEnumeration !== true ||
      inventory.inputs?.source?.sourcePath !== structureSourcePath ||
      inventory.inputs.source.sha256 !== structureSourceSha256 ||
      JSON.stringify(inventory.inputs.source.sourceVersion) !== JSON.stringify({
        value: version, status: "verified-banner", evidence: "literal-documentation-banner" }) ||
      inventory.inputs?.metadata?.sourcePath !== structureMetadataPath ||
      !metadataHash || inventory.inputs.metadata.sha256 !== metadataHash ||
      !Array.isArray(inventory.structures))
    throw new Error("Structure-member source/version/metadata hash binding missing or drift");
  countMatches(inventory.structures.length, metadata.total, "enumerated structures");
  if (new Set(metadata.structures.map(s => s.name)).size !== metadata.total ||
      new Set(metadata.structures.map(s => s.anchor)).size !== metadata.total)
    throw new Error("Duplicate declared structure names/anchors");
  const byName = new Map(inventory.structures.map(s => [s.structureName, s]));
  if (byName.size !== metadata.total) throw new Error("Duplicate structure-member parent identities");
  const members = [], ids = new Set(), anchors = new Set();
  let uniqueNames = 0, gapCount = 0, duplicateGroups = 0;
  for (const declared of metadata.structures) {
    const s = byName.get(declared.name);
    if (!s || s.id !== identity(version, "structure", declared.name) || s.structureAnchor !== declared.anchor ||
        !s.sourceSectionAnchor || !Array.isArray(s.members) || s.members.length === 0)
      throw new Error("Structure-member parent name/anchor set drift");
    countMatches(s.members.length, declared.fieldCount, "per-structure source members");
    countMatches(s.members.length, s.declaredFieldCount, "member declared field count");
    countMatches(s.members.length, s.declaredOccurrenceCount, "member occurrences");
    countMatches(s.members.length, s.uniqueSourceMemberCount, "unique anchored source members");
    const names = new Map();
    for (const m of s.members) {
      const l = m.locators;
      if (!m.definitionAnchor || m.id !== memberIdentity(version, declared.name, m.definitionAnchor) ||
          ids.has(m.id) || anchors.has(m.definitionAnchor) || m.version !== version || m.structureName !== declared.name ||
          m.structuralParentAnchor !== declared.anchor || !m.fieldSectionAnchor ||
          m.sourcePath !== structureSourcePath || m.fileSha256 !== structureSourceSha256 ||
          JSON.stringify(m.sourceVersion) !== JSON.stringify(inventory.inputs.source.sourceVersion) ||
          !/^[a-f0-9]{64}$/.test(m.definitionSha256 ?? "") ||
          !l || Object.values(l).some(n => !Number.isInteger(n) || n < 0) ||
          !(l.fieldSectionStartByte <= l.definitionStartByte && l.definitionStartByte <= l.dtStartByte &&
            l.dtStartByte < l.dtEndByte && l.dtEndByte <= l.definitionEndByte &&
            l.definitionEndByte <= l.fieldSectionEndByte && l.fieldSectionEndByte <= inventory.inputs.source.byteLength &&
            l.definitionStartLine > 0 && l.definitionStartLine <= l.dtStartLine &&
            l.dtStartLine <= l.dtEndLine && l.dtEndLine <= l.definitionEndLine) ||
          !Array.isArray(m.gaps) ||
          JSON.stringify(m.correspondence) !== JSON.stringify({ api: "unknown", schema: "unknown", live: "unknown", runnable: "not-established" }))
        throw new Error("Structure-member identity/source/locator/unknown-stage drift");
      ids.add(m.id); anchors.add(m.definitionAnchor);
      if (m.memberSourceName !== null) {
        if (typeof m.memberSourceName !== "string" || !m.memberSourceName ||
            m.sourceQualifiedName !== identity(version, declared.name, m.memberSourceName))
          throw new Error("Source-qualified member name drift");
        if (!names.has(m.memberSourceName)) names.set(m.memberSourceName, []);
        names.get(m.memberSourceName).push(m.id);
        if (m.sourceNameOccurrence !== names.get(m.memberSourceName).length) throw new Error("Source name occurrence drift");
      } else if (m.sourceQualifiedName !== null || m.sourceNameOccurrence !== null)
        throw new Error("Unknown source name was promoted");
      const expectedGaps = [];
      if (m.memberSourceName === null) expectedGaps.push("ambiguous-or-missing-authored-descname");
      if (!m.definitionAnchor.startsWith(declared.name + ".")) expectedGaps.push("DT-prefix-differs-from-structure-name");
      else if (m.memberSourceName && m.definitionAnchor.slice(declared.name.length + 1) !== m.memberSourceName)
        expectedGaps.push("authored-descname-differs-from-DT-suffix");
      if (JSON.stringify(m.gaps) !== JSON.stringify(expectedGaps)) throw new Error("Source member label/anchor gap drift");
      members.push(m);
    }
    const duplicates = [...names].filter(([, entries]) => entries.length > 1)
      .map(([name, memberIds]) => ({ name, declaredOccurrenceCount: memberIds.length, memberIds }));
    const gaps = s.members.flatMap(m => m.gaps.map(kind => ({ memberId: m.id, kind })));
    if (JSON.stringify(duplicates) !== JSON.stringify(s.duplicateSourceNames) || JSON.stringify(gaps) !== JSON.stringify(s.gaps))
      throw new Error("Structure-member duplicate/gap accounting drift");
    countMatches(names.size, s.uniqueQualifiedNameCount, "unique source-qualified member names");
    uniqueNames += names.size; gapCount += gaps.length; duplicateGroups += duplicates.length;
  }
  countMatches(inventory.structures.length, inventory.stats?.structures, "member inventory structures");
  countMatches(members.length, inventory.stats?.nestedMemberSections, "nested member sections");
  countMatches(members.length, inventory.stats?.declaredOccurrenceCount, "total member occurrences");
  countMatches(ids.size, inventory.stats?.uniqueSourceMemberCount, "total source member identities");
  countMatches(uniqueNames, inventory.stats?.uniqueQualifiedNameCount, "total source-qualified names");
  countMatches(gapCount, inventory.stats?.sourceNameGapCount, "source-name gaps");
  countMatches(duplicateGroups, inventory.stats?.duplicateSourceNameGroups, "duplicate source-name groups");
  return { byName, members, uniqueNames, gapCount, duplicateGroups };
}
export function buildPopulations(data, sources) {
  const { openapi: api, objects, structures, structureMembers, search, examples, ea, historical, modern, gridDnsDefaults, recordForms, preview, historicalSchema } = data;
  const version = api.info.version;
  if (version !== "2.13.7" || search.version !== version || preview.version !== "2.14" ||
      historicalSchema.scope.liveWapiVersion !== "2.14")
    throw new Error("Source version drift");
  if (!/^[a-f0-9]{40}$/.test(preview.commit ?? "")) throw new Error("Missing preview commit binding");
  countMatches(new Set(objects.map(o => o.objectName)).size, api["x-wapi-source"]?.objectCount, "active objects");
  countMatches(objects.length, search.stats?.generatedObjects, "search generated objects");
  const objectNames = objects.map(o => o.objectName).sort();
  const searchNames = search.objects.map(o => o.name).sort();
  if (JSON.stringify(objectNames) !== JSON.stringify(searchNames)) throw new Error("Search object set drift");
  if (!sources.objects?.sha256 || search.source?.generatedObjects?.sha256 !== sources.objects.sha256)
    throw new Error("Search generated objects hash binding missing or drift");
  countMatches(structures.structures.length, structures.total, "structures");
  for (const s of structures.structures)
    if (!Number.isInteger(s.fieldCount) || s.fieldCount < 0) throw new Error("Invalid structure fieldCount");
  if (!sources.structureMembers?.sha256) throw new Error("Missing structure-member inventory input hash");
  const enumerated = validateStructureMembers(structureMembers, structures, sources.structures?.sha256, version);
  countMatches(examples.records.length, examples.stats?.extractedBlocks, "example blocks");
  const exampleGroups = examples.records.reduce((counts, r) => {
    counts[r.sourcePopulation] = (counts[r.sourcePopulation] ?? 0) + 1; return counts;
  }, {});
  if (!examples.stats?.blockPopulations) throw new Error("Missing example population counts");
  for (const group of new Set([...Object.keys(exampleGroups), ...Object.keys(examples.stats.blockPopulations)]))
    countMatches(exampleGroups[group] ?? 0, examples.stats.blockPopulations[group], `example population ${group}`);
  countMatches(ea.records.length, ea.stats?.selected, "EA selected");
  countMatches(historical.entries.length, historical.stats?.selectedBlocks, "historical selected");
  countMatches(modern.records.length, modern.stats?.selected, "modern selected");
  countMatches(gridDnsDefaults.records.length, gridDnsDefaults.stats?.selected, "grid DNS defaults selected");
  countMatches(recordForms.records.length, recordForms.stats?.selected, "record forms selected");
  const reviews = reviewUnion(examples.records, ea, historical, modern, gridDnsDefaults, recordForms, sources.examples.sha256);
  const populations = [];
  populations.push(population(version, "objects", objects.map(o => ({
    id: identity(version, "object", o.objectName), name: o.objectName,
    documentedGenerationFlags: { canCreate: o.canCreate, canUpdate: o.canUpdate, canDelete: o.canDelete },
    flagsAreAuthorization: false,
  }))));
  const fields = [], groups = {};
  for (const object of search.objects) for (const [group, details] of Object.entries(object.groups)) {
    groups[group] ??= 0;
    for (const field of details.fields) {
      if (field.id !== `${version}:${object.name}:${group}:${field.name}`) throw new Error("Field identity drift");
      groups[group]++;
      fields.push({ id: field.id, object: object.name, group, name: field.name,
        sourceSha256: field.sourceSha256, sourceReference: field.sourceReference });
    }
  }
  countMatches(fields.length, search.stats?.eligibleFields, "eligible fields");
  if (!search.stats?.fieldsByGroup) throw new Error("Missing declared field group counts");
  for (const group of new Set([...Object.keys(groups), ...Object.keys(search.stats.fieldsByGroup)]))
    countMatches(groups[group] ?? 0, search.stats.fieldsByGroup[group], `field group ${group}`);
  populations.push(population(version, "documented-object-field-entries", fields, {
    groupCounts: groups, parseGapCount: search.gaps.length, gaps: search.gaps,
    exclusions: search.exclusions, completeSemanticParsing: false,
    versionProof: { activeOpenApi: version, searchInventory: search.version, preservedSnapshot: search.source },
  }));
  populations.push(population(version, "structures", structures.structures.map(s => ({
    id: identity(version, "structure", s.name), name: s.name, declaredFieldCount: s.fieldCount,
    memberIds: enumerated.byName.get(s.name).members.map(m => m.id), membersEnumerated: true,
    reason: "Exact anchored source definitions only; API/schema correspondence remains unknown",
    methodCapabilities: null,
  })), { declaredTotal: structures.total,
    declaredFieldCount: structures.structures.reduce((n, s) => n + s.fieldCount, 0),
    exactMemberPopulation: enumerated.members.length, sourceAccountingOnly: true }));
  populations.push(population(version, "structure-member-entries", enumerated.members.map(m => ({ ...m })), {
    declaredOccurrenceCount: enumerated.members.length, uniqueSourceMemberCount: enumerated.members.length,
    uniqueQualifiedNameCount: enumerated.uniqueNames, duplicateSourceNameGroups: enumerated.duplicateGroups,
    sourceNameGapCount: enumerated.gapCount, completeSourceEnumeration: true, sourceAccountingOnly: true,
    source: structureMembers.inputs.source, metadataBinding: structureMembers.inputs.metadata,
    apiSchemaCorrespondence: "unknown", nestedReferencesFlattened: false,
  }));
  const operations = [], functions = [], functionFields = [], supported = [], duplicateOccurrences = [];
  let declaredFunctionFieldOccurrences = 0;
  const missingMemberLists = [];
  for (const [route, item] of Object.entries(api.paths)) {
    const context = route === "/{object_reference}" ? "reference" :
      /^\/[^/{]+$/.test(route) ? "collection" : "generic";
    const object = context === "collection" ? route.slice(1) : null;
    for (const method of ["get", "put", "post", "delete", "patch", "head", "options", "trace"]) {
      const op = item[method];
      if (!op) continue;
      operations.push({ id: identity(version, "operation", route, method), path: route, method,
        operationId: op.operationId ?? null, context, object,
        documentedCreateGenerationFlag: context === "collection" && method === "post"
          ? objects.find(o => o.objectName === object)?.canCreate ?? null : null,
        postSemantics: method === "post" ? (op["x-wapi-functions"] ? "query-dispatched-functions; not CRUD proof" : "documented POST; not authorization") : null });
      if (object) supported.push({ id: identity(version, "supported-context", route, method, object),
        object, path: route, method, context,
        createSupported: method === "post" ? objects.find(o => o.objectName === object)?.canCreate ?? null : null });
      for (const name of op["x-wapi-supported-objects"] ?? [])
        supported.push({ id: identity(version, "supported-context", route, method, name), object: name, path: route, method, context });
      // Generic/reference dispatch catalogs repeat object functions: do not count them again.
      if (context !== "collection" || method !== "post") continue;
      for (const f of op["x-wapi-functions"] ?? []) {
        const id = identity(version, object, "function", f.name, "collection-post");
        for (const direction of ["input", "output"]) {
          if (f[`${direction}Fields`] == null)
            missingMemberLists.push({ functionId: id, direction, reason: "Declared member list missing; population unknown" });
          else if (!Array.isArray(f[`${direction}Fields`])) throw new Error("Invalid declared function member list");
          const names = f[`${direction}Fields`] ?? [];
          declaredFunctionFieldOccurrences += names.length;
          for (const name of new Set(names)) {
            const count = names.filter(n => n === name).length;
            if (count > 1) duplicateOccurrences.push({
              functionId: id, object, function: f.name, context: "collection-post", direction, name,
              schemaPointer: f[`${direction}Schema`] ?? null, declaredOccurrenceCount: count,
              uniqueQualifiedMemberCount: 1, reason: "source-declared-duplicate-member-occurrence; not repaired",
            });
          }
        }
        functions.push({ id, object, name: f.name, path: route, method, context: "collection-post",
          inputSchemaPointer: f.inputSchema ?? null, outputSchemaPointer: f.outputSchema ?? null,
          inputFieldCount: f.inputFields?.length ?? null, outputFieldCount: f.outputFields?.length ?? null,
          duplicateDeclaredFieldNames: Object.fromEntries(["input", "output"].map(direction => [
            direction, [...new Set((f[`${direction}Fields`] ?? []).filter((name, i, names) => names.indexOf(name) !== i))],
          ])) });
        for (const direction of ["input", "output"]) for (const name of new Set(f[`${direction}Fields`] ?? []))
          functionFields.push({ id: identity(version, object, "function", f.name, "collection-post", direction, name),
            functionId: id, direction, name, schemaPointer: f[`${direction}Schema`] ?? null });
      }
    }
  }
  populations.push(population(version, "path-method-entries", operations, {
    pathCount: Object.keys(api.paths).length,
    genericReferencePathCount: Object.keys(api.paths).filter(p => p.startsWith("/{")).length,
    documentedSupportedContextCounts: api["x-wapi-source"],
    countsAreTestedOperations: false,
  }));
  populations.push(population(version, "supported-object-method-contexts", supported));
  if (api["x-wapi-source"]?.functionCount !== undefined &&
      (functions.length !== api["x-wapi-source"].functionCount ||
       (api["x-wapi-source"].functionObjectCount !== undefined &&
        new Set(functions.map(f => f.object)).size !== api["x-wapi-source"].functionObjectCount)))
    throw new Error("Declared function count drift");
  populations.push(population(version, "query-dispatched-functions", functions, {
    objectCount: new Set(functions.map(f => f.object)).size,
    globalAndReferenceCatalogsExcluded: true, missingSchemasAreUnknown: true,
  }));
  populations.push(population(version, "function-field-entries", functionFields, {
    declaredOccurrenceCount: missingMemberLists.length ? null : declaredFunctionFieldOccurrences,
    knownDeclaredOccurrenceCount: declaredFunctionFieldOccurrences,
    uniqueQualifiedMemberCount: functionFields.length,
    completeMemberPopulation: missingMemberLists.length === 0,
    missingMemberLists,
    sourceOccurrenceGaps: duplicateOccurrences,
  }));
  populations.push(population("source-scoped", "documentation-examples", examples.records.map(r => ({
    id: identity("example", r.sourceVersion.value ?? "unknown", r.id), originalId: r.id,
    sourcePopulation: r.sourcePopulation, sourceVersion: r.sourceVersion,
    explicitRequestVersions: r.explicitRequestVersions,
     eaFormSourceReview: reviews.ea.has(r.id), historicalContextSourceReview: reviews.historical.has(r.id),
     modernFormSourceReview: reviews.modern.has(r.id),
     gridDnsDefaultsSourceReview: reviews.gridDnsDefaults.has(r.id),
     recordFormsSourceReview: reviews.recordForms.has(r.id),
     hasAnySourceReview: reviews.union.has(r.id),
   })), { reviewUnionScope: "Only EA form, historical context, modern form, grid DNS defaults and legacy record forms ledgers consumed here; not all repository reviews",
    sourceReviewCounts: { ea: reviews.ea.size, historical: reviews.historical.size, modern: reviews.modern.size,
    gridDnsDefaults: reviews.gridDnsDefaults.size,
    recordForms: reviews.recordForms.size,
    intersections: reviews.intersections,
    intersection: reviews.intersection, hasAnySourceReview: reviews.union.size,
    unionByPopulation: examples.records.filter(r => reviews.union.has(r.id)).reduce((a, r) => {
      a[r.sourcePopulation] = (a[r.sourcePopulation] ?? 0) + 1; return a;
    }, {}),
    notInListedReviewsByPopulation: examples.records.filter(r => !reviews.union.has(r.id)).reduce((a, r) => {
      a[r.sourcePopulation] = (a[r.sourcePopulation] ?? 0) + 1; return a;
    }, {}),
    eaFormStageRemaining: examples.records.filter(r => !reviews.ea.has(r.id)).reduce((a, r) => {
      a[r.sourcePopulation] = (a[r.sourcePopulation] ?? 0) + 1; return a;
    }, {}),
    historicalByPopulation: examples.records.filter(r => reviews.historical.has(r.id)).reduce((a, r) => {
      a[r.sourcePopulation] = (a[r.sourcePopulation] ?? 0) + 1; return a;
    }, {}),
    modernByPopulation: examples.records.filter(r => reviews.modern.has(r.id)).reduce((a, r) => {
      a[r.sourcePopulation] = (a[r.sourcePopulation] ?? 0) + 1; return a;
    }, {}),
    modernFormStageRemaining: examples.records.filter(r => !reviews.modern.has(r.id)).reduce((a, r) => {
      a[r.sourcePopulation] = (a[r.sourcePopulation] ?? 0) + 1; return a;
    }, {}),
    gridDnsDefaultsByPopulation: examples.records.filter(r => reviews.gridDnsDefaults.has(r.id)).reduce((a, r) => {
      a[r.sourcePopulation] = (a[r.sourcePopulation] ?? 0) + 1; return a;
    }, {}),
    gridDnsDefaultsStageRemaining: examples.records.filter(r => !reviews.gridDnsDefaults.has(r.id)).reduce((a, r) => {
      a[r.sourcePopulation] = (a[r.sourcePopulation] ?? 0) + 1; return a;
    }, {}),
    recordFormsByPopulation: examples.records.filter(r => reviews.recordForms.has(r.id)).reduce((a, r) => {
      a[r.sourcePopulation] = (a[r.sourcePopulation] ?? 0) + 1; return a;
    }, {}),
    recordFormsStageRemaining: examples.records.filter(r => !reviews.recordForms.has(r.id)).reduce((a, r) => {
      a[r.sourcePopulation] = (a[r.sourcePopulation] ?? 0) + 1; return a;
    }, {}) }, globallyUnreviewedCount: null,
    reviewIsSemanticValidationOrRunnable: false, exclusions: examples.scope.excluded }));
  populations.push(population(preview.version, "preview-manifest-categories", preview.categories.map(c => ({
    id: identity(preview.version, "category", c.category), name: c.category,
    sourceSha256: c.sha256, expectedObjects: c.expectedObjects,
  })), { commit: preview.commit, expectedObjectCount: new Set(preview.categories.flatMap(c => c.expectedObjects)).size,
    allFieldsDenominator: null, reason: "Schema occurrences are not an all-fields population" }));
  populations.push(population(historicalSchema.scope.liveWapiVersion, "historical-schema-summary", [], {
    count: null, denominators: historicalSchema.denominators, completeRuntimePopulation: false,
    blockedRootNames: null, blockedNamesReason: "Tracked matrix establishes count only, not exact names",
    selectedCaseIds: historicalSchema.scope.caseIds, selectedCasesAreCompletePopulation: false,
  }));
  return { formatVersion: 1, checkpoint: "Pass49-CP-03-STRUCT-MEMBERS-01", sources, populations,
    limitations: ["Source accounting only; no global coverage percentage or runtime denominator.",
      "Active, preview and historical schema populations are distinct; blocked items are not validated.",
      "No private inputs, live requests, credentials, or example bodies are consumed."] };
}
export async function generate(read) {
  const data = {}, sources = {};
  for (const [name, sourcePath] of Object.entries(inputs)) {
    const bytes = await read(sourcePath);
    data[name] = JSON.parse(bytes);
    sources[name] = { sourcePath, sha256: hash(bytes) };
  }
  return buildPopulations(data, sources);
}
async function main() {
  const mode = process.argv[2] ?? "--check";
  if (process.argv.length > 3 || !["--write", "--check"].includes(mode)) throw new Error("Use --write or --check");
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const result = await generate(relative => safeRead(root, relative));
  const bytes = JSON.stringify(result, null, 2) + "\n";
  if (mode === "--write") {
    for (const relative of ["new", "new/sources", artifactPath]) {
      try { if ((await fs.lstat(path.join(root, relative))).isSymbolicLink()) throw new Error("Symlink output"); }
      catch (e) { if (e.code !== "ENOENT" || relative !== artifactPath) throw e; }
    }
    await fs.writeFile(path.join(root, artifactPath), bytes);
  } else if ((await safeRead(root, artifactPath)).toString() !== bytes) throw new Error("Population artifact drift; run --write");
  console.log(JSON.stringify(result.populations.map(p => ({ dimension: p.dimension, version: p.version, count: p.count }))));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(e => { console.error(e.message); process.exitCode = 1; });
