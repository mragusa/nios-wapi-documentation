# Closed Owned SRV Canary Case

## Observed outcome

One authorized WAPI 2.14 invocation against `10.113.21.86` completed the
explicit `canaryCase:"srv"` subset:

- Created an owned disabled `.invalid` zone and an owned A target at `192.0.2.10`.
- Created `_wapi._tcp.service.<owned-zone>` SRV with target `alpha.<owned-zone>`,
  port8443, priority10 and weight20; verified API readback.
- Sent exactly one PUT, `{ "port": 9443 }`, to that owned SRV reference.
- Verified the new port and unchanged target/priority/weight, and the parent
  zone's disabled property.
- Deleted SRV, A, then the zone.

The invocation exited0 with26requests: three POST201, one SRV PUT200 and
three DELETE200 responses. Independent pre-audit observed90identities absent
across20runs; post-audit observed93absent across21runs, zero retained and
zero unresolved. Absence is a fresh observation, not a transaction,
durability or future-absence guarantee.

This establishes this **SRV API CRUD/port readback** and exact owner acceptance.
It does not establish DNS resolution, service connections, priority/weight
selection, target-existence acceptance rules, numeric boundaries, all fields,
multilingual writes or SDK behavior.

## Bounded selection and authority

The default six-identity canary remains unchanged and at its existing ceiling.
This case selects **three identities instead of adding a seventh**.
New runs require both explicit flags; there is no implied canary profile:

```bash
node scripts/live-validate-lab.mjs --dry-run --profile=canary --canary-case=srv
```

That command is a zero-appliance-call plan. Actual execution additionally
requires explicit `--run`, existing secure credentials, mutation opt-in,
fixed-target/version configuration and the applicable target-only TLS setting.

Only undefined `canaryCase` means historical/default behavior. Null, unknown,
non-canary, cross-case, duplicate or foreign identities are rejected.
New manifests publish the discriminator before their first save, including
empty initial intent. Partial journals are valid authority subsets; they do
not authorize creation of missing fixtures.
Recovery derives the case from its manifest; an explicit conflicting case
fails before requests. Recovery never replays POST or PUT.

Global type/field tables, scenarios, caps64validation/32cleanup, six-entry
ceiling, standard/copy/RPZ behavior and writer locking are unchanged.
SRV route/projection admission is limited to this selected canary case.
The independent auditor remains GET-only and admits SRV only after exact
shared manifest validation.

## Nested-parent cleanup protection

Design review found that the old cleanup code removed only a child's first
label to derive its parent. A nested SRV owner would therefore protect
`_tcp.service.<zone>` rather than the actual owned zone.

One narrow helper now maps the **exact selected SRV identity** to its known
owned zone at all three cleanup-protection sites. Legacy cases retain their
prior behavior; no generic dependency framework was added.
Lost/malformed mutations, cleanup failures and publication faults are tested
to retain the actual parent through initial cleanup and recovery.

Artifact replacement remains per-file atomic, not a manifest/result
transaction or a power-loss/durability guarantee.

## Source versus acceptance evidence

Preserved WAPI 2.14 `record.srv.html:349–415,453–475,554–575` documents required
name/target FQDN strings and required unsigned port/priority/weight values
0–65535 inclusive. Source SHA-256:
`a7873dfde22446ed7b991808fb65b301491228cca000c287ccb03c1721548b08`.
Parent joined preserved ordinary SRV HTTP200 schema metadata for these fields.

[RFC2782](https://www.rfc-editor.org/rfc/rfc2782) supplies the
`_Service._Proto.Name` shape and locally defined service names.
That is input-format evidence, not a guarantee that ordinary WAPI accepts
every owner or that a service is registered/operational.
The exact fixture's acceptance was established by this live canary.
DTC/Universal-DDI search snippets were not treated as ordinary WAPI proof;
attempted vendor HTML retrieval returned an index rather than the article.
Rejection would have stopped validation without an alternate owner or retry.

The owned A target is not a CNAME alias. Existing disabled-zone creation and
readback controls were reused; environmental prerequisites were not assumed
universally absent or bypassed by modifying members/configuration.
No DNS query, target-port connection, receiver effect or restart operation
was invoked.

## Verification

Full tests/validation/provenance and four-file scope proof passed.
The focused auditor suite passed20/20 after shared runner integration.
Tests cover lifecycle/payloads, case publication, invalid/mismatched case
gates, exact identity authority, changed references, sticky uncertainty,
nested-parent protection, partial/historical recovery and actual DELETEs
without POST/PUT replay.

Historical CLI/standard/copy/RPZ suffix bytes outside the narrow fixture helper
remain identical to `0396e8f2deeed2a6e8bf2304284342f56403ddda`.
Baseline suffix51256bytes/SHA
`e2bad426961ea66def1c8e02189877bf419361342de201533a85697017764861`;
current51388bytes/SHA
`3fd101d1618e14fc9bedbc056906fa7c202d175b054ff2017bf5aecf04d145e2`.
Normalizing only the fixture helper reproduces the baseline exactly.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-owned-srv-source-runtime-context.nuon`
- `cp-owned-srv-source-context.nuon`
- `cp-owned-srv-historical-proof.json`
- `cp-owned-srv-reconciled-checks.nuon`
- `cp-owned-srv-auditor-cli-checks.nuon`
- `cp-owned-srv-pre-audit.nuon`
- `cp-owned-srv-invocation.nuon`
- `cp-owned-srv-post-audit.nuon`
- `cp-owned-srv-independent-proof.nuon`

Active2.13.7, historical evidence, explicit operational blocks and separate
schema/adoption/publication/cutover approvals remain unchanged.
