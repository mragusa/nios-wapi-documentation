---
layout: "layouts/page.njk"
title: "WAPI object index"
description: "All migrated and enriched WAPI object reference pages grouped by domain."
section: "Reference"
---
<section class="object-category-summary" aria-labelledby="object-categories-heading">
<h2 id="object-categories-heading">Object categories</h2>
<p>Objects are grouped into product-oriented domains. Ambiguous objects remain visible in <em>Other / Needs Review</em> instead of being hidden.</p>
<ul>
<li><a href="#objects-dns">DNS</a> <span>(75)</span></li>
<li><a href="#objects-dhcp">DHCP</a> <span>(41)</span></li>
<li><a href="#objects-traffic-control">Traffic Control</a> <span>(23)</span></li>
<li><a href="#objects-discovery">Discovery</a> <span>(16)</span></li>
<li><a href="#objects-cloud">Cloud</a> <span>(6)</span></li>
<li><a href="#objects-security">Security</a> <span>(43)</span></li>
<li><a href="#objects-administration">Administration</a> <span>(78)</span></li>
<li><a href="#objects-other">Other / Needs Review</a> <span>(0)</span></li>
</ul>
</section>

<section class="object-category-panel" aria-labelledby="objects-dns">
<h2 id="objects-dns">DNS <span>(75)</span></h2>
<p>DNS records, zones, views, name-server groups, and DNS-related policies.</p>
<ul class="object-index object-index-detailed">
<li><a href="/reference/objects/allnsgroup/"><code>allnsgroup</code></a><span>All NS Group object</span></li>
<li><a href="/reference/objects/allrecords/"><code>allrecords</code></a><span>AllRecords object</span></li>
<li><a href="/reference/objects/allrpzrecords/"><code>allrpzrecords</code></a><span>DNS All RPZ Records object</span></li>
<li><a href="/reference/objects/ddns-principalcluster-group/"><code>ddns:principalcluster:group</code></a><span>DDNS Principal Cluster Group object</span></li>
<li><a href="/reference/objects/ddns-principalcluster/"><code>ddns:principalcluster</code></a><span>DDNS Principal Cluster object</span></li>
<li><a href="/reference/objects/dns64group/"><code>dns64group</code></a><span>DNS64 synthesis group object</span></li>
<li><a href="/reference/objects/grid-dns/"><code>grid:dns</code></a><span>Grid DNS properties object</span></li>
<li><a href="/reference/objects/hostnamerewritepolicy/"><code>hostnamerewritepolicy</code></a><span>Hostname rewrite policy object</span></li>
<li><a href="/reference/objects/member-dns/"><code>member:dns</code></a><span>Member DNS object</span></li>
<li><a href="/reference/objects/msserver-dns/"><code>msserver:dns</code></a><span>Microsoft Server DNS properties object</span></li>
<li><a href="/reference/objects/nsgroup-delegation/"><code>nsgroup:delegation</code></a><span>NS group delegation object</span></li>
<li><a href="/reference/objects/nsgroup-forwardingmember/"><code>nsgroup:forwardingmember</code></a><span>Forwarding Member Name Server Group object</span></li>
<li><a href="/reference/objects/nsgroup-forwardstubserver/"><code>nsgroup:forwardstubserver</code></a><span>Forward Stub Server Name Server Group object</span></li>
<li><a href="/reference/objects/nsgroup/"><code>nsgroup</code></a><span>DNS name server group object</span></li>
<li><a href="/reference/objects/nsgroup-stubmember/"><code>nsgroup:stubmember</code></a><span>Stub Member Name Server Group object</span></li>
<li><a href="/reference/objects/orderedresponsepolicyzones/"><code>orderedresponsepolicyzones</code></a><span>Ordered Response Policy Zones object</span></li>
<li><a href="/reference/objects/record-a/"><code>record:a</code></a><span>DNS A record object</span></li>
<li><a href="/reference/objects/record-aaaa/"><code>record:aaaa</code></a><span>DNS AAAA record object</span></li>
<li><a href="/reference/objects/record-alias/"><code>record:alias</code></a><span>DNS Alias record object</span></li>
<li><a href="/reference/objects/record-caa/"><code>record:caa</code></a><span>DNS CAA record object</span></li>
<li><a href="/reference/objects/record-cname/"><code>record:cname</code></a><span>DNS CNAME record object</span></li>
<li><a href="/reference/objects/record-dhcid/"><code>record:dhcid</code></a><span>DNS DHCID record object</span></li>
<li><a href="/reference/objects/record-dname/"><code>record:dname</code></a><span>DNS DNAME record object</span></li>
<li><a href="/reference/objects/record-dnskey/"><code>record:dnskey</code></a><span>DNS DNSKEY record object</span></li>
<li><a href="/reference/objects/record-ds/"><code>record:ds</code></a><span>DNS DS record object</span></li>
<li><a href="/reference/objects/record-host/"><code>record:host</code></a><span>DNS Host record object</span></li>
<li><a href="/reference/objects/record-host-ipv4addr/"><code>record:host_ipv4addr</code></a><span>IPv4 Host address object</span></li>
<li><a href="/reference/objects/record-host-ipv6addr/"><code>record:host_ipv6addr</code></a><span>IPv6 Host address object</span></li>
<li><a href="/reference/objects/record-https/"><code>record:https</code></a><span>DNS HTTPS record object</span></li>
<li><a href="/reference/objects/record-mx/"><code>record:mx</code></a><span>DNS MX record object</span></li>
<li><a href="/reference/objects/record-naptr/"><code>record:naptr</code></a><span>DNS NAPTR record object</span></li>
<li><a href="/reference/objects/record-ns/"><code>record:ns</code></a><span>DNS NS record object</span></li>
<li><a href="/reference/objects/record-nsec/"><code>record:nsec</code></a><span>DNS NSEC record object</span></li>
<li><a href="/reference/objects/record-nsec3/"><code>record:nsec3</code></a><span>DNS NSEC3 record object</span></li>
<li><a href="/reference/objects/record-nsec3param/"><code>record:nsec3param</code></a><span>DNS NSEC3 record object</span></li>
<li><a href="/reference/objects/record-ptr/"><code>record:ptr</code></a><span>DNS PTR record object</span></li>
<li><a href="/reference/objects/record-rpz-a/"><code>record:rpz:a</code></a><span>Response Policy Zone Substitute A Record Rule object</span></li>
<li><a href="/reference/objects/record-rpz-a-ipaddress/"><code>record:rpz:a:ipaddress</code></a><span>Response Policy Zone Substitute IPv4 Address Rule object</span></li>
<li><a href="/reference/objects/record-rpz-aaaa/"><code>record:rpz:aaaa</code></a><span>Response Policy Zone Substitute AAAA Record Rule object</span></li>
<li><a href="/reference/objects/record-rpz-aaaa-ipaddress/"><code>record:rpz:aaaa:ipaddress</code></a><span>Response Policy Zone Substitute IPv6 Address Rule object</span></li>
<li><a href="/reference/objects/record-rpz-cname-clientipaddress/"><code>record:rpz:cname:clientipaddress</code></a><span>DNS RPZ CNAMEClientIpAddress record object</span></li>
<li><a href="/reference/objects/record-rpz-cname-clientipaddressdn/"><code>record:rpz:cname:clientipaddressdn</code></a><span>Substitute Domain Name Based on Client IP Address rule object</span></li>
<li><a href="/reference/objects/record-rpz-cname/"><code>record:rpz:cname</code></a><span>DNS Response Policy Zone CNAME record object</span></li>
<li><a href="/reference/objects/record-rpz-cname-ipaddress/"><code>record:rpz:cname:ipaddress</code></a><span>DNS RPZ CNAMEIpAddress record object</span></li>
<li><a href="/reference/objects/record-rpz-cname-ipaddressdn/"><code>record:rpz:cname:ipaddressdn</code></a><span>Substitute Domain Name Based on IP Address rule object</span></li>
<li><a href="/reference/objects/record-rpz-https/"><code>record:rpz:https</code></a><span>Response Policy Zone Substitute HTTPS Record Rule object</span></li>
<li><a href="/reference/objects/record-rpz-mx/"><code>record:rpz:mx</code></a><span>Response Policy Zone Substitute MX Record Rule object</span></li>
<li><a href="/reference/objects/record-rpz-naptr/"><code>record:rpz:naptr</code></a><span>Response Policy Zone Substitute NAPTR Record Rule object</span></li>
<li><a href="/reference/objects/record-rpz-ptr/"><code>record:rpz:ptr</code></a><span>Response Policy Zone Substitute PTR Record Rule object</span></li>
<li><a href="/reference/objects/record-rpz-srv/"><code>record:rpz:srv</code></a><span>Response Policy Zone Substitute SRV Record Rule object</span></li>
<li><a href="/reference/objects/record-rpz-svcb/"><code>record:rpz:svcb</code></a><span>Response Policy Zone Substitute SVCB Record Rule object</span></li>
<li><a href="/reference/objects/record-rpz-txt/"><code>record:rpz:txt</code></a><span>Response Policy Zone Substitute TXT Record Rule object</span></li>
<li><a href="/reference/objects/record-rrsig/"><code>record:rrsig</code></a><span>DNS RRSIG record object</span></li>
<li><a href="/reference/objects/record-srv/"><code>record:srv</code></a><span>DNS SRV record object</span></li>
<li><a href="/reference/objects/record-svcb/"><code>record:svcb</code></a><span>DNS SVCB record object</span></li>
<li><a href="/reference/objects/record-tlsa/"><code>record:tlsa</code></a><span>DNS TLSA record object</span></li>
<li><a href="/reference/objects/record-txt/"><code>record:txt</code></a><span>DNS TXT record object</span></li>
<li><a href="/reference/objects/record-unknown/"><code>record:unknown</code></a><span>DNS UNKNOWN record object</span></li>
<li><a href="/reference/objects/recordnamepolicy/"><code>recordnamepolicy</code></a><span>Record name policy object</span></li>
<li><a href="/reference/objects/sharedrecord-a/"><code>sharedrecord:a</code></a><span>DNS Shared A record object</span></li>
<li><a href="/reference/objects/sharedrecord-aaaa/"><code>sharedrecord:aaaa</code></a><span>DNS Shared AAAA record object</span></li>
<li><a href="/reference/objects/sharedrecord-cname/"><code>sharedrecord:cname</code></a><span>DNS Shared CNAME record object</span></li>
<li><a href="/reference/objects/sharedrecord-mx/"><code>sharedrecord:mx</code></a><span>DNS Shared MX record object</span></li>
<li><a href="/reference/objects/sharedrecord-srv/"><code>sharedrecord:srv</code></a><span>DNS Shared SRV record object</span></li>
<li><a href="/reference/objects/sharedrecord-txt/"><code>sharedrecord:txt</code></a><span>DNS Shared TXT record object</span></li>
<li><a href="/reference/objects/sharedrecordgroup/"><code>sharedrecordgroup</code></a><span>DNS Shared Record Group object</span></li>
<li><a href="/reference/objects/superhost/"><code>superhost</code></a><span>SuperHost object</span></li>
<li><a href="/reference/objects/superhostchild/"><code>superhostchild</code></a><span>Super Host Child object</span></li>
<li><a href="/reference/objects/view/"><code>view</code></a><span>DNS View object</span></li>
<li><a href="/reference/objects/zone-auth/"><code>zone_auth</code></a><span>DNS Authoritative Zone object</span></li>
<li><a href="/reference/objects/zone-auth-discrepancy/"><code>zone_auth_discrepancy</code></a><span>Zone discrepancy information object</span></li>
<li><a href="/reference/objects/zone-delegated/"><code>zone_delegated</code></a><span>DNS Delegated Zone object</span></li>
<li><a href="/reference/objects/zone-forward/"><code>zone_forward</code></a><span>DNS Forward Zone object</span></li>
<li><a href="/reference/objects/zone-rp/"><code>zone_rp</code></a><span>DNS Response Policy Zone object</span></li>
<li><a href="/reference/objects/zone-stub/"><code>zone_stub</code></a><span>DNS Stub Zone object</span></li>
</ul>
</section>

