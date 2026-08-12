# WAPI Version Migration Checklist

Use this checklist when importing a newer legacy WAPI documentation export into the modern documentation system. The goal is to preserve the existing source-of-truth model: legacy HTML remains the extraction baseline, generators produce modern source and output, and validation proves parity and safety.

## Preconditions

| Requirement | Notes |
| --- | --- |
| Legacy export | Obtain the complete static WAPI documentation export for the target version. |
| Version scope | Record the source WAPI version, target WAPI version, appliance build, and export date. |
| Review branch | Use a dedicated branch so generated churn is isolated from unrelated work. |
| Credentials | Do not include live credentials, appliance hostnames, cookies, logs, or screenshots in the import. |

## Import Steps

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
