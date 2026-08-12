# Contributing

This repository preserves legacy WAPI documentation and maintains a generated modern documentation set. Contributions should keep the legacy source immutable and make changes at the source or generator layer rather than by hand-editing generated HTML.

## Source Boundaries

| Area | Edit Policy |
| --- | --- |
| `current/10.113.21.71/wapidoc/` | Do not edit. This is the immutable legacy source and parity baseline. |
| `new/scripts/` | Edit generators and validators when generated docs, metadata, OpenAPI, or checks need to change. |
| `new/src/content/` | Edit Markdown source for hand-authored modern guide, workflow, reference, object, struct, and Explorer pages. |
| `new/src/assets/` | Edit CSS, JavaScript, and image assets here, then rebuild generated output. |
| `new/src/includes/` | Edit layouts and templates here, then rebuild generated output. |
| `new/dist/` | Generated deliverable. Do not hand-edit; rebuild it from source changes. |

## Workflow

1. Start from a clean understanding of the current worktree with `git status --short --branch --untracked-files=all`.
2. Make source, generator, template, or asset changes in the appropriate source location.
3. If generated output changes, run `npm run build` from `new/` and include the resulting `new/dist/` changes.
4. Keep credentials, hostnames, tokens, and appliance-specific secrets out of source, generated output, logs, screenshots, and commits.
5. Update `README.md`, `architecture.md`, `plan.md`, `todo.md`, and `changelog.md` when architecture, governance, validation status, or known limitations change.

## Validation

Run the focused checks relevant to the change. For source changes that affect generated output, the expected baseline is:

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

The legacy diff command should produce no output. If it lists files under `current/10.113.21.71/wapidoc/`, stop and determine why the immutable source changed.

`npm run check:examples:compile` requires local Go and Rust toolchains. If those tools are unavailable, document that the compiler check was not run and why.

## Live Validation

Live WAPI validation is optional and must be scoped before execution.

- Use environment variables for credentials: `WAPI_HOST`, `WAPI_USERNAME`, and `WAPI_PASSWORD`.
- Do not print or commit credential values.
- Prefer read-only checks first.
- Run create, update, delete, or mutating function calls only with explicit approval, temporary test data, and a cleanup plan.
- Record TLS, CORS, proxy, API-version, and cleanup outcomes without including sensitive values.

## Review Expectations

Pull requests or commits should explain:

- What source or generator behavior changed.
- Whether generated Markdown, HTML, OpenAPI, or Pagefind assets were rebuilt.
- Which validation commands were run.
- Whether the legacy source guard produced no output.
- Any remaining limitations, manual checks, or skipped checks.
