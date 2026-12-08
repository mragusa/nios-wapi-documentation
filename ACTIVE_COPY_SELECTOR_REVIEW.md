# Active WAPI 2.13.7 Copy-Selector Review

## Disposition

**Awaiting exact approval. Nothing is applied.** CP-10-ACTIVE-01 investigates
two active `Input` fields, independently of the approved 2.14 `Request`
item-enum relocations. This proposal changes only the two enum arrays below.
It preserves each current `type: string`, description, parent required fields
and all other contract content. It does not add `items`, change serialization
or establish runtime compatibility.

Matching-version source supports the documented enum values. It calls both
arguments `String`; actual 2.13.7 scalar/list acceptance, empty input behavior,
copy semantics and client runtime behavior remain unverified. The 2.14 lab
evidence is not active-version wire proof.

## Findings and provenance

- `zone_auth.copyzonerecords.select_records`: source documents 16 ordered
  values; the generated enum contains 14, omitting `A` and `Unknown`.
- `zone_rp.copy_rpz_records.select_records`: source documents 23 ordered
  values; the generated enum contains 12 uppercase fragments rather than the
  documented mixed-case values.
- Primary source: preserved 2.13.7 HTML, function → **Input fields** →
  `select_records`, not unrelated object selector fields.
- Authoritative source context: `objects/zone_auth.html:2345–2365`, field
  paragraph at 2361–2363; alias anchor `zone-auth-copyzonerecords`.
- RPZ source context: `objects/zone_rp.html:1023–1044`, field paragraph at
  1039–1042; alias anchor `zone-rp-copy-rpz-records`.
- Generated reference cross-check: `new/src/content/reference/objects/zone-auth.md:6335–6355`
  and `zone-rp.md:2687–2709` retain the documented lists.
- Active operation contexts: `x-wapi-functions` for `zone_auth` /
  `copyzonerecords` and `zone_rp` / `copy_rpz_records` link the exact input
  components below. These are function-input definitions, not object fields.

The shared `enumValues` helper in `new/scripts/generate-openapi.mjs:121–125`
uses `[A-Z][A-Z0-9_-]+`. It omits single-character `A` and cannot preserve the
mixed-case tokens. Uppercase substrings of RPZ names become spurious enum
values. This is a source-code/extraction discrepancy, not a server observation.

**Global impact is not assessed.** The helper is shared by other schemas.
Approval of these two definitions would not authorize a global regex change,
additional enum repairs, string-to-array conversion or any 2.14 alteration.
Implementation must be separately scoped to these exact enum replacements
and reject contract differences outside the two pointers. No implementation
strategy is adopted by this review.

## Complete field definitions

This single JSON block records the complete current and proposed field nodes.
Hashes bind the review to the inspected source, generator and active contract.
The proposal is review data, not an apply configuration.