<section class="object-category-panel" aria-labelledby="objects-dhcp">
<h2 id="objects-dhcp">DHCP <span>(41)</span></h2>
<p>DHCP, IPAM, networks, ranges, leases, options, and address-management objects.</p>
<ul class="object-index object-index-detailed">
<li><a href="/reference/objects/dhcp-statistics/"><code>dhcp:statistics</code></a><span>DHCP Statistics object</span></li>
<li><a href="/reference/objects/dhcpfailover/"><code>dhcpfailover</code></a><span>DHCP Failover Association object</span></li>
<li><a href="/reference/objects/dhcpoptiondefinition/"><code>dhcpoptiondefinition</code></a><span>DHCP option definition object</span></li>
<li><a href="/reference/objects/dhcpoptionspace/"><code>dhcpoptionspace</code></a><span>DHCP option space object</span></li>
<li><a href="/reference/objects/filterfingerprint/"><code>filterfingerprint</code></a><span>DHCP Fingerprint Filter object</span></li>
<li><a href="/reference/objects/filtermac/"><code>filtermac</code></a><span>DHCP MAC Address Filter object</span></li>
<li><a href="/reference/objects/filternac/"><code>filternac</code></a><span>DHCP NAC Filter object</span></li>
<li><a href="/reference/objects/filteroption/"><code>filteroption</code></a><span>DHCP filter option object</span></li>
<li><a href="/reference/objects/filterrelayagent/"><code>filterrelayagent</code></a><span>The filter relay agent object</span></li>
<li><a href="/reference/objects/fingerprint/"><code>fingerprint</code></a><span>DHCP Fingerprint object</span></li>
<li><a href="/reference/objects/fixedaddress/"><code>fixedaddress</code></a><span>DHCP Fixed Address object</span></li>
<li><a href="/reference/objects/fixedaddresstemplate/"><code>fixedaddresstemplate</code></a><span>The fixed address template object</span></li>
<li><a href="/reference/objects/grid-dhcpproperties/"><code>grid:dhcpproperties</code></a><span>Grid DHCP properties object</span></li>
<li><a href="/reference/objects/ipam-statistics/"><code>ipam:statistics</code></a><span>IPAM statistics object</span></li>
<li><a href="/reference/objects/ipv4address/"><code>ipv4address</code></a><span>IPAM IPv4Address object</span></li>
<li><a href="/reference/objects/ipv6address/"><code>ipv6address</code></a><span>IPAM IPv6Address object</span></li>
<li><a href="/reference/objects/ipv6dhcpoptiondefinition/"><code>ipv6dhcpoptiondefinition</code></a><span>DHCP IPv6 option definition object</span></li>
<li><a href="/reference/objects/ipv6dhcpoptionspace/"><code>ipv6dhcpoptionspace</code></a><span>DHCP IPv6 option space object</span></li>
<li><a href="/reference/objects/ipv6filteroption/"><code>ipv6filteroption</code></a><span>DHCP filter option object</span></li>
<li><a href="/reference/objects/ipv6fixedaddress/"><code>ipv6fixedaddress</code></a><span>DHCP IPv6 Fixed Address object</span></li>
<li><a href="/reference/objects/ipv6fixedaddresstemplate/"><code>ipv6fixedaddresstemplate</code></a><span>The IPv6 fixed address template object</span></li>
<li><a href="/reference/objects/ipv6network/"><code>ipv6network</code></a><span>DHCP IPv6Network object</span></li>
<li><a href="/reference/objects/ipv6networkcontainer/"><code>ipv6networkcontainer</code></a><span>DHCP IPv6NetworkContainer object</span></li>
<li><a href="/reference/objects/ipv6networktemplate/"><code>ipv6networktemplate</code></a><span>DHCP IPv6 network template object</span></li>
<li><a href="/reference/objects/ipv6range/"><code>ipv6range</code></a><span>DHCP IPv6 Range object</span></li>
<li><a href="/reference/objects/ipv6rangetemplate/"><code>ipv6rangetemplate</code></a><span>IPv6 DHCP Range template object</span></li>
<li><a href="/reference/objects/ipv6sharednetwork/"><code>ipv6sharednetwork</code></a><span>DHCP IPv6 Shared Network object</span></li>
<li><a href="/reference/objects/lease/"><code>lease</code></a><span>DHCP Lease object</span></li>
<li><a href="/reference/objects/macfilteraddress/"><code>macfilteraddress</code></a><span>MAC Filter Address object</span></li>
<li><a href="/reference/objects/member-dhcpproperties/"><code>member:dhcpproperties</code></a><span>Member DHCP properties object</span></li>
<li><a href="/reference/objects/msserver-dhcp/"><code>msserver:dhcp</code></a><span>Microsoft Server DHCP properties object</span></li>
<li><a href="/reference/objects/mssuperscope/"><code>mssuperscope</code></a><span>Microsoft DHCP superscope object</span></li>
<li><a href="/reference/objects/network/"><code>network</code></a><span>DHCP Network object</span></li>
<li><a href="/reference/objects/networkcontainer/"><code>networkcontainer</code></a><span>DHCP Network Container object</span></li>
<li><a href="/reference/objects/networktemplate/"><code>networktemplate</code></a><span>DHCP Network template object</span></li>
<li><a href="/reference/objects/networkview/"><code>networkview</code></a><span>DHCP NetworkView object</span></li>
<li><a href="/reference/objects/orderedranges/"><code>orderedranges</code></a><span>Ordered DHCP ranges object</span></li>
<li><a href="/reference/objects/range/"><code>range</code></a><span>DHCP Range object</span></li>
<li><a href="/reference/objects/rangetemplate/"><code>rangetemplate</code></a><span>DHCP Range template object</span></li>
<li><a href="/reference/objects/roaminghost/"><code>roaminghost</code></a><span>DHCP Roaming Host object</span></li>
<li><a href="/reference/objects/sharednetwork/"><code>sharednetwork</code></a><span>DHCP Shared Network object</span></li>
</ul>
</section>

