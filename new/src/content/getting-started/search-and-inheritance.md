---
layout: "layouts/page.njk"
title: "Search patterns and inheritance"
description: "Understand field-specific regex searches, configured values, overrides, and effective NIOS settings."
section: "Guide"
---

## Version and evidence scope

The generated object reference currently describes the preserved WAPI 2.13.7
source snapshot. The operational explanations below also cite NIOS 9.1
documentation. They do not establish that the full
reference has been migrated to WAPI 2.14. Check the target appliance version and
the individual field's documented search modifiers before using an example.

## Search several matching objects

A collection search can return several instances of one object type. This is
different from searching several object types: a pattern on one collection does
not automatically search every DNS, DHCP, or IPAM collection.

The [Methods guide](/getting-started/methods/#search-conditions) defines the
query form and modifiers. An ordinary condition uses exact matching; the `~`
modifier requests an unanchored regular-expression search where the field
supports it. Multiple field conditions use AND, not OR. To express alternatives
within one supported field, use regex alternation rather than assuming repeated
query parameters implement OR.

Each generated object page identifies whether its source documents a
regex-capable field. A searchable field is not necessarily regex-capable.
Absence of documented support is an evidence gap, not proof that every
appliance rejects the operation.

### Read a pattern before sending it

These patterns illustrate matching string values, not permissions to search
every field. The NIOS 9.1 expression reference documents the operators used here.

<!-- markdownlint-disable MD011 -->

| Pattern | Intended match |
| --- | --- |
| `^web` | A value beginning with `web`. |
| `web` | A value containing `web`; the search is unanchored. |
| `example[.]com$` | A value ending with the literal domain `example.com`. |
| `^(web01|web02)[.]example[.]com$` | Either of two complete names, with no extra prefix or suffix. |
| `^web[0-9]+[.]example[.]com$` | A complete name with one or more digits after `web`. |

<!-- markdownlint-enable MD011 -->

Use `.` for any single character and `[.]` or `\.` for a literal period.
`*` repeats the preceding expression zero or more times; it is not a shell
wildcard for an arbitrary suffix. `+` requires at least one repetition.
`?` makes the preceding expression optional.

### Mistakes and unverified syntax

- `web*` does not mean “every name starting with web.” It repeats the `b`.
  Use `^web` for an unanchored suffix after that prefix.
- `example.com` allows any single character where the period appears.
  Use `example[.]com` when the period must be literal.
- `^web01|web02$` anchors the alternatives differently. Use
  `^(web01|web02)$` to require either complete value.
- `[` is an unfinished character class, not a literal bracket search.
- JavaScript-style `/pattern/i` delimiters are not the WAPI query format.
  Do not assume another language's regex notation is accepted unchanged.
- Lookarounds, inline flags, backreferences, and repetition dialect details are
  not established by the examples on this page. Do not label them supported or
  rejected without WAPI-version-specific evidence.

The vendor expression table renders bounded repetition with escaped braces.
That presentation alone is insufficient to settle how braces must be sent to
every WAPI search endpoint; confirm against the target reference or a read-only
appliance test before relying on it.

### Extensible-attribute searches: WAPI 2.13.7 source

The preserved [EA search reference](/reference/extensible-attribute-reference/#extattrs-search)
documents a separate naming rule: prefix the extensible-attribute name with
`*`. Standard search suffixes apply **only when the attribute's type supports
them**. The `*` prefix identifies an EA search; it is not a regex repetition
operator or a shell wildcard in this position.

For example, the source illustrates the key `*Building:=` for a
case-insensitive search of a string EA named `Building`. This does not prove
that every EA type accepts `:=`, regex, numeric comparisons or every other
field modifier. Verify the EA definition, target object and version first.
Encode the query key and value through the HTTP client; the source's
illustrative GET is not a tested shell command or a wire transcript.

The field's values, update and Search sections link to different anchors.
The `extattrs+` / `extattrs-` update notation is not search syntax and does
not authorize changes. This explanation is source-qualified **2.13.7**
documentation, not a new live test or a claim about 2.14 behavior.

### Bounded WAPI 2.14 lab verification

On 2026-12-06, tests against uniquely owned `record:a` fixtures verified exact
matching, anchored name prefixes, unanchored substrings, alternation,
case-insensitive name matching, and comment regex searches. A valid expression
with no matches returned an empty list. Malformed `[` returned HTTP 400.

The same lab rejected `name!~` with HTTP 400; its live name/comment metadata
advertises only `=`, `:`, and `~`. Generic modifier documentation does not make
every modifier combination valid for every field. Do not interpret this
rejection as a successful negative match or generalize it to all object types.

Cleanup was verified. These tests used an explicit lab TLS-verification
exception and do not establish certificate identity, all regex dialect
features, other fields, or inheritance behavior. See the
[migration review](/getting-started/wapi-214-review/)
for the bounded results and evidence limits.

### Encode the query, not the regex semantics

Keep the pattern in its readable form until the HTTP client encodes the query
parameter value. Characters such as `+`, `&`, `#`, and backslashes may be
interpreted by the URL parser, shell, or programming language before WAPI sees
them. Use the client's query-parameter facility rather than concatenating an
unescaped pattern into a URL. Do not encode a value twice.

For example, `^(web01|web02)$` becomes
`%5E(web01%7Cweb02)%24` under a query-component encoder that leaves parentheses
unescaped. Encoders may also escape the parentheses; both representations must
decode to the same original pattern.

Limit the returned fields and number of results. Follow the object's documented
paging behavior; do not assume specialized synchronization or reporting objects
behave like ordinary collections.

### Do not turn broad searches into broad mutations

Search first, inspect the identifying fields and `_ref` values, and explicitly
select the intended object before updating or deleting it. Do not select the
first match without checking uniqueness. No matches, multiple matches, request
errors, and truncated results are different outcomes and must not be silently
treated as the same result.

## Configured, inherited, and effective values

Use these terms consistently:

- **Configured value:** a value stored at a particular configuration level.
- **Inherited value:** a value obtained through an applicable parent or serving
  member relationship rather than an active local override.
- **Override:** an explicit choice to use a local setting instead of inheritance.
- **Effective value:** the setting used for the relevant service, object, and
  serving member after the applicable rules are resolved.
- **Derived value:** information calculated or reported by NIOS rather than an
  independently editable setting.

A boolean property and its override control answer different questions. The
property describes the setting; the control determines whether a local setting
is selected. Do not describe every `use_*` field as an enable/disable switch for
the service, or infer its parent chain from its name. Check the field-specific
reference for implicit changes to a use flag when writing its paired value.

### DNS inheritance

NIOS documents DNS configuration at Grid, member, zone, and resource-record
levels. Applicable member overrides supersede Grid settings; zone and record
overrides apply where that property is supported. This is not a claim that every
DNS field exists at all four levels.

A zone served by several members may inherit different values from those
members. Consequently, a zone does not always have one universal inherited
value. Inspect the relevant serving member and the Multiple Inheritance Viewer
before assuming an effective setting.

### DHCP inheritance and exceptions

Applicable DHCP properties can inherit through Grid, member, network, shared
network, range, and address-level relationships. IPv4 and IPv6 properties apply
to their corresponding address families. Serving-member assignments matter:
an unassigned network, a template, or a roaming host may not yet have one
resolvable inheritance source.

DHCP **options** have additional rules. NIOS 9.1 explicitly states that a network
container inherits options from parent and grandparent containers, not Grid or
member options. A shared network without a parent container continues to inherit
options from its parent Grid or member. For networks, a shared-network or
container option override can affect the inherited result. Do not replace these
rules with a universal linear hierarchy.

### Reading inheritance indicators

- **Inherited From:** the source and value can be determined.
- **Inherited From Upper Level:** the source or value is not yet determined.
- **Inherited From Multiple:** several sources provide the same value.
- **Settings Inherited from Multiple Ancestors:** sources provide different
  values; inspect their individual paths.

These are Grid Manager explanations, not promised WAPI response field names.
An API response containing a setting alone does not establish its source,
override state, or effective value for every member.

## Sources and validation limits

The following Infoblox documents were reviewed for this guide:

- [Supported Expressions for Search Parameters — NIOS 9.1.x](https://docs.infoblox.com/space/nios91x/2290974818/Supported+Expressions+for+Search+Parameters)
- [Inheriting DNS Properties — NIOS 9.1.x](https://docs.infoblox.com/space/nios91x/2290877349/Inheriting+DNS+Properties)
- [DHCP Inheritance — NIOS 9.1.x](https://docs.infoblox.com/space/nios91x/2290942581/DHCP+Inheritance)

The lab matrix above is limited live search evidence, not an exhaustive
field-by-field search or inheritance audit. Other patterns and individual
object/field claims require their own matching source evidence.
