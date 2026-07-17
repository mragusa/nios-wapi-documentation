---
layout: "layouts/page.njk"
title: "Extensible Attribute Reference"
description: "Migrated reference material from extattrsearch.html."
section: "Reference"
---
<div class="callout warning"><strong>Legacy source:</strong> This section preserves migrated reference material from the original generated documentation. New workflow pages use placeholder credentials and modern example standards.</div>

<section id="valid-values-for-extensible-attributes">
<a id="extattrs-values"></a><h1>Valid values for extensible attributes</h1>
<p>Extensible attributes are sets of name/value pairs associated with an
object. The name and the type of value are defined in the extensible
attribute definition.</p>
<p>Objects that support extensible attributes have an
<strong>extattrs</strong> field, which is a dictionary that contains the
name/value dictionary pairs.</p>
<p>Following is an example of using JSON to encode the extensible attributes field:</p>
<pre class="code-block"><code>&quot;extattrs&quot;: {
             &quot;attrstring&quot;: {&quot;value&quot;: &quot;test string&quot;},
             &quot;attrinteger&quot;: {&quot;value&quot;: -1},
             &quot;attremail&quot;: {&quot;value&quot;: &quot;test@test.com&quot;},
             &quot;attrdate&quot;: {&quot;value&quot;: &quot;2011-11-23T11:01:00Z&quot;},
             &quot;attrenum&quot;: {&quot;value&quot;: &quot;Enum Value&quot;},
             }
</code></pre>
<p>where each attribute has a valid type described by its name.</p>
</section>
<section id="extensible-attributes-inheritance">
<a id="extattrs-inheritance"></a><h1>Extensible attributes inheritance</h1>
<p>If inheritance is enabled for this extensible attribute, the following
fields are supported in the extensible attribute value object:</p>
<pre class="code-block"><code>&quot;attr&quot;: {
     &quot;value&quot;: &lt;the extattr value&gt;,
     # The following is a read-only field
     &quot;inheritance_source&quot;: &lt;reference to the object this EA is inheriting from&gt;,

     # The following are write-only fields
     &quot;inheritance_operation&quot;: one of &#39;INHERIT&#39;, &#39;DELETE&#39; or &#39;OVERRIDE&#39;
     &quot;descendants_action&quot;: {
           &quot;option_delete_ea&quot;: one of &#39;REMOVE&#39; or &#39;RETAIN&#39;
           &quot;option_with_ea&quot;: one of &#39;CONVERT&#39;, &#39;INHERIT&#39; or &#39;RETAIN&#39;
           &quot;option_without_ea&quot;: one of &#39;INHERIT&#39; or &#39;NOT_INHERIT&#39;
     }
}
</code></pre>
<p>Following is an example of using JSON to insert a set of
extensible attributes exercising the above fields:</p>
<pre class="code-block"><code>&quot;extattrs&quot;: {
    &quot;EAname&quot;: {
          &quot;descendants_action&quot;: {
                &quot;option_with_ea&quot;: &quot;RETAIN&quot;,
                &quot;option_without_ea&quot;: &quot;NOT_INHERIT&quot;},
          &quot;value&quot;: &quot;EAvalue&quot;}}