<section class="object-category-panel" aria-labelledby="objects-traffic-control">
<h2 id="objects-traffic-control">Traffic Control <span>(23)</span></h2>
<p>DNS Traffic Control objects, monitors, pools, servers, topology, and DTC records.</p>
<ul class="object-index object-index-detailed">
<li><a href="/reference/objects/dtc-allrecords/"><code>dtc:allrecords</code></a><span>DTC AllRecords object</span></li>
<li><a href="/reference/objects/dtc-certificate/"><code>dtc:certificate</code></a><span>DTC Certificate object</span></li>
<li><a href="/reference/objects/dtc/"><code>dtc</code></a><span>DTC object</span></li>
<li><a href="/reference/objects/dtc-lbdn/"><code>dtc:lbdn</code></a><span>DTC LBDN object</span></li>
<li><a href="/reference/objects/dtc-monitor/"><code>dtc:monitor</code></a><span>DTC monitor object</span></li>
<li><a href="/reference/objects/dtc-monitor-http/"><code>dtc:monitor:http</code></a><span>DTC HTTP monitor object</span></li>
<li><a href="/reference/objects/dtc-monitor-icmp/"><code>dtc:monitor:icmp</code></a><span>DTC ICMP monitor object</span></li>
<li><a href="/reference/objects/dtc-monitor-pdp/"><code>dtc:monitor:pdp</code></a><span>DTC PDP monitor object</span></li>
<li><a href="/reference/objects/dtc-monitor-sip/"><code>dtc:monitor:sip</code></a><span>DTC SIP monitor object</span></li>
<li><a href="/reference/objects/dtc-monitor-snmp/"><code>dtc:monitor:snmp</code></a><span>DTC SNMP monitor object</span></li>
<li><a href="/reference/objects/dtc-monitor-tcp/"><code>dtc:monitor:tcp</code></a><span>DTC TCP monitor object</span></li>
<li><a href="/reference/objects/dtc-object/"><code>dtc:object</code></a><span>DTC object</span></li>
<li><a href="/reference/objects/dtc-pool/"><code>dtc:pool</code></a><span>DTC Pool object</span></li>
<li><a href="/reference/objects/dtc-record-a/"><code>dtc:record:a</code></a><span>DTC A Record object</span></li>
<li><a href="/reference/objects/dtc-record-aaaa/"><code>dtc:record:aaaa</code></a><span>DTC AAAA Record object</span></li>
<li><a href="/reference/objects/dtc-record-cname/"><code>dtc:record:cname</code></a><span>DTC CNAME Record object</span></li>
<li><a href="/reference/objects/dtc-record-naptr/"><code>dtc:record:naptr</code></a><span>DTC NAPTR Record object</span></li>
<li><a href="/reference/objects/dtc-record-srv/"><code>dtc:record:srv</code></a><span>DTC SRV Record object</span></li>
<li><a href="/reference/objects/dtc-server/"><code>dtc:server</code></a><span>DTC Server object</span></li>
<li><a href="/reference/objects/dtc-topology/"><code>dtc:topology</code></a><span>DTC Topology object</span></li>
<li><a href="/reference/objects/dtc-topology-label/"><code>dtc:topology:label</code></a><span>DTC Topology Label object</span></li>
<li><a href="/reference/objects/dtc-topology-rule/"><code>dtc:topology:rule</code></a><span>DTC Topology Rule object</span></li>
<li><a href="/reference/objects/record-dtclbdn/"><code>record:dtclbdn</code></a><span>DTC LBDN object</span></li>
</ul>
</section>