```json
{
  "version": "2.13.7",
  "status": "awaiting-exact-approval",
  "activeContract": {
    "path": "new/src/openapi.json",
    "sha256": "cbc4aab7579480115a5d42dddea410d9e8043053651450c4d60816cfcc45f20a"
  },
  "generator": {
    "path": "new/scripts/generate-openapi.mjs",
    "sha256": "3dcfb61201c67c889edaa60151067c059f88dc6899fb9c3ea1ab909808d0d639",
    "globalImpact": "not-assessed"
  },
  "entries": [
    {
      "object": "zone_auth",
      "functionName": "copyzonerecords",
      "pointer": "#/components/schemas/ZoneAuthCopyzonerecordsInput/properties/select_records",
      "source": {
        "path": "current/10.113.21.71/wapidoc/objects/zone_auth.html",
        "sha256": "08cf31b090b0e9f8da86b9a20542dd30f9f8482561eef060b7335923f8d51740",
        "anchor": "copyzonerecords",
        "field": "select_records",
        "typing": "String"
      },
      "before": {
        "type": "string",
        "enum": ["AAAA", "CNAME", "MX", "PTR", "SRV", "TLSA", "TXT", "HOST", "BULK_HOST", "DNAME", "NAPTR", "CAA", "SVCB", "HTTPS"],
        "description": "( String. Valid values are: “A”, “AAAA”, “CNAME”, “MX”, “PTR”, “SRV”, “TLSA”, “TXT”, “HOST”, “BULK_HOST”, “DNAME”, “NAPTR”, “CAA”, “Unknown”, “SVCB”, “HTTPS” ) The types of records that should be copied. Omit this parameter to copy all records."
      },
      "proposedAfter": {
        "type": "string",
        "enum": ["A", "AAAA", "CNAME", "MX", "PTR", "SRV", "TLSA", "TXT", "HOST", "BULK_HOST", "DNAME", "NAPTR", "CAA", "Unknown", "SVCB", "HTTPS"],
        "description": "( String. Valid values are: “A”, “AAAA”, “CNAME”, “MX”, “PTR”, “SRV”, “TLSA”, “TXT”, “HOST”, “BULK_HOST”, “DNAME”, “NAPTR”, “CAA”, “Unknown”, “SVCB”, “HTTPS” ) The types of records that should be copied. Omit this parameter to copy all records."
      }
    },
    {
      "object": "zone_rp",
      "functionName": "copy_rpz_records",
      "pointer": "#/components/schemas/ZoneRpCopyRpzRecordsInput/properties/select_records",
      "source": {
        "path": "current/10.113.21.71/wapidoc/objects/zone_rp.html",
        "sha256": "cedbe714986f80cfb3669bcbf20396f4276ade7b9b441bacb03d2e8c7fb65389",
        "anchor": "copy-rpz-records",
        "field": "select_records",
        "typing": "String"
      },
      "before": {
        "type": "string",
        "enum": ["AR", "AAAAR", "CN", "HTTPSR", "MXR", "NAPTRR", "PTRR", "SRVR", "SVCBR", "TXTR", "IP", "IPA"],
        "description": "( String. Valid values are: “PassthruIpaddr”, “PassthruDomain”, “BlockNxdomainIpaddr”, “BlockNxdomainDomain”, “BlockNoDataIpaddr”, “BlockNoDataDomain”, “SubstituteARecord”, “SubstituteAAAARecord”, “SubstituteCName”, “SubstituteHTTPSRecord”, “SubstituteMXRecord”, “SubstituteNAPTRRecord”, “SubstitutePTRRecord”, “SubstituteSRVRecord”, “SubstituteSVCBRecord”, “SubstituteTXTRecord”, “SubstituteIPv4AddressRecord”, “SubstituteIPv6AddressRecord”, “SubstituteIPAddressCname”, “PassthruClientIpaddr”, “BlockNxdomainClientIpaddr”, “BlockNoDataClientIpaddr”, “SubstituteClientIPAddressCname” ) Contains types of records that should be copied. Omit this parameter to copy all records. The default value is “None”."
      },
      "proposedAfter": {
        "type": "string",
        "enum": ["PassthruIpaddr", "PassthruDomain", "BlockNxdomainIpaddr", "BlockNxdomainDomain", "BlockNoDataIpaddr", "BlockNoDataDomain", "SubstituteARecord", "SubstituteAAAARecord", "SubstituteCName", "SubstituteHTTPSRecord", "SubstituteMXRecord", "SubstituteNAPTRRecord", "SubstitutePTRRecord", "SubstituteSRVRecord", "SubstituteSVCBRecord", "SubstituteTXTRecord", "SubstituteIPv4AddressRecord", "SubstituteIPv6AddressRecord", "SubstituteIPAddressCname", "PassthruClientIpaddr", "BlockNxdomainClientIpaddr", "BlockNoDataClientIpaddr", "SubstituteClientIPAddressCname"],
        "description": "( String. Valid values are: “PassthruIpaddr”, “PassthruDomain”, “BlockNxdomainIpaddr”, “BlockNxdomainDomain”, “BlockNoDataIpaddr”, “BlockNoDataDomain”, “SubstituteARecord”, “SubstituteAAAARecord”, “SubstituteCName”, “SubstituteHTTPSRecord”, “SubstituteMXRecord”, “SubstituteNAPTRRecord”, “SubstitutePTRRecord”, “SubstituteSRVRecord”, “SubstituteSVCBRecord”, “SubstituteTXTRecord”, “SubstituteIPv4AddressRecord”, “SubstituteIPv6AddressRecord”, “SubstituteIPAddressCname”, “PassthruClientIpaddr”, “BlockNxdomainClientIpaddr”, “BlockNoDataClientIpaddr”, “SubstituteClientIPAddressCname” ) Contains types of records that should be copied. Omit this parameter to copy all records. The default value is “None”."
      }
    }
  ]
}
```

## Approval boundary

The proposed decision is **only these two active 2.13.7 enum replacements**,
with string types and all other fields unchanged. Neither this document,
passing tests nor the previous 2.14 approval authorizes application.

No restart, copy operation, live probe, Java adoption, publication or cutover
is requested or performed here. Source-supported enum vocabulary is not
runtime wire-shape or operational evidence.

## Verification

The focused read-only guards compare this review with exact active nodes,
anchored matching-version source lists and function-input contexts. A
hypothetical in-memory projection must differ only at the two enum pointers;
it is never written to the active schema. Full-source/contract digest checks
fail on drift rather than silently adopting changed evidence.

Results and checkpoint disposition are recorded in [checkpoints.md](checkpoints.md).
