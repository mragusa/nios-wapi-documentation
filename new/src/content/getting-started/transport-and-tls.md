---
layout: "layouts/page.njk"
title: "Transport and TLS"
description: "TLS verification and troubleshooting guidance."
section: "Guide"
---
<a id="transport-and-authentication"></a>

WAPI uses HTTPS as the transport mechanism. The server certificate used for WAPI is the same certificate used by NIOS for the GUI and PAPI. Clients should verify the appliance certificate by default.

<div class="callout security"><strong>Default:</strong> Do not disable certificate verification in production examples or automation.</div>

## Certificate trust

Configure your operating system, Python environment, or automation platform to trust the certificate authority that issued the NIOS appliance certificate.

## Troubleshooting self-signed certificates

Use insecure TLS flags only for short-lived troubleshooting in controlled environments. Remove them from scripts once trust is configured.