<section class="object-category-panel" aria-labelledby="objects-discovery">
<h2 id="objects-discovery">Discovery <span>(16)</span></h2>
<p>Network discovery, discovered devices, interfaces, SDN data, diagnostics, and discovery tasks.</p>
<ul class="object-index object-index-detailed">
<li><a href="/reference/objects/discovery-credentialgroup/"><code>discovery:credentialgroup</code></a><span>The Credential group object</span></li>
<li><a href="/reference/objects/discovery-device/"><code>discovery:device</code></a><span>Discovery Device object</span></li>
<li><a href="/reference/objects/discovery-devicecomponent/"><code>discovery:devicecomponent</code></a><span>Device Component object</span></li>
<li><a href="/reference/objects/discovery-deviceinterface/"><code>discovery:deviceinterface</code></a><span>Device Interface object</span></li>
<li><a href="/reference/objects/discovery-deviceneighbor/"><code>discovery:deviceneighbor</code></a><span>Device Neighbor object</span></li>
<li><a href="/reference/objects/discovery-devicesupportbundle/"><code>discovery:devicesupportbundle</code></a><span>Device support bundle object</span></li>
<li><a href="/reference/objects/discovery-diagnostictask/"><code>discovery:diagnostictask</code></a><span>The discovery diagnostic task object</span></li>
<li><a href="/reference/objects/discovery-gridproperties/"><code>discovery:gridproperties</code></a><span>The Grid discovery properties object</span></li>
<li><a href="/reference/objects/discovery/"><code>discovery</code></a><span>Discovery object</span></li>
<li><a href="/reference/objects/discovery-memberproperties/"><code>discovery:memberproperties</code></a><span>The Grid discovery member properties object</span></li>
<li><a href="/reference/objects/discovery-sdnnetwork/"><code>discovery:sdnnetwork</code></a><span>The SDN network object</span></li>
<li><a href="/reference/objects/discovery-status/"><code>discovery:status</code></a><span>Discovery Status object</span></li>
<li><a href="/reference/objects/discovery-vrf/"><code>discovery:vrf</code></a><span>The VRF object</span></li>
<li><a href="/reference/objects/discoverytask/"><code>discoverytask</code></a><span>The discovery task object</span></li>
<li><a href="/reference/objects/network-discovery/"><code>network_discovery</code></a><span>Network discovery object</span></li>
<li><a href="/reference/objects/vdiscoverytask/"><code>vdiscoverytask</code></a><span>Discovery task object</span></li>
</ul>
</section>

