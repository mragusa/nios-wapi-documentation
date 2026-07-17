---
layout: "layouts/page.njk"
title: "Legacy cURL Samples"
description: "Migrated reference material from sample.html."
section: "Reference"
---
<div class="callout warning"><strong>Legacy source:</strong> This section preserves migrated reference material from the original generated documentation. New workflow pages use placeholder credentials and modern example standards.</div>

<section id="examples-accessing-wapi-using-curl">
<a id="samplecode-start"></a><h1>Examples accessing WAPI using Curl</h1>
<p>The following sections demonstrate how to interact with WAPI through
<strong>curl</strong> ( see http://curl.haxx.se/ for more information). This sample
code shows you how to create an object, modify it, search for it, and
delete it. The sample code uses the network object and assumes
that no other networks exist on the appliance.</p>
<p><p>Use a trusted CA bundle with curl whenever possible. Use insecure TLS options only for short-lived troubleshooting in controlled environments.</p>
<p>These tests assume that the appliance ip is ${WAPI_HOST}, and that you have
a valid user name of ‘admin’ and a password of ‘<WAPI_PASSWORD>’.</p>
<p><strong>\</strong> at the end of the line means the line was wrapped for documentation
purposes but should be joined with the previous line(s) when entering the
command in your shell.</p>
<p>Note that some shells can interact with quote characters inside the requests.
In case of a failure, consider using the curl <strong>-v</strong> and <strong>–trace-ascii</strong>
options to inspect what has been sent to the server to ensure that your
shell did not affect the requested data.</p>
<section id="standard-sample-code">
<h2>Standard sample code</h2>
<section id="create-a-network">
<h3>Create a network</h3>
<p>To create networks, use a POST request:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/network \
    -d network=10.1.0.0/16
</code></pre>
<p>The server returns a reference of the created network:</p>
<pre class="code-block"><code>&quot;network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:10.1.0.0%2F16&quot;
</code></pre>
<p>To create another network, send another POST request:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/network \
    -d network=10.2.0.0/16
</code></pre>
</section>
<section id="read-a-network">
<h3>Read a network</h3>
<p>To verify that both networks have been created, send a GET request:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET https://${WAPI_HOST}/wapi/v2.13.7/network
</code></pre>
<p>The server returns a list with both networks:</p>
<pre class="code-block"><code>[
    {
        &quot;_ref&quot;: &quot;network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:10.1.0.0%2F16&quot;,
        &quot;network&quot;: &quot;10.1.0.0/16&quot;,
        &quot;network_view&quot;: &quot;default&quot;
    },
    {
        &quot;_ref&quot;: &quot;network/ZG5zLm5ldHdvcmskMTAuMi4wLjAvMTYvMA:10.2.0.0%2F16&quot;,
        &quot;network&quot;: &quot;10.2.0.0/16&quot;,
        &quot;network_view&quot;: &quot;default&quot;
    }
]
</code></pre>
<p>Note that the returned references could be different in your installation. The sample code
uses references returned in the above example. Depending on your installation, make sure that you
use the references your server returns.</p>
</section>
<section id="modify-a-network">
<h3>Modify a network</h3>
<p>To modify a network, send a PUT request. Send the following to modify its comment:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X PUT \
    https://${WAPI_HOST}/wapi/v2.13.7/network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:\
    10.1.0.0%2F16 -d comment=&#39;Sample comment&#39;
</code></pre>
<p>The server still returns the network reference. Note that this could be different from before:</p>
<pre class="code-block"><code>&quot;network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:10.1.0.0%2F16&quot;
</code></pre>
<p>Check that the network was modified, since comment is not a field that is returned by default add _return_fields to the GET request:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET https://${WAPI_HOST}/wapi/v2.13.7/network \
    -d _return_fields=network,network_view,comment
</code></pre>
<p>Note that the 10.1.0.0/16 network has been modified:</p>
<pre class="code-block"><code>[
    {
        &quot;_ref&quot;: &quot;network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:10.1.0.0%2F16&quot;,
        &quot;comment&quot;: &quot;Sample comment&quot;,
        &quot;network&quot;: &quot;10.1.0.0/16&quot;,
        &quot;network_view&quot;: &quot;default&quot;
    },
    {
        &quot;_ref&quot;: &quot;network/ZG5zLm5ldHdvcmskMTAuMi4wLjAvMTYvMA:10.2.0.0%2F16&quot;,
        &quot;network&quot;: &quot;10.2.0.0/16&quot;,
        &quot;network_view&quot;: &quot;default&quot;
    }
]
</code></pre>
</section>
<section id="search-for-a-network">
<h3>Search for a network</h3>
<p>To find networks with comments that contain the word sample in a case-insensitive way:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET https://${WAPI_HOST}/wapi/v2.13.7/network \
    -d comment~:=sample
</code></pre>
<p>The server returns the network we just modified:</p>
<pre class="code-block"><code>[
    {
        &quot;_ref&quot;: &quot;network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:10.1.0.0%2F16&quot;,
        &quot;comment&quot;: &quot;Sample comment&quot;,
        &quot;network&quot;: &quot;10.1.0.0/16&quot;,
        &quot;network_view&quot;: &quot;default&quot;
    }
]
</code></pre>
<p>If there is no match, the server returns an empty list:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET https://${WAPI_HOST}/wapi/v2.13.7/network \
    -d comment~:=nomatch
</code></pre>
<p>The server returns the following:</p>
<pre class="code-block"><code>[]
</code></pre>
</section>
<section id="delete-a-network">
<h3>Delete a network</h3>
<p>To delete a network, send a DELETE request using a reference you have
retrieved by searching. For example, to delete the networks we created
above, send the following:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X DELETE \
    https://${WAPI_HOST}/wapi/v2.13.7/network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:\
    10.1.0.0%2F16
</code></pre>
<p>The server returns the reference of the object it just deleted, if the deletion was successful:</p>
<pre class="code-block"><code>&quot;network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:10.1.0.0%2F16&quot;
</code></pre>
<p>To delete the other network, send the following:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X DELETE \
    https://${WAPI_HOST}/wapi/v2.13.7/network/ZG5zLm5ldHdvcmskMTAuMi4wLjAvMTYvMA:\
    10.2.0.0%2F16
</code></pre>
<p>Note that both networks have been removed:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET https://${WAPI_HOST}/wapi/v2.13.7/network
</code></pre>
<p>The server returns the following:</p>
<pre class="code-block"><code>[]
</code></pre>
</section>
<section id="create-a-host-record">
<h3>Create a host record</h3>
<p>To create a host record in a specified zone, first send the following request to create the zone:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -H &quot;Content-Type: application/json&quot; \
-X POST https://${WAPI_HOST}/wapi/v2.13.7/zone_auth \
-d &#39;{&quot;fqdn&quot;: &quot;zone.com&quot;}&#39;
</code></pre>
<p>Then send the following request to create the host:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -H &quot;Content-Type: application/json&quot; \
-X POST https://${WAPI_HOST}/wapi/v2.13.7/record:host -d \
&#39;{&quot;ipv4addrs&quot;:[{&quot;ipv4addr&quot;:&quot;10.222.0.12&quot;}],&quot;name&quot;:&quot;host.zone.com&quot;}&#39;
</code></pre>
<p>Note that it might be necessary to specify the content type explicitly when using the -d option in curl.</p>
</section>
<section id="schedule-an-object-creation">
<h3>Schedule an object creation.</h3>
<p>To schedule an object creation, use a POST request with the _schedinfo.scheduled_time parameter:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/network \
    -d network=10.1.0.0/16 -d _schedinfo.scheduled_time=1367752903
</code></pre>
<p>The server returns a reference of the created scheduled task:</p>
<pre class="code-block"><code>&quot;scheduledtask/b25lLnF1ZXVlZF90YXNrJDY:6/PENDING&quot;
</code></pre>
</section>
<section id="execute-a-function-call">
<h3>Execute a function call.</h3>
<p>To execute a function call, use a POST request with the _function parameter. For example, first
create a network:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/network \
    -d network=10.1.0.0/16
</code></pre>
<p>the server will then return a reference to the network that was just created:</p>
<pre class="code-block"><code>&quot;network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:10.1.0.0/16/default&quot;
</code></pre>
<p>now use this reference to retrieve the next three available /24 networks in this network
excluding 10.1.1.0/24 and 10.1.3.0/24:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST \
https://${WAPI_HOST}/wapi/v2.13.7/network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:10.1.0.0\
/16/default?_function=next_available_network -H &quot;Content-Type: application/json&quot; \
-d &#39;{&quot;exclude&quot;: [&quot;10.1.1.0/24&quot;, &quot;10.1.3.0/24&quot;], &quot;cidr&quot;: 24, &quot;num&quot;: 3}&#39;
</code></pre>
<p>The server returns a list of available networks with the above constraints:</p>
<pre class="code-block"><code>{
    &quot;networks&quot;: [
            &quot;10.1.0.0/24&quot;,
            &quot;10.1.2.0/24&quot;,
            &quot;10.1.4.0/24&quot;
        ]
}
</code></pre>
</section>
<section id="uploading-a-file-to-the-appliance">
<a id="samplecode-upload"></a><h3>Uploading a file to the appliance</h3>
<p>To upload a file to the appliance, first tell the appliance so:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST \
&#39;https://${WAPI_HOST}/wapi/v2.13.7/fileop?_function=uploadinit&#39;
</code></pre>
<p>The appliance will return the URL and a token value:</p>
<pre class="code-block"><code>{
    &quot;token&quot;: &quot;eJydkMFOwzAMhu9+k......&quot;,
    &quot;url&quot;: &quot;https://${WAPI_HOST}/....&quot;
}
</code></pre>
<p>The file can then be uploaded to the specified URL:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -F name=somefile.txt -F filedata=@somefile.txt \
&#39;https://${WAPI_HOST}/...&#39;
</code></pre>
<p>Finally, we need to signal to the appliance that the upload has been
completed and that it needs to perform the requested action on the
uploaded file. In this example, we will use setfiledest:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST \
&#39;https://${WAPI_HOST}/wapi/v2.13.7/fileop?_function=setfiledest&#39; \
-H &quot;Content-Type: application/json&quot; \
-d &#39;{ &quot;dest_path&quot;: &quot;/somefile.txt&quot;, &quot;type&quot;: &quot;TFTP_FILE&quot;, &#39;
 &#39;&quot;token&quot;: &quot;eJydkMFOwzAMhu9+k...&quot; }&#39;
</code></pre>
</section>
<section id="downloading-a-file-from-the-appliance">
<a id="samplecode-download"></a><h3>Downloading a file from the appliance</h3>
<p>To download a file from the appliance, first select what to download. In
this example, we will download a backup:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST \
&#39;https://${WAPI_HOST}/wapi/v2.13.7/fileop?_function=getgriddata&#39; \
-H &quot;Content-Type: application/json&quot; -d &#39;{&quot;type&quot;: &quot;BACKUP&quot;}&#39;
</code></pre>
<p>The appliance will return a token and a URL from which the file should
be downloaded:</p>
<pre class="code-block"><code>{
    &quot;token&quot;: &quot;eJydUMtuwyAQvO....&quot;,
    &quot;url&quot;: &quot;https://${WAPI_HOST}/....&quot;
}
</code></pre>
<p>We can then download the file:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -H &quot;Content-type:application/force-download&quot; -O \
&quot;https://${WAPI_HOST}/....&quot;
</code></pre>
<p>After the download has been completed, we can signal to the appliance
that the operation is done by calling downloadcomplete and passing the
token we have retrieved in the first step:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST \
&#39;https://${WAPI_HOST}/wapi/v2.13.7/fileop?_function=downloadcomplete&#39; \
-H &quot;Content-Type: application/json&quot; -d &#39;{ &quot;token&quot;: &quot;eJydUMtuwyAQvO+....&quot;}&#39;
</code></pre>
</section>
<section id="executing-a-paging-request">
<a id="samplecode-paging"></a><h3>Executing a paging request</h3>
<p>First insert a zone and some A records:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/zone_auth \
-d fqdn=test1.com
curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/network \
-d network=10.1.0.0/16
curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/record:a \
-d ipv4addr=10.1.0.1 -d name=a1.test1.com
curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/record:a \
-d ipv4addr=10.1.0.2 -d name=a2.test1.com
curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/record:a \
-d ipv4addr=10.1.0.3 -d name=a3.test1.com
curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/record:a \
-d ipv4addr=10.1.0.4 -d name=a4.test1.com
curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST https://${WAPI_HOST}/wapi/v2.13.7/record:a \
-d ipv4addr=10.1.0.5 -d name=a5.test1.com
</code></pre>
<p>Then check that all records have been inserted correctly:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET \
&#39;https://${WAPI_HOST}/wapi/v2.13.7/record:a?name~=test1.com&amp;_return_fields=name&#39;
[
    {
        &quot;_ref&quot;: &quot;record:a/ZG5zLmJpbmRfYSQuXY29tLn3DEwLjEuMC4x:a1.test1.com/default&quot;,
        &quot;name&quot;: &quot;a1.test1.com&quot;
    },
    {
        &quot;_ref&quot;: &quot;record:a/ZG5zLmJpbmRLnRlc3QxLGE1LDEwLjEuMC41:a5.test1.com/default&quot;,
        &quot;name&quot;: &quot;a5.test1.com&quot;
    },
    {
        &quot;_ref&quot;: &quot;record:a/ZG5zLmJpbmRfYSQc3QxLGE0LDEwLjEuMC40:a4.test1.com/default&quot;,
        &quot;name&quot;: &quot;a4.test1.com&quot;
    },
    {
        &quot;_ref&quot;: &quot;record:a/ZG5zLmuY29tLnRlc3QxLGEzLDEwLjEuMC4z:a3.test1.com/default&quot;,
        &quot;name&quot;: &quot;a3.test1.com&quot;
    },
    {
        &quot;_ref&quot;: &quot;record:a/ZG5zLmJpbmRfYSQuX2RLGEyLDEwLjEuMC4y:a2.test1.com/default&quot;,
        &quot;name&quot;: &quot;a2.test1.com&quot;
    }
]
</code></pre>
<p>Now request two records at a time:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET \
&#39;https://${WAPI_HOST}/wapi/v2.13.7/record:a?\
name~=test1.com&amp;_return_fields=name&amp;_paging=1&amp;_max_results=2&amp;_return_as_object=1&#39;
{
    &quot;next_page_id&quot;: &quot;789c5590...4efc1732&quot;,
    &quot;result&quot;: [
        {
            &quot;_ref&quot;: &quot;record:a/ZG5zLmJpbmRfYSQuXY29tLn3DEwLjEuMC4x:a1.test1.com/default&quot;,
            &quot;name&quot;: &quot;a1.test1.com&quot;
        },
        {
            &quot;_ref&quot;: &quot;record:a/ZG5zLmJpbmRLnRlc3QxLGE1LDEwLjEuMC41:a5.test1.com/default&quot;,
            &quot;name&quot;: &quot;a5.test1.com&quot;
        }
    ]
}
</code></pre>
<p>The server has returned the first page of results and a next_page_id to be
used for the next page request. Note that the actual next_page_id will not
contain periods (.). The periods are used here to shorten the actual
ID:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET \
&#39;https://${WAPI_HOST}/wapi/v2.13.7/record:a?_page_id=789c5590...4efc1732&#39;
{
    &quot;next_page_id&quot;: &quot;789c5590...3e113c3d4d&quot;,
    &quot;result&quot;: [
        {
            &quot;_ref&quot;: &quot;record:a/ZG5zLmJpbmRfYSQc3QxLGE0LDEwLjEuMC40:a4.test1.com/default&quot;,
            &quot;name&quot;: &quot;a4.test1.com&quot;
        },
        {
            &quot;_ref&quot;: &quot;record:a/ZG5zLmuY29tLnRlc3QxLGEzLDEwLjEuMC4z:a3.test1.com/default&quot;,
            &quot;name&quot;: &quot;a3.test1.com&quot;
        }
    ]
}
</code></pre>
<p>Let’s now fetch the last page of results using the page_id that was just returned:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET \
&#39;https://${WAPI_HOST}/wapi/v2.13.7/record:a?_page_id=789c5590...3e113c3d4d&#39;
{
    &quot;result&quot;: [
        {
            &quot;_ref&quot;: &quot;record:a/ZG5zLmJpbmRfYSQuX2RLGEyLDEwLjEuMC4y:a2.test1.com/default&quot;,
            &quot;name&quot;: &quot;a2.test1.com&quot;
        }
    ]
}
</code></pre>
<p>Note that the server has not returned a next_page_id because this was the last page of results.</p>
</section>
</section>
<section id="xml-sample-code">
<h2>XML Sample code</h2>
<section id="id1">
<h3>Create a network</h3>
<p>To create networks, use a POST request:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST -HContent-Type:text/xml --data-binary \
    &#39;&lt;value type=&quot;object&quot;&gt;&lt;network&gt;10.1.0.0/16&lt;/network&gt;&lt;/value&gt;&#39; \
    https://${WAPI_HOST}/wapi/v2.13.7/network?_return_type=xml-pretty
</code></pre>
<p>The server returns a reference of the created network:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;value&gt;network/ZG5zLm5ldHdvMS4wLjAvMTYvMA:10.1.0.0%2F16&lt;/value&gt;
</code></pre>
<p>To create another network, send another POST request:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST -HAccept:text/xml -HContent-Type:text/xml \
    --data-binary &#39;&lt;value type=&quot;object&quot;&gt;&lt;network&gt;10.2.0.0/16&lt;/network&gt;&lt;/value&gt;&#39; \
    https://${WAPI_HOST}/wapi/v2.13.7/network?_return_type=xml-pretty
</code></pre>
</section>
<section id="id2">
<h3>Read a network</h3>
<p>To verify that both networks have been created, send a GET request:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET \
https://${WAPI_HOST}/wapi/v2.13.7/network?_return_type=xml-pretty
</code></pre>
<p>The server returns a list with both networks:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;list&gt;
  &lt;value type=&quot;object&quot;&gt;
    &lt;network_view&gt;default&lt;/network_view&gt;
    &lt;_ref&gt;network/ZG5zLm5ldHdvMS4wLjAvMTYvMA:10.1.0.0%2F16&lt;/_ref&gt;
    &lt;network&gt;10.1.0.0/16&lt;/network&gt;
  &lt;/value&gt;
  &lt;value type=&quot;object&quot;&gt;
    &lt;network_view&gt;default&lt;/network_view&gt;
    &lt;_ref&gt;network/ZG5zLm5ldHduMi4wLjAvMTYvMA:10.2.0.0%2F16&lt;/_ref&gt;
    &lt;network&gt;10.2.0.0/16&lt;/network&gt;
  &lt;/value&gt;
&lt;/list&gt;
</code></pre>
<p>Note that the returned references could be different in your installation. The sample code
uses references returned in the above example. Depending on your installation, make sure that you
use the references your server returns.</p>
</section>
<section id="id3">
<h3>Modify a network</h3>
<p>To modify a network, send a PUT request. Send the following to modify its comment:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X PUT -HAccept:text/xml -HContent-Type:text/xml \
    --data-binary &#39;&lt;value type=&quot;object&quot;&gt;&lt;comment&gt;Sample comment&lt;/comment&gt;&lt;/value&gt;&#39; \
    https://${WAPI_HOST}/wapi/v2.13.7/network/ZG5zLm5ldHdvMS4wLjAvMTYvMA:10.1.0.0%2F16?\
    _return_type=xml-pretty
</code></pre>
<p>The server still returns the network reference. Note that this could be different from before:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;value&gt;network/ZG5zLm5ldHdvMS4wLjAvMTYvMA:10.1.0.0%2F16&lt;/value&gt;
</code></pre>
<p>Check that the network was modified, since comment is not a field that is returned by default add _return_fields to the GET request:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET -HAccept:text/xml \
    https://${WAPI_HOST}/wapi/v2.13.7/network \
    -d _return_fields=network,network_view,comment -d _return_type=xml-pretty
</code></pre>
<p>Note that the 10.1.0.0/16 network has been modified:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;list&gt;
  &lt;value type=&quot;object&quot;&gt;
    &lt;comment&gt;Sample comment&lt;/comment&gt;
    &lt;network_view&gt;default&lt;/network_view&gt;
    &lt;_ref&gt;network/ZG5zLm5ldHdvMS4wLjAvMTYvMA:10.1.0.0%2F16&lt;/_ref&gt;
    &lt;network&gt;10.1.0.0/16&lt;/network&gt;
  &lt;/value&gt;
  &lt;value type=&quot;object&quot;&gt;
    &lt;network_view&gt;default&lt;/network_view&gt;
    &lt;_ref&gt;network/ZG5zLm5ldHduMi4wLjAvMTYvMA:10.2.0.0%2F16&lt;/_ref&gt;
    &lt;network&gt;10.2.0.0/16&lt;/network&gt;
  &lt;/value&gt;
&lt;/list&gt;
</code></pre>
</section>
<section id="id4">
<h3>Search for a network</h3>
<p>To find networks with comments that contain the word sample in a case-insensitive way:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET -HAccept:text/xml \
    https://${WAPI_HOST}/wapi/v2.13.7/network -d comment~:=sample \
    -d _return_type=xml-pretty
</code></pre>
<p>The server returns the network we just modified:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;list&gt;
  &lt;value type=&quot;object&quot;&gt;
    &lt;comment&gt;Sample comment&lt;/comment&gt;
    &lt;network_view&gt;default&lt;/network_view&gt;
    &lt;_ref&gt;network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:10.1.0.0%2F16&lt;/_ref&gt;
    &lt;network&gt;10.1.0.0/16&lt;/network&gt;
  &lt;/value&gt;
&lt;/list&gt;
</code></pre>
<p>If there is no match, the server returns an empty list:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET -HAccept:text/xml \
    https://${WAPI_HOST}/wapi/v2.13.7/network -d comment~:=nomatch \
    -d _return_type=xml-pretty
</code></pre>
<p>The server returns the following:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;list&gt;
&lt;/list&gt;
</code></pre>
</section>
<section id="id5">
<h3>Delete a network</h3>
<p>To delete a network, send a DELETE request using a reference you have
retrieved by searching. For example, to delete the networks we created
above, send the following:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X DELETE -HAccept:text/xml \
    https://${WAPI_HOST}/wapi/v2.13.7/network/ZG5zLm5ldHdvcmskMLjAvMTYvMA:10.1.0.0%2F16 \
    -d _return_type=xml-pretty
</code></pre>
<p>The server returns the reference of the object it just deleted, if the deletion was successful:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;value&gt;network/ZG5zLm5ldHdvcmskMLjAvMTYvMA:10.1.0.0%2F16&lt;/value&gt;
</code></pre>
<p>To delete the other network, send the following:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X DELETE -HAccept:text/xml \
    https://${WAPI_HOST}/wapi/v2.13.7/network/ZG5zLm5ldHdAuMi4wLjAvMTYvMA:10.2.0.0%2F16 \
    -d _return_type=xml-pretty
</code></pre>
<p>Note that both networks have been removed:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET -HAccept:text/xml \
    https://${WAPI_HOST}/wapi/v2.13.7/network -d _return_type=xml-pretty
</code></pre>
<p>The server returns the following:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;list&gt;
&lt;/list&gt;
</code></pre>
</section>
<section id="id6">
<h3>Create a host record</h3>
<p>To create a host record in a specified zone, first send the following request to create the zone:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -H &quot;Content-Type: application/xml&quot; -X POST \
https://${WAPI_HOST}/wapi/v2.13.7/zone_auth -d \
&#39;&lt;?xml version=&quot;1.0&quot;?&gt;&lt;value type=&quot;object&quot;&gt;&lt;fqdn&gt;zone.com&lt;/fqdn&gt;&lt;/value&gt;&#39;
</code></pre>
<p>Then send the following request to create the host:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -H &quot;Content-Type: application/xml&quot; -X POST \
https://${WAPI_HOST}/wapi/v2.13.7/record:host -d \
&#39;&lt;?xml version=&quot;1.0&quot;?&gt;&lt;value type=&quot;object&quot;&gt;&lt;name&gt;host.zone.com&lt;/name&gt;&#39;\
&#39;&lt;ipv4addrs&gt;&lt;list&gt;&lt;value type=&quot;object&quot;&gt;&lt;ipv4addr&gt;10.222.0.12&lt;/ipv4addr&gt;&#39;\
&#39;&lt;/value&gt;&lt;/list&gt;&lt;/ipv4addrs&gt;&lt;/value&gt;&#39;
</code></pre>
<p>Note that it might be necessary to specify the content type explicitly when using the -d option in curl.</p>
</section>
<section id="id7">
<h3>Schedule an object creation.</h3>
<p>To schedule an object creation, use a POST request with the _schedinfo.scheduled_time parameter:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST -HContent-Type:text/xml --data-binary \
    &#39;&lt;value type=&quot;object&quot;&gt;&lt;network&gt;10.1.0.0/16&lt;/network&gt;&lt;/value&gt;&#39; \
    &#39;https://${WAPI_HOST}/wapi/v2.13.7/network&#39;\
    &#39;?_return_type=xml-pretty&amp;_schedinfo.scheduled_time=1367752903&#39;
</code></pre>
<p>The server returns a reference of the created scheduled task:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;value&gt;scheduledtask/b25lLnF1ZXVlZF90YXNrJDA:0/PENDING&lt;/value&gt;
</code></pre>
</section>
<section id="id8">
<h3>Execute a function call.</h3>
<p>To execute a function call, use a POST request with the _function parameter. For example, first
create a network:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST -HContent-Type:text/xml --data-binary \
    &#39;&lt;value type=&quot;object&quot;&gt;&lt;network&gt;10.2.0.0/16&lt;/network&gt;&lt;/value&gt;&#39; \
    https://${WAPI_HOST}/wapi/v2.13.7/network?_return_type=xml-pretty
</code></pre>
<p>the server will then return a reference to the network that was just created:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;value&gt;network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:10.1.0.0/16/default&lt;/value&gt;
</code></pre>
<p>now use this reference to retrieve the next three available /24 networks in this network
excluding 10.1.1.0/24 and 10.1.3.0/24:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST -HContent-Type:text/xml --data-binary \
&#39;&lt;value type=&quot;object&quot;&gt;&lt;exclude&gt;&lt;list&gt;&lt;value&gt;10.1.1.0/24&lt;/value&gt;&#39;\
&#39;&lt;value&gt;10.1.3.0/24&lt;/value&gt;&lt;/list&gt;&lt;/exclude&gt;&lt;cidr type=&quot;int&quot;&gt;24&lt;/cidr&gt;&#39;\
&#39;&lt;num type=&quot;int&quot;&gt;3&lt;/num&gt;&lt;/value&gt;&#39; \
&#39;https://${WAPI_HOST}/wapi/v2.13.7/network/ZG5zLm5ldHdvcmskMTAuMS4wLjAvMTYvMA:&#39;\
&#39;10.1.0.0/16/default?_function=next_available_network&amp;_return_type=xml-pretty&#39;
</code></pre>
<p>The server returns a list of available networks with the above constraints:</p>
<pre class="code-block"><code>&lt;?xml version=&quot;1.0&quot;?&gt;
&lt;value type=&quot;object&quot;&gt;
&lt;networks&gt;  &lt;list&gt;
    &lt;value&gt;10.1.0.0/24&lt;/value&gt;
    &lt;value&gt;10.1.2.0/24&lt;/value&gt;
    &lt;value&gt;10.1.4.0/24&lt;/value&gt;
  &lt;/list&gt;
&lt;/networks&gt;&lt;/value&gt;
</code></pre>
</section>
</section>
<section id="certificate-based-authentication">
<a id="samplecode-certauth"></a><h2>Certificate Based Authentication</h2>
<p>This section includes examples for configuring certificate based authentication.
To simplify the examples, self-signed certificate is generated for client certificate
signing.</p>
<section id="generate-self-signed-ca-certificate">
<h3>Generate self-signed CA certificate</h3>
<p>Generate a self-signed certificate and use it as a Certificate Authority (CA)
certificate that is treated as a trusted source for signing client certificates <code class="docutils literal notranslate">*</code>.
To do so, run the openssl <strong>req</strong> command with the <em>-x509</em> argument.</p>
<p>To generate a private key alongside with a certificate, run the <em>-newkey</em> command
with the argument that tells openssl that you need a RSA private key of length 4096.
The <em>-nodes</em> (literally “No-DES”) parameter is used to skip passphrase private key
protection, as follows:</p>
<pre class="code-block"><code>openssl req -x509 -newkey rsa:4096 -nodes -keyout ca.key.pem \
-out ca.cert.pem -days 365 -subj &#39;/CN=ib-root-ca&#39;
</code></pre>
<p><code class="docutils literal notranslate">*</code> - however in a real world using real Certificate Authorities is preferred.</p>
<p>Output:</p>
<pre class="code-block"><code>Generating a 4096 bit RSA private key
..........................................................++
..........................................................++
writing new private key to &#39;ca.key.pem&#39;
-----
</code></pre>
</section>
<section id="generate-certificate-signing-request-csr-for-a-client-certificate">
<h3>Generate Certificate Signing Request (CSR) for a client certificate</h3>
<p>The first step in acquiring client certificate is to create a Certificate Signing
Request (CSR) that is signed by the Certificate Authority. To generate a CSR, run
the openssl <strong>req</strong> command with the <em>-new</em> argument. Same as for the CA certificate,
a client private key is generated using the <em>-newkey</em> option without passphrase
protection (<em>-nodes</em>). The CSR validity period is determined by the <em>-days</em> argument
and is equal to 365 days. Note that the Canonical Name (CN) in the subject should
contain the desired user name, as follows:</p>
<pre class="code-block"><code>openssl req -new -sha256 -newkey rsa:4096 -nodes \
-keyout client.key.pem -days 365 -out client.req.pem \
-subj &#39;/CN=ib-employee&#39;
</code></pre>
<p>Output:</p>
<pre class="code-block"><code>Generating a 4096 bit RSA private key
..........................................................++
.................++
writing new private key to &#39;client.key.pem&#39;
-----
</code></pre>
</section>
<section id="sign-the-client-certificate-with-ca-certificate">
<h3>Sign the client certificate with CA certificate</h3>
<p>The last step in generating the client certificate is the CSR signing by CA.
(In this example, we are using a previously generated CA certificate). To sign
the CSR by a CA, run the openssl <strong>x509</strong> command with the <em>-req</em> argument and
pass the client CSR (client.req.pem), CA Certificate (ca.cert.pem), CA private
key (ca.key.pem) and an arbitrary serial number (1209199). To include
SAN (Subject Alternative Name) e-mail address use <em>-extfile</em> argument (or explicit
configuration file) with <em>subjectAltName</em> set to a desired e-mail address,
as follows:</p>
<pre class="code-block"><code>openssl x509 -req -days 365 \
-extfile &lt;(printf &quot;subjectAltName=email:employee@infoblox.com&quot;) \
-in client.req.pem -CA ca.cert.pem -CAkey ca.key.pem -set_serial 1209199 \
-out client.cert.pem
</code></pre>
<p>Output:</p>
<pre class="code-block"><code>Signature ok
subject=/CN=ib-employee
Getting CA Private Key
</code></pre>
</section>
<section id="upload-ca-certificate">
<h3>Upload CA Certificate</h3>
<p>To upload the CA certificate, you first initialize the data upload procedure.
To initialize the data upload procedure, call the
<a href="/reference/objects/fileop/">fileop</a> <cite>datauploadinit</cite> function that returns the URL
of the destination file and the token that will be used in the certificate
upload operations, as follows:</p>
<pre class="code-block"><code>curl -H &quot;Content-Type:application/json&quot; -k -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST \
https://${WAPI_HOST}/wapi/v2.13.7/fileop?_function=uploadinit -d &#39;{}&#39;
</code></pre>
<p>The server will return URL for direct upload and file token to use in
fileop function calls:</p>
<pre class="code-block"><code>{
    &quot;token&quot;: &quot;eJydUMtOwzAQvO+...&quot;,
    &quot;url&quot;: &quot;https://${WAPI_HOST}/http_direct_file_io/...&quot;
}
</code></pre>
<p>Using curl we can upload contents of the CA certificate (ca.cert.pem) to a URL
returned from <cite>datauploadinit</cite> operation:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -F file=@ca.cert.pem \
&quot;https://${WAPI_HOST}/http_direct_file_io/...&quot;
</code></pre>
<p>To upload the CA certificate (<a href="/reference/objects/cacertificate/">cacertificate</a>),
call the fileop <em>uploadcertificate</em> function with the <em>certificate_usage</em> parameter
set to <strong>EAP_CA</strong>, <em>member</em> set to a desired member hostname, and <em>token</em> set to a
token value returned by a <a href="/reference/objects/fileop/">fileop</a> <cite>datauploadinit</cite> function
call, as follows:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X POST -H &quot;Content-Type: application/json&quot; \
https://${WAPI_HOST}/wapi/v2.13.7/fileop?_function=uploadcertificate -d \
&#39;{
    &quot;certificate_usage&quot;: &quot;EAP_CA&quot;,
    &quot;member&quot;: &quot;infoblox.localdomain&quot;,
    &quot;token&quot;: &quot;eJydUMtOwzAQvO+...&quot;
}&#39;
</code></pre>
<p>The server will return empty dictionary if operation succeeds:</p>
<pre class="code-block"><code>{}
</code></pre>
<p>Run the GET operation to verify that the cacertificate is now present in the
database, as follows:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET https://${WAPI_HOST}/wapi/v2.13.7/cacertificate
</code></pre>
<p>The server will return cacertificate object:</p>
<pre class="code-block"><code>[
    {
        &quot;_ref&quot;: &quot;cacertificate/b25lLmVhcF9j...&quot;,
        &quot;distinguished_name&quot;: &quot;CN=\&quot;ib-root-ca\&quot;&quot;,
        &quot;issuer&quot;: &quot;CN=\&quot;ib-root-ca\&quot;&quot;,
        &quot;serial&quot;: &quot;9f770b9a53359c6b&quot;,
        &quot;valid_not_after&quot;: 1528955885,
        &quot;valid_not_before&quot;: 1497419885
    }
]
</code></pre>
</section>
<section id="create-admin-user">
<h3>Create Admin User</h3>
<p>Create <a href="/reference/objects/adminuser/">adminuser object</a> with <em>name</em> matching the
client.cert.pem SAN e-mail, as follows:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -H &quot;Content-Type: application/json&quot; -X POST \
https://${WAPI_HOST}/wapi/v2.13.7/adminuser -d \
&#39;{
    &quot;admin_groups&quot;: [&quot;admin-group&quot;],
    &quot;name&quot;: &quot;employee@infoblox.com&quot;,
    &quot;password&quot;: &quot;infoblox&quot;
}&#39;
</code></pre>
<p>The server will return a reference to the adminuser that was just created:</p>
<pre class="code-block"><code>&quot;adminuser/b25lLmFkbWluJGVtcGxveWVlQGluZm9ibG94LmNvbQ:employee%40infoblox.com&quot;
</code></pre>
</section>
<section id="create-certificate-authentication-service-cas">
<h3>Create Certificate Authentication Service (CAS)</h3>
<p>Create <a href="/reference/objects/certificate-authservice/">certificate:authservice object</a>
with OCSP disabled (for simplicity), and the CA certificate set to a previously
installed CA certificate (ca.cert.pem). To drop password authentication,
<em>enable_password_request</em> is set to “false”. The <strong>AUTO_MATCH</strong> match type
forces NIOS to extract the username from the certificate and searches for
it in effective authorization policies based on the configured match policies.
The <em>auto_populate_login</em> setting specifies the match policy, that is, match
by e-mail address in the SAN, as follows:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -H &quot;Content-Type: application/json&quot; -X POST \
https://${WAPI_HOST}/wapi/v2.13.7/certificate:authservice -d \
&#39;{
    &quot;name&quot;: &quot;cert-login&quot;,
    &quot;ocsp_check&quot;: &quot;DISABLED&quot;,
    &quot;ca_certificates&quot;: [
        &quot;cacertificate/b25lLmVhcF9j...&quot;
    ],
    &quot;enable_password_request&quot;: false,
    &quot;client_cert_subject&quot;: &quot;&quot;,
    &quot;trust_model&quot;: &quot;DIRECT&quot;,
    &quot;user_match_type&quot;: &quot;AUTO_MATCH&quot;,
    &quot;auto_populate_login&quot;: &quot;SAN_EMAIL&quot;
}&#39;
</code></pre>
<p>The server will return a reference to the certificate:authservice object that was
just created:</p>
<pre class="code-block"><code>&quot;certificate:authservice/b25lLm9jc3BfYXV0aF9zZXJ2aWNlJGNlcnQtbG9naW4:cert-login&quot;
</code></pre>
</section>
<section id="include-cas-to-authentication-policy">
<h3>Include CAS to Authentication Policy</h3>
<p>You need to include the Certificate Authentication Policy in the list of Grid
authentication policies. To do so, first perform the GET operation on the
<a href="/reference/objects/authpolicy/">authpolicy object</a> object, as follows:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -X GET \
https://${WAPI_HOST}/wapi/v2.13.7/authpolicy?_return_fields=auth_services
</code></pre>
<p>The server will return an authpolicy object:</p>
<pre class="code-block"><code>[
    {
        &quot;_ref&quot;: &quot;authpolicy/b25lLnJlbW90ZV9hZG1pbl9wb2xpY3kkMA:authpolicy&quot;,
        &quot;auth_services&quot;: [
            &quot;localuser:authservice/Li5sb2NhbF91c2VyX2F1dGhfc2VydmljZSQw:Local%20Admin&quot;
        ]
    }
]
</code></pre>
<p>Then, update the authpolicy object. Note that the CAS reference should precede the
Local User Authentication Service to avoid server performing password authentication,
as follows:</p>
<pre class="code-block"><code>curl --cacert <ca-bundle.pem> -u ${WAPI_USERNAME}:${WAPI_PASSWORD} -H &quot;Content-Type: application/json&quot; -X PUT \
https://${WAPI_HOST}/wapi/v2.13.7/authpolicy/b25lLnJlbW90ZV9hZG1pbl9wb2xpY3kkMA:authpolicy -d \
&#39;{
    &quot;auth_services&quot;: [
        &quot;certificate:authservice/b25lLm9jc3BfYXV0aF9zZXJ2aWNlJGNlcnQtbG9naW4:cert-login&quot;,
        &quot;localuser:authservice/Li5sb2NhbF91c2VyX2F1dGhfc2VydmljZSQw:Local%20Admin&quot;
    ]
}&#39;
</code></pre>
<p>The server will return reference to the authpolicy object if the operation succeeds:</p>
<pre class="code-block"><code>&quot;authpolicy/b25lLnJlbW90ZV9hZG1pbl9wb2xpY3kkMA:authpolicy&quot;
</code></pre>
</section>
<section id="restart-product-and-run-sample-get">
<h3>Restart product and run sample GET</h3>
<p>Perform the GET operation on any object (admingroup in our example) using the
client key and client certificate, as follows:</p>
<pre class="code-block"><code>curl -k -v -s --key client.key.pem --cert client.cert.pem \
-X GET https://${WAPI_HOST}/wapi/v2.13.7/admingroup
</code></pre>
<p>Verbose (<em>-v</em>) output of the curl command is included to verify the TLS
connection, as follows:</p>
<pre class="code-block"><code>*   Trying ${WAPI_HOST}...
* Connected to ${WAPI_HOST} (${WAPI_HOST}) port 443 (#0)
* ALPN, offering http/1.1
* Cipher selection: ALL:!EXPORT:!EXPORT40:!EXPORT56:!aNULL:!LOW:!RC4:@STRENGTH
* successfully set certificate verify locations:
*   CAfile: /etc/pki/tls/certs/ca-bundle.crt
CApath: none
* TLSv1.2 (OUT), TLS header, Certificate Status (22):
* TLSv1.2 (OUT), TLS handshake, Client hello (1):
* TLSv1.2 (IN), TLS handshake, Server hello (2):
* TLSv1.2 (IN), TLS handshake, Certificate (11):
* TLSv1.2 (IN), TLS handshake, Server key exchange (12):
* TLSv1.2 (IN), TLS handshake, Server finished (14):
* TLSv1.2 (OUT), TLS handshake, Client key exchange (16):
* TLSv1.2 (OUT), TLS change cipher, Client hello (1):
* TLSv1.2 (OUT), TLS handshake, Finished (20):
* TLSv1.2 (IN), TLS change cipher, Client hello (1):
* TLSv1.2 (IN), TLS handshake, Finished (20):
* SSL connection using TLSv1.2 / DHE-RSA-AES128-GCM-SHA256
* ALPN, server did not agree to a protocol
* Server certificate:
*        subject: C=US; ST=California; L=Sunnyvale; O=Infoblox; OU=Engineering; CN=www.infoblox.com
*        start date: 2017-07-13 08:09:23 GMT
*        expire date: 2018-07-13 08:09:23 GMT
*        issuer: C=US; ST=California; L=Sunnyvale; O=Infoblox; OU=Engineering; CN=www.infoblox.com
*        SSL certificate verify result: self signed certificate (18), continuing anyway.
&gt; GET /wapi/v2.13.7/admingroup HTTP/1.1
&gt; Host: ${WAPI_HOST}
&gt; User-Agent: curl/7.43.0
&gt; Accept: */*
&gt;
* TLSv1.2 (IN), TLS handshake, Hello request (0):
* TLSv1.2 (OUT), TLS handshake, Client hello (1):
* TLSv1.2 (IN), TLS handshake, Server hello (2):
* TLSv1.2 (IN), TLS handshake, Certificate (11):
* TLSv1.2 (IN), TLS handshake, Server key exchange (12):
* TLSv1.2 (IN), TLS handshake, Request CERT (13):
* TLSv1.2 (IN), TLS handshake, Server finished (14):
* TLSv1.2 (OUT), TLS handshake, Certificate (11):
* TLSv1.2 (OUT), TLS handshake, Client key exchange (16):
* TLSv1.2 (OUT), TLS handshake, CERT verify (15):
* TLSv1.2 (OUT), TLS change cipher, Client hello (1):
* TLSv1.2 (OUT), TLS handshake, Finished (20):
* TLSv1.2 (IN), TLS change cipher, Client hello (1):
* TLSv1.2 (IN), TLS handshake, Finished (20):
&lt; HTTP/1.1 200 OK
&lt; Date: Thu, 13 Jul 2017 08:25:10 GMT
&lt; WWW-Authenticate: Basic realm=&quot;InfoBlox ONE Platform&quot;
&lt; Cache-Control: no-cache, no-store
&lt; Pragma: no-cache
&lt; Content-Type: application/json
&lt; set-cookie: ibapauth=&quot;ip=${WAPI_HOST},client=API,group=admin-group,ctime=1499934313,timeout=600,mtime=1499934313,su=1,auth=LOCAL,user=employee@infoblox.com,X8E/BVuFP95+srDuipWO5n5xqThqK5XA2F4&quot;; httponly; Path=/; secure
&lt; Transfer-Encoding: chunked
&lt;

[
    {
        &quot;_ref&quot;: &quot;admingroup/b25lLmFkbWluX2dyb3VwJC5zcGx1bmstcmVwb3J0aW5nLWdyb3Vw:splunk-reporting-group&quot;,
        &quot;name&quot;: &quot;splunk-reporting-group&quot;
    },
    {
        &quot;_ref&quot;: &quot;admingroup/b25lLmFkbWluX2dyb3VwJC5hZG1pbi1ncm91cA:admin-group&quot;,
        &quot;name&quot;: &quot;admin-group&quot;
    },
    {
        &quot;_ref&quot;: &quot;admingroup/b25lLmFkbWluX2dyb3VwJC5jbG91ZC1hcGktb25seQ:cloud-api-only&quot;,
        &quot;comment&quot;: &quot;Admins allowed to perform API request on Cloud API&quot;,
        &quot;name&quot;: &quot;cloud-api-only&quot;
    }
]

* Connection #0 to host ${WAPI_HOST} left intact
</code></pre>
<p>Note that you can incorporate the client key in the client certificate (simply concatenate the certificate
and key files), and then use only the <em>–cert</em> option.</p>
</section>
</section>
</section>
