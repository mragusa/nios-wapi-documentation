# Java consumer failure investigation

## Scope and evidence

This investigation preserves source and generated Java files. It includes
inspection of the original JDK 21 log and a subsequent offline compilation
with expanded diagnostics. No regeneration, dependency downloads, lab
requests, or adapter/contract changes were performed.

- Active contract: `new/src/openapi.json` (WAPI 2.13.7).
- Generated Java: `new/test-results/openapi-consumers/java/`.
- Stored log: `new/test-results/jdk21-compile-after-format-repair.nuon`.
- Independently checked mapping and artifact hashes:
  `new/test-results/lab-validation/java-fileop-source-mapping.json`.
- Complete offline diagnostics, exact command, toolchain, hashes, individual
  errors, per-model counts, and operation mappings:
  `new/test-results/lab-validation/java-complete-diagnostics.json`, with
  companion `.nuon`, `.stdout`, and `.stderr` files.

All listed evidence locations under `test-results` are local ignored artifacts.
The broad consumer matrix's Java warning is not a compile pass.

## What is established

The original stored log displayed only 100 of 134 compiler errors. The
subsequent offline compile exposed all 134:

| Error family | Original displayed count | Complete count |
| --- | --- | --- |
| Duplicate `typeInstanceMapStringObject` local | 50 | 67 |
| Duplicate `adapterMapStringObject` local | 50 | 67 |

The parsed 134 diagnostic lines match the compiler's declared total of 134,
with no truncation. They cover 20 generated models, including request and
response unions. All formerly unclassified 34 errors belong to these same
two duplicate-local families. This classifies this compile's errors; it does
not establish that generated-client runtime behavior is correct.

One concrete source-to-generated mapping is:

```text
#/paths/~1fileop/post/responses/200/content/application~1json/schema/oneOf
    -> callFileop
    -> CallFileop200Response.CustomTypeAdapterFactory.create(...)
```

Direct JSON inspection finds 44 referenced response alternatives. All are
open objects (`additionalProperties: true`), but only 15 have no declared
properties; the other 29 declare properties.

The generated `CallFileop200Response.java` factory, lines 105–163, contains
15 declarations of each of the two map-adapter locals and 29 named response
adapters. For example, lines 105–108 declare the same local names twice in
the same method scope. This establishes a concrete duplicate-local failure
in the retained generated artifact. It does **not** mean that every open
object becomes a map or that all 44 alternatives are interchangeable.

The separately approved 37 date-time format removals do not address this
adapter-local naming defect. All response alternatives must remain intact.

## Offline diagnostic execution

The existing generated project was compiled with its cached Gradle wrapper,
local JDK 21, `--offline`, and a temporary init script adding
`-Xmaxerrs 1000` to the Java compiler arguments. The exact command and script
contents are retained in the JSON report. The temporary script was removed;
the original truncated log was preserved.

Compilation exited **1**, as expected for the still-unfixed generated source.
The result is complete diagnostic coverage, not a compile pass. Writes were
confined to ignored diagnostic/build outputs and the temporary script.

## Next bounded verification

A generator or template compatibility change may then be evaluated as a
separate proposal. It would need regeneration and compilation, plus tests
that preserve response alternatives and verify serialization behavior.
No generator configuration, template patch, generated-adapter patch, or
response simplification is approved or implemented by this document.