<section class="object-category-panel" aria-labelledby="objects-cloud">
<h2 id="objects-cloud">Cloud <span>(6)</span></h2>
<p>Cloud integration task and user objects grouped by provider.</p>
<section class="object-subcategory-panel" aria-labelledby="objects-cloud-aws">
<h3 id="objects-cloud-aws">AWS <span>(2)</span></h3>
<ul class="object-index object-index-detailed">
<li><a href="/reference/objects/awsrte53taskgroup/"><code>awsrte53taskgroup</code></a><span>AWS Route53 task group object</span></li>
<li><a href="/reference/objects/awsuser/"><code>awsuser</code></a><span>AWS User object</span></li>
</ul>
</section>
<section class="object-subcategory-panel" aria-labelledby="objects-cloud-gcp">
<h3 id="objects-cloud-gcp">GCP <span>(2)</span></h3>
<ul class="object-index object-index-detailed">
<li><a href="/reference/objects/gcpdnstaskgroup/"><code>gcpdnstaskgroup</code></a><span>Gcp DNS task group object</span></li>
<li><a href="/reference/objects/gcpuser/"><code>gcpuser</code></a><span>GCP User object</span></li>
</ul>
</section>
<section class="object-subcategory-panel" aria-labelledby="objects-cloud-azure">
<h3 id="objects-cloud-azure">Azure <span>(2)</span></h3>
<ul class="object-index object-index-detailed">
<li><a href="/reference/objects/azurednstaskgroup/"><code>azurednstaskgroup</code></a><span>Azure DNS task group object</span></li>
<li><a href="/reference/objects/azureuser/"><code>azureuser</code></a><span>Azure User object</span></li>
</ul>
</section>
</section>

