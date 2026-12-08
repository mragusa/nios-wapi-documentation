# Endpoint Log-Level Context Review

## Scope and disposition

**Analysis only. No exact proposal, approval or correction.**

Continued after `ce2045bb` with active contract SHA-256
`d04e1d95b2a49f525b8a4b23e911c1a316eb863257385d787d7149250d54765f`.
Historical comparison SHA-256 remains
`8323f985554aa75b6ab37a9019a4fc56d6928fb1a8eb509c9046d1d59de28213`.
The 159 residual vocabulary contexts across 85 source IDs form 70 exact
field/source-list/current-enum grouping keys. Other historical classes remain
outside this count; no historical report is refreshed.

This family contains three source fields and nine existing string enum nodes:

| Object | Schema stem | Contexts | Schema-only label |
| --- | --- | --- | --- |
| `notification:rest:endpoint` | `NotificationRestEndpoint` | Create, Response, Update | `REST` |
| `syslog:endpoint` | `SyslogEndpoint` | Create, Response, Update | `REST` |
| `dxl:endpoint` | `DxlEndpoint` | Create, Response, Update | `DXL` |

Pointers are `#/components/schemas/{stem}{context}/properties/log_level`.
All nine current enums remain equal to their historical observed enums.
REST-labeled nodes form one grouping key (six contexts); DXL another (three).
Shared grouping does not establish identical endpoint behavior.

## Primary source context

All three bounded Type sections match the strict String/flat-literal-list
profile, listing exactly `DEBUG`, `ERROR`, `INFO`, `WARNING` in that order.
Each documents Create default `WARNING` and field search via `=` (exact
equality). No explicit unreadability or field-specific write prohibition
appears in these bounded leaves.

Primary paths are under `current/10.113.21.71/wapidoc/objects/`.
Field intervals below start at the heading; stop before the next field.

| Page | Field lines | Fields List row start | Restrictions heading |
| --- | --- | ---: | ---: |
| `notification.rest.endpoint.html` | 213–239 | 576 | 74 |
| `syslog.endpoint.html` | 123–148 | 358 | 69 |
| `dxl.endpoint.html` | 269–294 | 577 | 71 |

All three Fields List rows show Type / Req / R/O / Base / Search as
String / N / N / N / =. A documented default is not a newly added schema
default; R/O N and absence of a prohibition do not prove safe arbitrary writes.

All three object Restrictions sections explicitly exclude global search via
the search object, Scheduling and CSV export, and prohibit management on
Cloud Platform members. Global-search exclusion must not be confused with
the field's documented exact-equality search support.

The syslog page's description says “The log level for a notification REST
endpoint.” This wording is present in the preserved primary source and current
schema. It is not evidence that syslog is a REST endpoint, nor that `REST`
is an allowed log level. No source or description repair is included here.
DXL's description refers to a DXL endpoint; its uppercase name is likewise
outside the bounded valid-value list.

The exact trimmed raw Type-body digest computed by `reviewField` is shared:
`2ba1aa36994d1cc55280ef4e8b9668162e3f9eee9bbcae937cc6a3e358297643`.
An initial specialist-reported different digest failed independent verification;
the successful direct strict-reader proof supports the digest recorded here.
The subsequently reconciled `609c…` value is the historical impact record's
extracted-text `typeHash`, not the strict reader's trimmed raw HTML Type-body
hash. These distinct representations must not be interchanged.

| Page | Raw SHA-256 |
| --- | --- |
| `notification.rest.endpoint.html` | `ab0011bb59549e5776ed1e730acebd03584d1c5aebf14c8b60c0c9cbf0350333` |
| `syslog.endpoint.html` | `1087c0280fdefe05e1f88f28fb46361edea67e805a4bee2dde500d7e2d70f278` |
| `dxl.endpoint.html` | `0c343332d5cb4fbfe1a61c2e51f316c5a4d039af36eb8af615dc60de57968c33` |

## Schema observations and boundaries

Every current node contains `type: string`, its five-value enum, and its source
description. Notification/syslog include `REST`; DXL includes `DXL`.
Collection paths expose GET and POST in the current contract. The presence
of Update schemas is not itself proof of a dedicated per-object PUT route,
server acceptance, permission or safe execution.

A possible future exact proposal would remove only the extra label from
these existing enum arrays, preserving descriptions (including syslog's
source wording), metadata, required lists, search controls, operations and
every neighboring property. Response validation/client types would also
narrow. No appliance test establishes that the extra labels are never accepted
or emitted, and no endpoint connection, logging change or delivery test is
authorized by this review.

## Verification

Read-only local source/JSON checks verified all three strict profiles,
ordered source lists, defaults/search/readability observations, nine unique
historical/current joins and full current nodes. Independent residual grouping
and source checks exited 0. Primary restrictions and Fields List rows were
also inspected directly.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-10-post-action-residual-grouping.nuon`
- `cp-10-endpoint-log-level-context-proof.nuon`

No generator, contract, historical artifact, approval, source snapshot or
production mechanism changed. An exact proposal and separate explicit
approval remain necessary before any correction; runtime semantics and live
operations remain unverified and unauthorized.
