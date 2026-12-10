# PowerShell CAA Write Transport: Deferred

**No live PowerShell write transport was adopted or invoked.**
An offline, real-child test found automatic request replay that violated
the required no-retry boundary.
The working default, Python and Go implementations remain unchanged.

## Observed failure

Runtime verified locally: PowerShell7.7.0 / .NET11.0.0.
Each helper invocation created a new `HttpClientHandler` and client.
The loopback server accepted an owned CAA DELETE, then dropped the response:

| Variant | CAA DELETE requests | Parent zone DELETE | Runner result |
| --- | ---: | ---: | --- |
| Bodyless request, no Content-Length | 2 | 1 | `passed` |
| Explicit empty content, Content-Length0 | 1 | 0 | `failed` |

Both variants sent zero-byte GET/DELETE bodies. The first result concealed
the ambiguous mutation from Node's journal and allowed parent deletion.
The lost CAA POST was sent once; **POST replay was not observed**.
No appliance was involved in either experiment.

The empty-content variant passed the targeted lost-mutation test. That is
runtime-specific evidence, not a supported guarantee that every automatic
replay path is disabled. It was not accepted for live use.

## Decision and evidence limits

Public review found no documented, supported all-replay-disable control in
the inspected [SocketsHttpHandler API](https://learn.microsoft.com/en-us/dotnet/api/system.net.http.socketshttphandler).
Current [runtime source](https://github.com/dotnet/runtime/blob/main/src/libraries/System.Net.Http/src/System/Net/Http/SocketsHttpHandler/HttpConnection.cs)
helps explain eligibility, but `main` was not matched to the installed
runtime's exact version/commit. This is not a universal claim about all .NET
versions.

Undocumented environment/AppContext settings were not accepted.
A custom connection callback or raw HTTP implementation was not pursued:
those would add new boundaries rather than establish the required guarantee
for this narrow transport addition. No safety rule was relaxed.
Existing PowerShell read-only observations do not establish write suitability.

## Preservation and closeout

The candidate helper, wrapper, tests, full tracked Pass23 patch, source
hashes, before/after captures and initial failures are retained locally in
ignored `new/test-results/pass23-deferred-powershell/`.
Archived candidate code is research material, not a runnable supported
transport; relocation leaves its original relative imports unresolved.

Parent independently checked the captured method/count/status evidence and
runtime versions. Proofs: `independent-replay-proof.nuon` and
`runtime-versions.nuon` in that archive.
The four candidate CLI tests, selector changes and test registration were
removed by scoped patches; committed working source was preserved.
No failing candidate test was weakened or registered in the normal suite.

No new appliance calls or mutations occurred, and no cleanup audit was
refreshed. The latest observation remains **99 identities absent across
24 runs**, from the prior Go pass—not a fresh Pass23 observation.
Active2.13.7, approvals, operational blocks and write-coverage gaps remain.