<section class="object-category-panel" aria-labelledby="objects-security">
<h2 id="objects-security">Security <span>(43)</span></h2>
<p>Authentication, certificates, threat protection, parental control, security endpoints, and security services.</p>
<ul class="object-index object-index-detailed">
<li><a href="/reference/objects/ad-auth-service/"><code>ad_auth_service</code></a><span>Active Directory Authentication Service object</span></li>
<li><a href="/reference/objects/authpolicy/"><code>authpolicy</code></a><span>The authentication policy object</span></li>
<li><a href="/reference/objects/cacertificate/"><code>cacertificate</code></a><span>CA Certificate object</span></li>
<li><a href="/reference/objects/captiveportal/"><code>captiveportal</code></a><span>Captive portal object</span></li>
<li><a href="/reference/objects/certificate-authservice/"><code>certificate:authservice</code></a><span>Certificate authentication service object</span></li>
<li><a href="/reference/objects/dxl-endpoint/"><code>dxl:endpoint</code></a><span>The Data Exchange Layer endpoint object</span></li>
<li><a href="/reference/objects/grid-threatinsight/"><code>grid:threatinsight</code></a><span>Grid threat insight object</span></li>
<li><a href="/reference/objects/grid-threatprotection/"><code>grid:threatprotection</code></a><span>The Grid threat protection object</span></li>
<li><a href="/reference/objects/hsm-allgroups/"><code>hsm:allgroups</code></a><span>All Hardware Security Module groups object</span></li>
<li><a href="/reference/objects/hsm-entrustnshieldgroup/"><code>hsm:entrustnshieldgroup</code></a><span>The Entrust nShield Harware Security Module group object</span></li>
<li><a href="/reference/objects/hsm-safenetgroup/"><code>hsm:safenetgroup</code></a><span>The Hardware Security Module SafeNet group object</span></li>
<li><a href="/reference/objects/hsm-thalesgroup/"><code>hsm:thalesgroup</code></a><span>The Thales Harware Security Module group object</span></li>
<li><a href="/reference/objects/hsm-thaleslunagroup/"><code>hsm:thaleslunagroup</code></a><span>The Hardware Security Module Thales Luna group object</span></li>
<li><a href="/reference/objects/kerberoskey/"><code>kerberoskey</code></a><span>Kerberos key object</span></li>
<li><a href="/reference/objects/ldap-auth-service/"><code>ldap_auth_service</code></a><span>The LDAP authentication service object</span></li>
<li><a href="/reference/objects/localuser-authservice/"><code>localuser:authservice</code></a><span>Local user authentication service object</span></li>
<li><a href="/reference/objects/member-threatinsight/"><code>member:threatinsight</code></a><span>Grid member threat insight object</span></li>
<li><a href="/reference/objects/member-threatprotection/"><code>member:threatprotection</code></a><span>Member threat protection object</span></li>
<li><a href="/reference/objects/outbound-cloudclient/"><code>outbound:cloudclient</code></a><span>OutBoundCloudClient object</span></li>
<li><a href="/reference/objects/parentalcontrol-avp/"><code>parentalcontrol:avp</code></a><span>The parental control AVP object</span></li>
<li><a href="/reference/objects/parentalcontrol-blockingpolicy/"><code>parentalcontrol:blockingpolicy</code></a><span>Parental control blocking policy object</span></li>
<li><a href="/reference/objects/parentalcontrol-subscriber/"><code>parentalcontrol:subscriber</code></a><span>The parental control subscriber object</span></li>
<li><a href="/reference/objects/parentalcontrol-subscriberrecord/"><code>parentalcontrol:subscriberrecord</code></a><span>Parental control subscriber record object</span></li>
<li><a href="/reference/objects/parentalcontrol-subscribersite/"><code>parentalcontrol:subscribersite</code></a><span>Subscriber site parental control properties object</span></li>
<li><a href="/reference/objects/pxgrid-endpoint/"><code>pxgrid:endpoint</code></a><span>The PXGrid endpoint object</span></li>
<li><a href="/reference/objects/radius-authservice/"><code>radius:authservice</code></a><span>The RADIUS authentication service object</span></li>
<li><a href="/reference/objects/saml-authservice/"><code>saml:authservice</code></a><span>SAML authentication service object</span></li>
<li><a href="/reference/objects/snmpuser/"><code>snmpuser</code></a><span>SNMP user object</span></li>
<li><a href="/reference/objects/syslog-endpoint/"><code>syslog:endpoint</code></a><span>The syslog endpoint object</span></li>
<li><a href="/reference/objects/tacacsplus-authservice/"><code>tacacsplus:authservice</code></a><span>The TACACS+ authentication service object</span></li>
<li><a href="/reference/objects/taxii/"><code>taxii</code></a><span>Taxii Member object</span></li>
<li><a href="/reference/objects/threatinsight-allowlist/"><code>threatinsight:allowlist</code></a><span>Threat insight allowlist object</span></li>
<li><a href="/reference/objects/threatinsight-cloudclient/"><code>threatinsight:cloudclient</code></a><span>Threat Insight Cloud Client object</span></li>
<li><a href="/reference/objects/threatinsight-insight-allowlist/"><code>threatinsight:insight_allowlist</code></a><span>Threat insight allowlist object</span></li>
<li><a href="/reference/objects/threatinsight-moduleset/"><code>threatinsight:moduleset</code></a><span>Threat insight module set object</span></li>
<li><a href="/reference/objects/threatprotection-grid-rule/"><code>threatprotection:grid:rule</code></a><span>Threat protection custom rule object</span></li>
<li><a href="/reference/objects/threatprotection-profile/"><code>threatprotection:profile</code></a><span>The Threat Protection profile object</span></li>
<li><a href="/reference/objects/threatprotection-profile-rule/"><code>threatprotection:profile:rule</code></a><span>Threat Protection Profile Rule object</span></li>
<li><a href="/reference/objects/threatprotection-rule/"><code>threatprotection:rule</code></a><span>Member Threat Protection Rule object</span></li>
<li><a href="/reference/objects/threatprotection-rulecategory/"><code>threatprotection:rulecategory</code></a><span>Threat protection rule category object</span></li>
<li><a href="/reference/objects/threatprotection-ruleset/"><code>threatprotection:ruleset</code></a><span>The Grid threat protection ruleset object</span></li>
<li><a href="/reference/objects/threatprotection-ruletemplate/"><code>threatprotection:ruletemplate</code></a><span>Threat protection rule template object</span></li>
<li><a href="/reference/objects/threatprotection-statistics/"><code>threatprotection:statistics</code></a><span>Threat protection statistics object</span></li>
</ul>
</section>