</code></pre>
<p><strong>Note:</strong> For extensible attributes inheritance to work correctly with
Host Record object (record:host) use_for_ea_inheritance
should be set to true for one of its IP host addresses:
IPv4 Host address object (record:host_ipv4addr) or
IPv6 Host address object (record:host_ipv6addr).</p>
<section id="inheritance-operation">
<h2>inheritance_operation</h2>
<p>By default, this field is set to ‘OVERRIDE’ if it is not specified.
If it is set to ‘INHERIT’, the value field will be ignored or omitted, and the value
will be set to inherit from the object’s parent.</p>
</section>
<section id="inheritance-source">
<h2>inheritance_source</h2>
<p>This is a read-only field. If present, it contains the reference to the object
from which the value of the extensible attribute is inherited.</p>
</section>
<section id="descendants-action-option-delete-ea">
<h2>descendants_action:option_delete_ea</h2>
<p>This field determines the action to be taken for the object’s children when
the extensible attribute is removed. This field is meaningful only when
inheritance_operation is set to ‘DELETE’.</p>
<p>If this field is set to ‘REMOVE’, the extensible attributes of the object’s children
will also be removed. If it set to ‘RETAIN’, they will be retained.</p>
</section>
<section id="descendants-action-option-with-ea">
<h2>descendants_action:option_with_ea</h2>
<p>This field determines the action to be taken for the object’s children when
the extensible attribute is added or modified. This field is meaningful only when
inheritance_operation is set to ‘INHERIT’.</p>
<p>If this field is set to ‘CONVERT’ and the extensible attribute value of
the object’s children is the same as that of the parent, the value will
change to an inherited attribute. If the value is different, it will not
be changed.</p>
<p>If this field is set to ‘INHERIT’, the extensible attribute value of the
object’s children will be set to inherit from the parent, regardless of
its previous value.</p>
<p>If the field is set to ‘RETAIN’, the extensible attribute value of the
object’s children will not be modified.</p>
</section>
<section id="descendants-action-option-without-ea">
<h2>descendants_action:option_without_ea</h2>
<p>This field determines the action to be taken for the object’s children when
the extensible attribute is added or modified. This field is meaningful only when
inheritance_operation is set to ‘INHERIT’ or ‘OVERRIDE’ and the object’s children do not
have values set for this extensible attribute.</p>
<p>If this field is set to ‘INHERIT’, the object’s children will have a new
extensible attribute added, which is inherited from its parent.</p>
<p>If this field is set to ‘NOT_INHERIT’, no changes will be made to the object’s children.</p>
</section>
</section>
<section id="extensible-attributes-search">
<a id="extattrs-search"></a><h1>Extensible attributes search</h1>
<p>Extensible attributes require a special search syntax. Searches for
extensible attributes are sent by prefixing the extensible attribute
name with an asterisk (*). Standard search suffixes can be applied to
the extensible attribute if they are supported by the attribute type.</p>
<p>For example, a search for all networks that contain a string extensible
attribute named ‘Building’ with a case-insensitive value ‘data center’
should be sent to the server as follows (using HTTP GET):</p>
<pre class="code-block"><code>GET /wapi/v2.13.7/network?*Building:=&#39;Data Center&#39;
</code></pre>
</section>
<section id="extensible-attributes-update">
<a id="extattrs-update"></a><h1>Extensible attributes update</h1>
<p>The extensible attributes field allows +/- to be specified as part of the field
name while updating the object, which will respectively add/modify or remove
the specified extensible attribute. The appliance returns an error when
the specified extensible attribute does not exist. Note that this is supported
only when using JSON to access WAPI.</p>
<p>Following is an example of unconditionally removing the “attrstring” and
“attrinteger” extensible attributes:</p>
<pre class="code-block"><code>&quot;extattrs-&quot;: {
             &quot;attrstring&quot;: {},
             &quot;attrinteger&quot;: {}
             }
</code></pre>
<p>To remove an extensible attribute that has a specific value, the value should
be passed to the request as follows:</p>
<pre class="code-block"><code>&quot;extattrs-&quot;: {
             &quot;attrstring&quot;: {&quot;value&quot;: &quot;test string&quot;},
             }
</code></pre>
<p>If the specified value is different than the existing value, the appliance
returns an error.</p>
<p>Following is an example of adding or updating (if the extensible attribute
already exists) the “attrstring” extensible attribute:</p>
<pre class="code-block"><code>&quot;extattrs+&quot;: {
             &quot;attrstring&quot;: {&quot;value&quot;: &quot;new string&quot;}
             }
</code></pre>
</section>
