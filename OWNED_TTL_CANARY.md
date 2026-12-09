# Owned TTL and Use-Flag Canary

## Outcome

The authorized WAPI 2.14 canary on `10.113.21.86` accepted the paired update
`{"ttl":300,"use_ttl":true}` and passed explicit API readback assertions.
The same run first performed the established IPv4 update. Both record:a PUTs
returned HTTP 200; the parent zone remained disabled.

The invocation completed with exit 0 and 22 requests, including two POST201,
two PUT200 and two DELETE200 operations on the same two disposable fixtures.
Independent pre-audit found seventy identities absent across fifteen runs;
independent post-audit found seventy-two absent across sixteen runs, zero
retained and zero unresolved.

This proves **this paired-field acceptance and API readback**, not
DNS-effective TTL, caching behavior, automatic flag transitions, inheritance
readback semantics, a full numeric range or search behavior.

## Source context

Preserved WAPI 2.14 source:
`current/10.113.21.86/wapidoc/objects/record.a.html`.

- Lines 552–570: TTL is a 32-bit unsigned duration in seconds; zero indicates
  no caching. Create default is empty; search unavailable; association with
  `use_ttl` is explicit.
- Lines 571–585: `use_ttl` is a Boolean use flag for TTL, Create default False,
  search unavailable.
- Fields List header at 2695–2700; TTL row at 2830–2836 and use-flag row at
  2837–2843 show Req/R/O/Base N/N/N and Search N/A.

The linked `additional/glossary.html:93–98` documents the general rule:
an associated field is effective only when its use flag is True, otherwise
the parent/Grid inherited default applies; first setting a value while the
flag is false automatically sets it true. This is documented context, not
a truth table empirically established by this test.

Raw source SHA-256:

| File | SHA-256 |
| --- | --- |
| `objects/record.a.html` | `cb4de5b504cc3933a453558a13804a2c544090e6f846805ae1ef0cd5c3ff12df` |
| `additional/glossary.html` | `58d5737933772056ce36a13bb10e80f34632284772f45060c8eff05957b46d06` |

Parent independently joined the preserved runtime schema projection:
TTL type `uint`, use flag type `bool`, both declaring `rwu`.
Their broad-inventory search descriptors remain unknown; that is separate
from the manual's explicit no-search statement. Neither source flags nor
metadata alone was treated as prior acceptance or permission proof.

## Narrow implementation

- Existing disabled `.invalid` zone and one A record; no new profile or identities.
- Existing IPv4 PUT followed by exactly one additional paired TTL/flag PUT.
- Only canary A-record `readOwned()` requests append `ttl,use_ttl`.
  Global field lists, cleanup projections and standard execution are unchanged.
- No default/inherited TTL assertion before the paired write.
- Existing ownership, pre-dispatch uncertainty journal, changed-reference
  verification, sticky child uncertainty and parent protection reused.
- Final disabled-zone check retained; recovery issues zero PUTs.

Healthy runs require 21–23 requests depending on returned-reference changes.
This run used 22, consistent with the earlier IPv4 reference-change path.
No DNS query, member configuration, delivery, restart or blocked operation was invoked.
The target-only TLS exception remains explicit; trusted TLS is unresolved.

## Verification

Expanded safety tests cover the ordered payloads, explicit read projection,
missing/wrong TTL or flag readback, second-PUT rejection/ambiguity/reference
changes, pre/post-publication failure, parent protection and cleanup precedence.
The IPv4 guard cases remain.

Parent full tests, validation and provenance passed. Pinned local-Git proof
against `65a73d6b038b08cfb2a95d258cb5f223cbc7a4b8` established the unchanged
50,989-byte standard/CLI/copy/RPZ suffix, SHA-256
`ba8aa5b5f60a82fcfdaa8f922a15db3c18f5d0ecb0bd1cebb977d9f1a1fb268e`.
Historical C/R/D and IPv4-only live evidence remains separate.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-live214-ttl-source-runtime-context.nuon`
- `cp-live214-ttl-source-hashes.nuon`
- `cp-live214-ttl-canary-standard-proof.json`
- `cp-live214-ttl-canary-reconciled-checks.nuon`
- `cp-live214-ttl-canary-pre-audit.nuon`
- `cp-live214-ttl-canary-invocation.nuon`
- `cp-live214-ttl-canary-post-audit.nuon`
- `cp-live214-ttl-canary-independent-proof.nuon`

Broader values/fields, multilingual writes, SDK/model parity and remaining
operational prerequisites are not established by this positive canary.