<section class="object-category-panel" aria-labelledby="objects-administration">
<h2 id="objects-administration">Administration <span>(78)</span></h2>
<p>Grid, member, admin, scheduling, import/export, reporting, workflow, and platform administration objects.</p>
<ul class="object-index object-index-detailed">
<li><a href="/reference/objects/admingroup/"><code>admingroup</code></a><span>Admin Group object</span></li>
<li><a href="/reference/objects/adminrole/"><code>adminrole</code></a><span>Admin Role object</span></li>
<li><a href="/reference/objects/adminuser/"><code>adminuser</code></a><span>Admin User object</span></li>
<li><a href="/reference/objects/allendpoints/"><code>allendpoints</code></a><span>All Endpoints object</span></li>
<li><a href="/reference/objects/approvalworkflow/"><code>approvalworkflow</code></a><span>The approval workflow object</span></li>
<li><a href="/reference/objects/bfdtemplate/"><code>bfdtemplate</code></a><span>BFD template object</span></li>
<li><a href="/reference/objects/bulkhost/"><code>bulkhost</code></a><span>Bulkhost object</span></li>
<li><a href="/reference/objects/bulkhostnametemplate/"><code>bulkhostnametemplate</code></a><span>The bulk host name template object</span></li>
<li><a href="/reference/objects/capacityreport/"><code>capacityreport</code></a><span>Grid member capacity report object</span></li>
<li><a href="/reference/objects/csvimporttask/"><code>csvimporttask</code></a><span>CSV Import task object</span></li>
<li><a href="/reference/objects/datacollectioncluster/"><code>datacollectioncluster</code></a><span>DATA collection cluster object</span></li>
<li><a href="/reference/objects/db-objects/"><code>db_objects</code></a><span>The DB Objects object</span></li>
<li><a href="/reference/objects/dbsnapshot/"><code>dbsnapshot</code></a><span>The DBSnapshot WAPI object</span></li>
<li><a href="/reference/objects/deleted-objects/"><code>deleted_objects</code></a><span>The Deleted Objects object</span></li>
<li><a href="/reference/objects/distributionschedule/"><code>distributionschedule</code></a><span>Distribution schedule object</span></li>
<li><a href="/reference/objects/extensibleattributedef/"><code>extensibleattributedef</code></a><span>Extensible Attribute Definition object</span></li>
<li><a href="/reference/objects/federatedrealms/"><code>federatedrealms</code></a><span>Federated realms object</span></li>
<li><a href="/reference/objects/fedipamop/"><code>fedipamop</code></a><span>Federated IPAM operations object</span></li>
<li><a href="/reference/objects/fileop/"><code>fileop</code></a><span>File operations object</span></li>
<li><a href="/reference/objects/ftpuser/"><code>ftpuser</code></a><span>FTP user object</span></li>
<li><a href="/reference/objects/gmcgroup/"><code>gmcgroup</code></a><span>GMC group object</span></li>
<li><a href="/reference/objects/gmcschedule/"><code>gmcschedule</code></a><span>GMC schedule object</span></li>
<li><a href="/reference/objects/grid-cloudapi-cloudstatistics/"><code>grid:cloudapi:cloudstatistics</code></a><span>Grid Cloud Statistics object</span></li>
<li><a href="/reference/objects/grid-cloudapi/"><code>grid:cloudapi</code></a><span>Grid Cloud API object</span></li>
<li><a href="/reference/objects/grid-cloudapi-tenant/"><code>grid:cloudapi:tenant</code></a><span>Grid Cloud API Tenant object</span></li>
<li><a href="/reference/objects/grid-cloudapi-vm/"><code>grid:cloudapi:vm</code></a><span>Grid Cloud API vm object</span></li>
<li><a href="/reference/objects/grid-cloudapi-vmaddress/"><code>grid:cloudapi:vmaddress</code></a><span>Grid Cloud API VM address object</span></li>
<li><a href="/reference/objects/grid-dashboard/"><code>grid:dashboard</code></a><span>Grid Dashboard object</span></li>
<li><a href="/reference/objects/grid-filedistribution/"><code>grid:filedistribution</code></a><span>Grid file distribution object</span></li>
<li><a href="/reference/objects/grid/"><code>grid</code></a><span>Grid object</span></li>
<li><a href="/reference/objects/grid-license-pool/"><code>grid:license_pool</code></a><span>Grid License Pool object</span></li>
<li><a href="/reference/objects/grid-license-pool-container/"><code>grid:license_pool_container</code></a><span>Grid License Pool Container object</span></li>
<li><a href="/reference/objects/grid-maxminddbinfo/"><code>grid:maxminddbinfo</code></a><span>Topology DB Info object</span></li>
<li><a href="/reference/objects/grid-member-cloudapi/"><code>grid:member:cloudapi</code></a><span>Member Cloud API object</span></li>
<li><a href="/reference/objects/grid-servicerestart-group/"><code>grid:servicerestart:group</code></a><span>Service Restart Group object</span></li>
<li><a href="/reference/objects/grid-servicerestart-group-order/"><code>grid:servicerestart:group:order</code></a><span>Restart Group Order object</span></li>
<li><a href="/reference/objects/grid-servicerestart-request-changedobject/"><code>grid:servicerestart:request:changedobject</code></a><span>Grid service restart request changed object</span></li>
<li><a href="/reference/objects/grid-servicerestart-request/"><code>grid:servicerestart:request</code></a><span>Restart Request object</span></li>
<li><a href="/reference/objects/grid-servicerestart-status/"><code>grid:servicerestart:status</code></a><span>Restart Status object</span></li>
<li><a href="/reference/objects/grid-x509certificate/"><code>grid:x509certificate</code></a><span>X509Certificate object</span></li>
<li><a href="/reference/objects/license-gridwide/"><code>license:gridwide</code></a><span>Gridwide license object</span></li>
<li><a href="/reference/objects/mastergrid/"><code>mastergrid</code></a><span>Master Grid object</span></li>
<li><a href="/reference/objects/member-filedistribution/"><code>member:filedistribution</code></a><span>Grid member file distribution object</span></li>
<li><a href="/reference/objects/member/"><code>member</code></a><span>Member object</span></li>
<li><a href="/reference/objects/member-license/"><code>member:license</code></a><span>Member License object</span></li>
<li><a href="/reference/objects/member-parentalcontrol/"><code>member:parentalcontrol</code></a><span>Member mobile security properties object</span></li>
<li><a href="/reference/objects/membercloudsync/"><code>membercloudsync</code></a><span>MemberCloudSync object</span></li>
<li><a href="/reference/objects/memberdfp/"><code>memberdfp</code></a><span>Memberdfp object</span></li>
<li><a href="/reference/objects/msserver-adsites-domain/"><code>msserver:adsites:domain</code></a><span>Active Directory Domain object</span></li>
<li><a href="/reference/objects/msserver-adsites-site/"><code>msserver:adsites:site</code></a><span>Active Directory Site object</span></li>
<li><a href="/reference/objects/msserver/"><code>msserver</code></a><span>Microsoft Server object</span></li>
<li><a href="/reference/objects/multiregions/"><code>multiregions</code></a><span>MultiRegions object</span></li>
<li><a href="/reference/objects/namedacl/"><code>namedacl</code></a><span>Named ACL object</span></li>
<li><a href="/reference/objects/natgroup/"><code>natgroup</code></a><span>Network Address Translation group object</span></li>
<li><a href="/reference/objects/networkuser/"><code>networkuser</code></a><span>Network User object</span></li>
<li><a href="/reference/objects/notification-rest-endpoint/"><code>notification:rest:endpoint</code></a><span>The notification RESTful endpoint object</span></li>
<li><a href="/reference/objects/notification-rest-template/"><code>notification:rest:template</code></a><span>The notification REST template object</span></li>
<li><a href="/reference/objects/notification-rule/"><code>notification:rule</code></a><span>Notification rule object</span></li>
<li><a href="/reference/objects/permission/"><code>permission</code></a><span>Permissions object</span></li>
<li><a href="/reference/objects/request/"><code>request</code></a><span>WAPI handler object</span></li>
<li><a href="/reference/objects/restartservicestatus/"><code>restartservicestatus</code></a><span>Restart service status object</span></li>
<li><a href="/reference/objects/rir/"><code>rir</code></a><span>Regional Internet Registry object</span></li>
<li><a href="/reference/objects/rir-organization/"><code>rir:organization</code></a><span>Regional Internet Registry organization object</span></li>
<li><a href="/reference/objects/ruleset/"><code>ruleset</code></a><span>DNS Ruleset object</span></li>
<li><a href="/reference/objects/scavengingtask/"><code>scavengingtask</code></a><span>DNS scavenging task object</span></li>
<li><a href="/reference/objects/scheduledtask/"><code>scheduledtask</code></a><span>Scheduled Task object</span></li>
<li><a href="/reference/objects/search/"><code>search</code></a><span>Search object</span></li>
<li><a href="/reference/objects/smartfolder-children/"><code>smartfolder:children</code></a><span>Smart Folder children object</span></li>
<li><a href="/reference/objects/smartfolder-global/"><code>smartfolder:global</code></a><span>Global Smart Folder object</span></li>
<li><a href="/reference/objects/smartfolder-personal/"><code>smartfolder:personal</code></a><span>Personal Smart Folder object</span></li>
<li><a href="/reference/objects/tftpfiledir/"><code>tftpfiledir</code></a><span>TFTP file or directory object</span></li>
<li><a href="/reference/objects/upgradegroup/"><code>upgradegroup</code></a><span>Upgrade group object</span></li>
<li><a href="/reference/objects/upgradeschedule/"><code>upgradeschedule</code></a><span>Upgrade schedule object</span></li>
<li><a href="/reference/objects/upgradestatus/"><code>upgradestatus</code></a><span>The upgrade status object</span></li>
<li><a href="/reference/objects/userprofile/"><code>userprofile</code></a><span>User profile object</span></li>
<li><a href="/reference/objects/vlan/"><code>vlan</code></a><span>VLAN object</span></li>
<li><a href="/reference/objects/vlanrange/"><code>vlanrange</code></a><span>VLAN Range object</span></li>
<li><a href="/reference/objects/vlanview/"><code>vlanview</code></a><span>VLAN View object</span></li>
</ul>
</section>

<section class="object-category-panel" aria-labelledby="objects-other">
<h2 id="objects-other">Other / Needs Review <span>(0)</span></h2>
<p>Objects that do not match an approved domain rule.</p>
<ul class="object-index object-index-detailed">

</ul>
</section>
