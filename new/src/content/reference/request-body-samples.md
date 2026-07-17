---
layout: "layouts/page.njk"
title: "Request Body Samples"
description: "Migrated reference material from samplebodyrequests.html."
section: "Reference"
---
<div class="callout warning"><strong>Legacy source:</strong> This section preserves migrated reference material from the original generated documentation. New workflow pages use placeholder credentials and modern example standards.</div>

<section id="examples-using-object-body-requests">
<a id="samplebody-start"></a><h1>Examples using object body requests</h1>
<p>The following sections demonstrate how to interact with WAPI via a single entry
point.</p>
<section id="single-object-body-request-example">
<a id="samplebody-single"></a><h2>Single object body request example</h2>
<p>Use a POST request to get the Host record with the name “test.somewhere.com”:</p>
<pre class="code-block"><code>https://${WAPI_HOST}/wapi/v2.13.7/request
</code></pre>
<p>With a body:</p>
<pre class="code-block"><code>{
    &quot;data&quot;: {
        &quot;name&quot;: &quot;test.somewhere.com&quot;
    },
    &quot;method&quot;: &quot;GET&quot;,
    &quot;object&quot;: &quot;record:host&quot;
}
</code></pre>
</section>
<section id="multiple-object-body-request-example">
<a id="samplebody-multi"></a><h2>Multiple object body request example</h2>
<p>Use a POST request to get the Host record with the name “test.somewhere.com”,
save its reference to the state object and use it for an update operation:</p>
<pre class="code-block"><code>https://${WAPI_HOST}/wapi/v2.13.7/request
</code></pre>
<p>With a body:</p>
<pre class="code-block"><code>[{
    &quot;method&quot;: &quot;STATE:ASSIGN&quot;,
    &quot;data&quot;: {
            &quot;host_name&quot;: &quot;test.somewhere.com&quot;
    }
},
{
    &quot;method&quot;: &quot;GET&quot;,
    &quot;object&quot;: &quot;record:host&quot;,
    &quot;data&quot;: {
            &quot;name&quot;: &quot;##STATE:host_name:##&quot;
    },
    &quot;assign_state&quot;: {
                    &quot;host_ref&quot;: &quot;_ref&quot;
    },
    &quot;enable_substitution&quot;: true,
    &quot;discard&quot;: true
 },
 {
    &quot;method&quot;: &quot;PUT&quot;,
    &quot;object&quot;: &quot;##STATE:host_ref:##&quot;,
    &quot;enable_substitution&quot;: true,
    &quot;data&quot;: {
            &quot;comment&quot;: &quot;new comment&quot;
    },
    &quot;args&quot;: {
        &quot;_return_fields&quot;: &quot;comment&quot;
    },
    &quot;assign_state&quot;: {
                    &quot;updated_comment&quot;: &quot;comment&quot;
    },
    &quot;discard&quot;: true
 },
 {
    &quot;method&quot;: &quot;STATE:DISPLAY&quot;
 }
]
</code></pre>
<p>Returns with a body:</p>
<pre class="code-block"><code>{
     &quot;host_name&quot;: &quot;test.somewhere.com&quot;,
     &quot;host_ref&quot;: &quot;record:host/ZG5...zdA:test.somewhere.com/default&quot;,
     &quot;updated_comment&quot;: &quot;new comment&quot;
}
</code></pre>
<p>Use a POST request to get the Host record with the name “host.test.com”,
save array index “ipv4addrs[1]” to the state object and use it for an update
operation:</p>
<pre class="code-block"><code>https://${WAPI_HOST}/wapi/v2.13.7/request
</code></pre>
<p>With a body:</p>
<pre class="code-block"><code>[{
    &quot;method&quot;: &quot;STATE:ASSIGN&quot;,
    &quot;data&quot;: {
            &quot;host_name&quot;: &quot;host.test.com&quot;
    }
},
{
    &quot;method&quot;: &quot;GET&quot;,
    &quot;object&quot;: &quot;record:host&quot;,
    &quot;data&quot;: {
            &quot;name&quot;: &quot;##STATE:host_name:##&quot;
    },
    &quot;args&quot;: {
            &quot;_return_fields&quot;: &quot;ipv4addrs.ipv4addr&quot;
    },
    &quot;assign_state&quot;: {
                    &quot;host_ref&quot;: &quot;_ref&quot;,
                    &quot;subobject&quot;: &quot;ipv4addrs[1]&quot;
    },
    &quot;enable_substitution&quot;: true
 },
 {
    &quot;method&quot;: &quot;PUT&quot;,
    &quot;object&quot;: &quot;##STATE:host_ref:##&quot;,
    &quot;enable_substitution&quot;: true,
    &quot;data&quot;: {
            &quot;comment&quot;: &quot;Requested IP is ##STATE:subobject:##&quot;
    },
    &quot;args&quot;: {
            &quot;_return_fields&quot;: &quot;comment&quot;
    },
    &quot;assign_state&quot;: {
                    &quot;updated_comment&quot;: &quot;comment&quot;
    },
    &quot;discard&quot;: true
 },
 {
    &quot;method&quot;: &quot;STATE:DISPLAY&quot;
 }
]
</code></pre>
<p>Returns with a body:</p>
<pre class="code-block"><code>[{
    &quot;result&quot;: [{
                  &quot;_ref&quot;: &quot;record:host/ZG5...c3Q:host.test.com/default&quot;,
                  &quot;ipv4addrs&quot;: [{
                      &quot;_ref&quot;: &quot;record:host_ipv4addr/ZG5z...xLg:1.1.1.1/host.test.com/default&quot;,
                      &quot;ipv4addr&quot;: &quot;1.1.1.1&quot;
                    },
                    {
                      &quot;_ref&quot;: &quot;record:host_ipv4addr/ZG5...yLg:2.2.2.2/host.test.com/default&quot;,
                      &quot;ipv4addr&quot;: &quot;2.2.2.2&quot;
                    }
                   ]
      }
     ]
 },
 {
    &quot;host_name&quot;: &quot;host.test.com&quot;,
    &quot;host_ref&quot;: &quot;record:host/ZG5...c3Q:host.test.com/default&quot;,
    &quot;subobject&quot;: {
        &quot;_ref&quot;: &quot;record:host_ipv4addr/ZG5...yLg:2.2.2.2/host.test.com/default&quot;,
        &quot;ipv4addr&quot;: &quot;2.2.2.2&quot;
    }
    &quot;updated_comment&quot;: &quot;Requested IP is {&#39;_ref&#39;: &#39;record:host_ipv4addr/ZG5...yLg:2.2.2.2/host.test.com/default&#39;,
                        &#39;ipv4addr&#39;: &#39;2.2.2.2&#39;}&quot;
 }
]
</code></pre>
</section>
<section id="extensible-attribute-example">
<a id="samplebody-ea"></a><h2>Extensible attribute example</h2>
<p>Use a POST request to copy extensible attribute “Building” from an existing
network to a new one using “assign_state” to save the value in the state
object:</p>
<pre class="code-block"><code>https://${WAPI_HOST}/wapi/v2.13.7/request
</code></pre>
<p>With a body:</p>
<pre class="code-block"><code>[{
    &quot;method&quot;: &quot;GET&quot;,
    &quot;object&quot;: &quot;network&quot;,
    &quot;data&quot;: {
            &quot;network&quot;: &quot;10.1.0.0/16&quot;
    },
    &quot;args&quot;: {
            &quot;_return_fields+&quot;: &quot;extattrs&quot;
        },
    &quot;assign_state&quot;: {
        &quot;ea_value&quot;: &quot;*Building&quot;
    },
    &quot;discard&quot;: true
 },
 {
    &quot;method&quot;: &quot;POST&quot;,
    &quot;object&quot;: &quot;network&quot;,
    &quot;data&quot;: {
            &quot;network&quot;: &quot;20.1.0.0/16&quot;,
            &quot;extattrs&quot;: {
                        &quot;Building&quot;: {
                                    &quot;value&quot;: &quot;##STATE:ea_value:##&quot;
                        }
            }
    },
    &quot;enable_substitution&quot;: true
 }
]
</code></pre>
</section>
</section>
