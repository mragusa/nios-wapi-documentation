# Ownership And Review Rotation

<!-- markdownlint-disable MD013 -->

This file records the current maintainership and release-review responsibilities for the modern Infoblox WAPI documentation bundle.

## Maintainers

| Role | Owner | Responsibility |
| --- | --- | --- |
| Primary maintainer | Michael Ragusa `<mragusa@infoblox.com>` | Owns source/generator changes, release-candidate validation, generated-output review, and publication coordination. |
| Backup maintainer | Assigned by the primary maintainer in the release ticket before publication | Performs second review when the primary maintainer is unavailable or authored the risky change. |
| Accessibility reviewer | Assigned accessibility stakeholder for the release | Performs manual screen-reader signoff when formal WCAG compliance attestation is required. |
| Live Explorer reviewer | Assigned NIOS lab owner for the release | Provides appliance access, credentials through environment variables, CORS/TLS/proxy validation, and mutation approval when live checks are required. |

Only the primary maintainer is currently named from verified repository/user context. Additional named maintainers should be added here when the project has an approved backup owner of record.

## Rotation Rules

| Scenario | Required Review |
| --- | --- |
| Source, generator, layout, CSS, JavaScript, or OpenAPI changes | Primary maintainer review plus generated-output diff review. |
| Release-candidate publication | Primary maintainer approval and release-ticket record of validation commands. |
| Risky generated churn, migration to a new WAPI version, or Explorer behavior changes | Primary maintainer plus backup maintainer or assigned engineering reviewer. |
| Formal accessibility claim | Accessibility reviewer signoff in addition to automated audit evidence. |
| Live write validation | Live Explorer reviewer approval before any mutation command is run. |

## Handoff Checklist

1. Review `README.md`, `architecture.md`, `plan.md`, `todo.md`, `CONTRIBUTING.md`, and `VERSION_MIGRATION.md`.
2. Run `cd new && npm run validate` after local setup.
3. Run `cd new && npm run qa:browser` before release review.
4. Run `cd new && npm run audit:a11y` before accessibility review.
5. Confirm no changes under `current/10.113.21.71/wapidoc/`.
6. Confirm no credentials, appliance hostnames, cookies, logs, or screenshots containing sensitive data are committed.
