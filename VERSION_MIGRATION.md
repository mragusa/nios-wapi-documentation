# WAPI Version Migration Checklist

Use this checklist when importing a newer WAPI documentation source into the
modern documentation system. The current generator uses legacy HTML. The
approved target for WAPI 2.14 is the pinned official Infoblox OpenAPI
specifications, supplemented by source-specific operational evidence.
Selecting that source does not itself complete the cutover.
Preserve the original HTML baseline and distinguish source coverage from
runtime compatibility and field-level operational validation.

## Preconditions

| Requirement | Notes |
| --- | --- |
| Target source | Use a complete legacy export or a pinned official specification set with documented coverage limits. WAPI 2.14 uses the latter approach. |
| Version scope | Record the source WAPI version, target WAPI version, appliance build, and export date. |
| Review branch | Use a dedicated branch so generated churn is isolated from unrelated work. |
| Credentials | Do not include live credentials, appliance hostnames, cookies, logs, or screenshots in the import. |

## Import Steps

### Official-specification path for WAPI 2.14

1. Lock each category source to an exact upstream commit, URL, version, byte
   count, and SHA-256 hash. Acquire inputs explicitly; normal builds must verify
   local inputs without silently fetching or falling back to legacy content.
2. Preserve the native schema dialect, alternatives, references, and operation
   contexts. The flattened version-comparison report is not a generation model.
3. Record missing required-field lists as unspecified, not evidence that creates
   have no required fields. Validate imported examples against their schemas
   before presenting them as executable.
4. Reconcile all source objects against the legacy inventory. Objects absent
   from the selected specification are coverage gaps unless independent evidence
   establishes removal. Keep historical content visibly version-qualified.
5. Record source-reviewed operational claims individually with source titles,
   URLs, version scope, and unresolved conflicts. Do not blanket-label every
   field as validated because its description came from an official schema.
6. Cut over generators, reference pages, OpenAPI, examples, Explorer settings,
   source-aware validators, and provenance together after their checks pass.
7. Review licensing and redistribution before vendoring upstream payloads.
   A pinned input manifest and an ignored local cache do not establish
   publication approval for derived documentation.

### Legacy HTML export path

1. Place the new legacy export outside `current/10.113.21.71/wapidoc/` until the migration strategy is reviewed.
2. Set `LEGACY_WAPI_DOCS_DIR` to the candidate export path for trial generation and parity checks.
3. Run `npm run generate` from `new/` and inspect generator failures before rebuilding the static site.
4. Review object count, structure count, function count, supplemental pages, anchors, and extracted field metadata changes.
5. Update object taxonomy rules, structure categorization, OpenAPI generation, and validation expectations only when source evidence requires it.
6. Run `npm run build` from `new/` after source and generator updates are stable.
7. Review generated Markdown, rendered HTML, `openapi.json`, and Pagefind churn as generated output.
8. Update project documentation with the new version scope, limitations, validation counts, and migration findings.

## Required Validation

Run these commands before review:

```bash
cd new
npm run build
npm run validate
npm run check:examples:compile
cd ..
git diff --check
git diff --name-only -- current/10.113.21.71/wapidoc
git status --short --branch --untracked-files=all
```

The legacy diff command should produce no output unless the migration explicitly includes a reviewed replacement of the immutable baseline. Do not replace the baseline in the same change as exploratory generator work.

### Supplementary appliance-source assessment

The supplied WAPI 2.14 HTML export can be compared with the preserved baseline
and the pinned specification without switching active generators:

```bash
cd new
npm run test:appliance-snapshot
node scripts/compare-appliance-snapshot.mjs
```

The offline report records hashes, inventory differences, and bounded metadata
extraction limits. Zero object-heading parse gaps does not mean every schema
constraint, function, or enum was parsed or semantically verified.

The approved function-enum preview package and its exact scope are recorded
in [WAPI_214_FUNCTION_CORRECTION_PROPOSAL.md](WAPI_214_FUNCTION_CORRECTION_PROPOSAL.md).
It leaves 44 enum diagnostics on three unresolved function-input nodes and
58 independently tracked serialization-shape blockers. Its approval is not
permission to change those remaining nodes or switch the active version.

The separate [Java consumer investigation](JAVA_CONSUMER_INVESTIGATION.md)
tracks generated-client compiler failures without changing response
alternatives or treating the advisory consumer-matrix exit status as a
successful Java compilation.

With environment credentials configured, `npm run live:assess:wapi214` runs a
lab-host-restricted, GET-only assessment of selected schemas and record reads.
It enforces time and response-size bounds and writes sanitized evidence under
ignored `test-results/live-wapi214/`. Any HTTP failure produces a nonzero exit;
unadvertised objects are explicitly skipped, not classified as removed.
Certificate verification is enabled unless the lab-only TLS flag is explicitly
set. A bypassed certificate check is not release-grade server identity
verification. Do not expand this assessment into mutation or restart testing
without a disposable-resource plan and explicit approval.

Schema observations can support a proposed compatibility correction; they do
not themselves authorize altering constraints. Each approved extension must
lock exact pointers and before/after states, retain original values and evidence,
and disclose remaining validation errors. Do not generalize a type label to
unrelated fields or invent integer formats and bounds.

## Review Gates

| Gate | Evidence |
| --- | --- |
| Legacy preservation | Existing `current/10.113.21.71/wapidoc/` is unchanged unless baseline replacement was explicitly approved. |
| Generator determinism | Re-running `npm run build` produces no unexpected source/output drift. |
| Object parity | Object pages pass parity checks against the selected legacy export. |
| Struct parity | Structure/member headings and anchors pass parity checks. |
| OpenAPI validity | `npm run check:openapi` and Redocly lint pass. |
| Example safety | Generated examples avoid credentials, hard-coded lab hosts, and unsafe default TLS behavior. |
| Live validation | Any live checks use environment variables, scoped test data, and documented cleanup. |

## Documentation Updates

Update these files when a migration is accepted:

| File | Required Update |
| --- | --- |
| `README.md` | Version scope, validation summary, limitations, and roadmap changes. |
| `new/README.md` | Operational commands or live-validation changes. |
| `architecture.md` | Generator, OpenAPI, proxy, or source-of-truth changes. |
| `plan.md` | Current implementation state and remaining validation gaps. |
| `todo.md` | Completed, deferred, blocked, and not-started task status. |
| `changelog.md` | Chronological migration summary and validation evidence. |

## Cutover Options

| Option | Use When |
| --- | --- |
| Keep current baseline and use `LEGACY_WAPI_DOCS_DIR` | Evaluating a future version without changing repository source-of-truth. |
| Add a parallel `current/<version>/wapidoc/` baseline | Supporting multiple legacy versions side by side. |
| Replace `current/10.113.21.71/wapidoc/` | Only when the project explicitly retires the old baseline and reviewers approve the replacement. |

Document the selected option before committing generated output.
