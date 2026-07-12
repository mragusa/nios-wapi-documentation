---
layout: "layouts/page.njk"
title: "Glossary"
description: "Migrated reference material from glossary.html."
section: "Reference"
---
<div class="callout warning"><strong>Legacy source:</strong> This section preserves migrated reference material from the original generated documentation. New workflow pages use placeholder credentials and modern example standards.</div>

<section id="glossary">
<a id="glossary-top"></a><h1>Glossary</h1>
<section id="bit-unsigned-integers">
<a id="glossary-uint"></a><h2>32-bit unsigned integers</h2>
<p>32-bit unsigned integers range from 0 to 4294967295.</p>
</section>
<section id="cidr">
<a id="glossary-cidr"></a><h2>CIDR</h2>
<p>A way to specify an IPv4 netmask using an integer from 0 to 32 and an IPv6
netmask using an integer from 0 to 128.</p>
</section>
<section id="epoch-seconds">
<a id="glossary-epoch"></a><h2>Epoch seconds</h2>
<p>The number of seconds since midnight UTC on January 1, 1970.</p>
</section>
<section id="fqdn">
<a id="glossary-fqdn"></a><h2>FQDN</h2>
<p>An FQDN consists of the host name followed by the domain name (Example: abc.com).</p>
<p>Unless otherwise specified, FQDNs are limited to 256 characters.</p>
</section>
<section id="ipv4-address">
<a id="glossary-ipv4addrs"></a><a id="glossary-ipv4addr"></a><h2>IPv4 Address</h2>
<p>An IPv4 address is a 32-bit number in dotted decimal
notation. It consists of four 8-bit groups of decimal
digits separated by decimal points (Example:
${WAPI_HOST}).</p>
</section>
<section id="ipv6-address">
<a id="glossary-ipv6addrs"></a><a id="glossary-ipv6addr"></a><h2>IPv6 Address</h2>
<p>An IPv6 address is a string that consists of eight groups of four
hexadecimal digits in which each group is separated by a colon (:)
(Example: 2001:0db8:85a3:0000:0000:8a2e:0370:7334).</p>
<p>Various shortcuts exist to shorten the string representation of an IPv6
address. For example, you can omit the leading zeros of each group and
replace one or any number of consecutive groups of 0 value with two
colons(::). The previous example can be re-written as
2001:db8:85a3::8a2e:370:7334.</p>
</section>
<section id="override-use-flags">
<a id="glossary-use"></a><h2>Override/use flags</h2>
<p>If a field has an associated use flag, it becomes effective only if the
corresponding use flag is set to True. Otherwise, the default inherited
from the “parent” is applied(this could be either the parent or Grid-level object).</p>
<p>When a field is first set to a value and the associated use flag
is false, it will be automatically set to true.</p>
</section>
</section>
