---
layout: "layouts/object.njk"
title: "fileop : File operations object."
objectName: "fileop"
objectTitle: "File operations object"
description: "This object controls uploading and downloading data from the appliance."
sourcePath: "objects/fileop.html"
permalink: "/reference/objects/fileop/index.html"
---

<span id="module-fileop"></span><span id="fileop-file-operations-object"></span>

<section id="file-uploading">
<h2>File uploading</h2>
<p>If a call to ‘uploadinit’ is made, this will return a token and a URL, and
the file will be uploaded to the URL. Depending on what the file is used
for, the appropriate uploading function call will be executed. Example:
setfiledest.</p>
<p>For an invocation example, see the sample code section in the manual
<a href="/reference/legacy-curl-samples/#samplecode-upload">here</a>.</p>
</section>

<section id="file-downloading">
<h2>File downloading</h2>
<p>If a call to the function that provides the requested data (such as
getgriddata) is made, the appliance will return a token and a URL, and the
file will be downloaded from the URL. Afterwards, ‘downloadcomplete’ needs
to be called.</p>
<p>For an invocation example, see the sample code section in the manual
<a href="/reference/legacy-curl-samples/#samplecode-download">here</a>.</p>
<p>Note: the returned URL should be used as-is, without further processing.
Some functions, for example csv_snapshot_file, will return URLs with
embedded %-encoded characters.</p>
</section>

## Object reference

<p>This object cannot be retrieved from the appliance, hence it does not
support references.</p>

## Endpoints

The legacy reference does not document standard REST operations for this object. Use the object-specific Function Calls section or the parent-object response that returns this object.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

<section id="scheduling">
<h2>Scheduling</h2>
<p>The ‘read’ and ‘csv_export’ functions support scheduling, other functions
don’t; ‘csv_export’ supports scheduling only if exporting to a file.</p>
</section>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Read (retrieve)</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

The legacy reference does not document object member fields for this object.

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="download-atp-rule-update">
<a id="fileop-download-atp-rule-update"></a><h3>download_atp_rule_update</h3>
<p>This function is used to download and apply ATP rules.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="downloadcomplete">
<a id="fileop-downloadcomplete"></a><h3>downloadcomplete</h3>
<p>This function is used to signal to the appliance that a file
download operation was completed.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the function call used to request the data.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="update-licenses">
<a id="fileop-update-licenses"></a><h3>update_licenses</h3>
<p>This function is used to upload a license file.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
Upload information. Used to upload license file.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="uploadinit">
<a id="fileop-uploadinit"></a><h3>uploadinit</h3>
<p>This function is used to begin an upload operation.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>filename</strong> ( String. )
This is an optional parameter governing the name of the file
that is being uploaded to the appliance. Unless specified in the
description of the uploaded function that is used, this is going
to be ignored.
The default value is “import_file”.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the upload function.</p>
<p><strong>url</strong> ( String. )
The URL to which the file is being uploaded.</p>
</section>
<section id="upload-creategcpuser">
<a id="fileop-creategcpuser"></a><h3>(upload) creategcpuser</h3>
<p>This function is used to upload service account file for GCP user creation.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>client_credentials_token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>user_name</strong> ( String. ). This parameter is mandatory.
The GCP client’s user name.
Maximum 64 characters.</p>
<p><strong>user_name</strong> ( String. )
The gcp user name which has
been stored</p>
<p><strong>Output fields</strong></p>
<p><strong>user_name</strong> ( String. )
The GCP client’s user name.
Maximum 64 characters.</p>
</section>
<section id="upload-csv-import">
<a id="fileop-csv-import"></a><h3>(upload) csv_import</h3>
<p>This function is used to import objects to the appliance in CSV
format.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “START”, “TEST” )
The action to execute. ‘TEST’ is valid only when operation is set to
‘REPLACE’.
The default value is “START”.</p>
<p><strong>doimport</strong> ( Bool. )
If this is set to True, the import will begin immediately.
The default value is “True”.</p>
<p><strong>on_error</strong> ( String. Valid values are: “CONTINUE”, “STOP” )
The action to be taken if the import operation encounters an error.
The default value is “STOP”.</p>
<p><strong>operation</strong> ( String. Valid values are: “INSERT”, “UPDATE”, “REPLACE”, “DELETE”, “CUSTOM” )
The operation to execute.
The default value is “INSERT”.</p>
<p><strong>separator</strong> ( String. Valid values are: “COMMA”, “SEMICOLON”, “SPACE”, “TAB” )
The separator to be used for the data in the CSV file.
The default value is “COMMA”.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>update_method</strong> ( String. Valid values are: “MERGE”, “OVERRIDE” )
The update method to be used for the operation.
The default value is “OVERRIDE”.</p>
<p><strong>Output fields</strong></p>
<p><strong>csv_import_task</strong> ( String. )
The <a href="#legacy-link">the csvimporttask object</a> that can be used to control
this import task.</p>
</section>
<section id="upload-restapi-template-import">
<a id="fileop-restapi-template-import"></a><h3>(upload) restapi_template_import</h3>
<p>This function is used to import REST API template parameters.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>overwrite</strong> ( Bool. )
Determines if existing templates have to be overwritten.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token used for calling the restapi_template_import function.</p>
<p><strong>Output fields</strong></p>
<p><strong>error_message</strong> ( String. )
Description of an error that occurs if an import operation fails.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall status of import procedure.</p>
</section>
<section id="upload-restoredatabase">
<a id="fileop-restoredatabase"></a><h3>(upload) restoredatabase</h3>
<p>This function is used to restore an existing database backup.
Supported file type is “tar.gz”.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>discovery_data</strong> ( Bool. )
Determines whether to restore NetMRI data.
The default value is “False”.</p>
<p><strong>keep_grid_ip</strong> ( Bool. )
Determines whether to preserve the Grid IP for a forced restore.
The default value is “False”.</p>
<p><strong>mode</strong> ( String. Valid values are: “NORMAL”, “FORCED”, “CLONE” ). This parameter is mandatory.
The restore mode.</p>
<p><strong>nios_data</strong> ( Bool. )
Determines whether to restore the NIOS data.
The default value is “True”.</p>
<p><strong>splunk_app_data</strong> ( Bool. )
Determines whether to restore the Splunk data.
The default value is “False”.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-restoredtcconfig">
<a id="fileop-restoredtcconfig"></a><h3>(upload) restoredtcconfig</h3>
<p>This function is used to upload data to the appliance (
for example a backup).</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>forced</strong> ( Bool. ). This parameter is mandatory.
A flag that indicates if we should force Restore DTC
config process in case of any issues with associating
DTC LBDNS in backup file to DNS zones.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>aborted</strong> ( Bool. )
A flag that indicates if Restore DTC config was aborted
due to any warnings detected in the process.</p>
<p><strong>warning_list</strong> ( String. )
List of warnings detected during DTC Restore attempt</p>
</section>
<section id="upload-set-captive-portal-file">
<a id="fileop-set-captive-portal-file"></a><h3>(upload) set_captive_portal_file</h3>
<p>This function is used to upload a Captive Portal file to the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>filename</strong> ( String. ). This parameter is mandatory.
The name of the file shown to user.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member for which the Captive Portal file
will be uploaded.</p>
<p><strong>override</strong> ( Bool. )
Determines if the previous uploaded file
will be overriden.
The default value is “False”.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>type</strong> ( String. Valid values are: “IMG_LOGO”, “IMG_FOOTER”, “IMG_HEADER”, “AUP” ). This parameter is mandatory.
The captive portal file type.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-set-dhcp-leases">
<a id="fileop-set-dhcp-leases"></a><h3>(upload) set_dhcp_leases</h3>
<p>This function is used to import DHCP leases from the local system
to the Infoblox appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>lease_format</strong> ( String. Valid values are: “ISC_LEASE” )
The lease format.
The default value is “ISC_LEASE”.</p>
<p><strong>lease_precedence</strong> ( String. Valid values are: “KEEP_NEWEST”, “KEEP_PREVIOUS”, “REPLACE_PREVIOUS” ). This parameter is mandatory.
The lease precedence.</p>
<p><strong>network_view</strong> ( String. )
The lease network view.</p>
<p><strong>protocol</strong> ( String. Valid values are: “IPv4”, “IPv6” )
The lease protocol.
The default value is “IPv4”.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-set-downgrade-file">
<a id="fileop-set-downgrade-file"></a><h3>(upload) set_downgrade_file</h3>
<p>This function is used to upload a downgrade file to the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-set-last-uploaded-atp-ruleset">
<a id="fileop-set-last-uploaded-atp-ruleset"></a><h3>(upload) set_last_uploaded_atp_ruleset</h3>
<p>This function is used to set the last uploaded ATP ruleset.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call if the ruleset
is uploaded. It can be also used to call the downloadcomplete
function to download the ruleset.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token returned by the uploadinit function call if the ruleset
is uploaded. It can be also used to call the downloadcomplete
function to download the ruleset.</p>
</section>
<section id="upload-set-tls-certificate-file">
<a id="fileop-set-tls-certificate-file"></a><h3>(upload) set_tls_certificate_file</h3>
<p>This function is used to upload TLS certificates for API
and DNSTAP violation features to the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>type</strong> ( String. Valid values are: “SERVER_CERT”, “SERVER_KEY”, “CA_CERT”, “DNSTAP_CERT”, “DNSTAP_KEY”, “DNSTAP_CA_CERT” ). This parameter is mandatory.
The TLS certificate file type.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-set-upgrade-file">
<a id="fileop-set-upgrade-file"></a><h3>(upload) set_upgrade_file</h3>
<p>This function is used to upload an upgrade file to the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-setdiscoverycsv">
<a id="fileop-setdiscoverycsv"></a><h3>(upload) setdiscoverycsv</h3>
<p>This function is used to set the discovery CSV file.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>merge_data</strong> ( Bool. )
Determines whether the GM sorter should replace the old data with
the new data.
The default value is “True”.</p>
<p><strong>network_view</strong> ( String. )
The discovery network view.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-setfiledest">
<a id="fileop-setfiledest"></a><h3>(upload) setfiledest</h3>
<p>This function is used to upload a file to the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>dest_path</strong> ( String. ). This parameter is mandatory.
The location on the appliance to which the uploaded file should be
moved. For TFTP_FILE files this is relative to the TFTP file
distribution directory.</p>
<p><strong>extract</strong> ( Bool. )
If set to True, the uploaded archive is extracted.
The default value is “False”.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>type</strong> ( String. Valid values are: “TFTP_FILE” )
The type of file that was uploaded.
The default value is “TFTP_FILE”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-setleasehistoryfiles">
<a id="fileop-setleasehistoryfiles"></a><h3>(upload) setleasehistoryfiles</h3>
<p>This function is used to upload DHCP lease
history files to the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-setmemberdata">
<a id="fileop-setmemberdata"></a><h3>(upload) setmemberdata</h3>
<p>This function is used to set member data.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member for which the particular data
will be uploaded.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>type</strong> ( String. Valid values are: “DHCP_EXPERT_MODE_CFG” ). This parameter is mandatory.
Member data type.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-update-atp-ruleset">
<a id="fileop-update-atp-ruleset"></a><h3>(upload) update_atp_ruleset</h3>
<p>This function is used to upload an ATP ruleset.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>error_message</strong> ( String. )
The description of an error occurred if import operation fails.</p>
</section>
<section id="upload-updategcpuser">
<a id="fileop-updategcpuser"></a><h3>(upload) updategcpuser</h3>
<p>This function is used to upload service account file for GCP user update.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>client_credentials_token</strong> ( String. )
The token returned by the uploadinit function call.</p>
<p><strong>client_id</strong> ( String. ). This parameter is mandatory.
The GCP client’s client ID.</p>
<p><strong>user_name</strong> ( String. )
The GCP client’s user name.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-uploadcertificate">
<a id="fileop-uploadcertificate"></a><h3>(upload) uploadcertificate</h3>
<p>This function is used to upload certificates.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>certificate_usage</strong> ( String. Valid values are: “ADMIN”, “CAPTIVE_PORTAL”, “SFNT_CLIENT_CERT”, “IFMAP_DHCP”, “EAP_CA”, “TAE_CA” ). This parameter is mandatory.
Certificate usage specifies the intended purpose of a certificate that
will be uploaded. Below are the few types of certificates to be
uploaded for specific services.</p>
<p>‘ADMIN’ - Used to export the Grid member certificate.</p>
<p>‘CAPTIVE_PORTAL’ - Used for the Captive Portal service.</p>
<p>‘SFNT_CLIENT_CERT’ - Used for SafeNet Client.</p>
<p>‘IFMAP_DHCP’ - Used for the IF-MAP [Interface for Metadata Access
Points] client.</p>
<p>‘EAP_CA’ - Used for Extensible Authentication Protocol Certificate
Authority (EAP CA).</p>
<p>‘TAE_CA’ - Used for the Trinzic Automation Engine license.</p>
<p><strong>member</strong> ( String. )
The member for which the certificate will be uploaded.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-uploadserviceaccount">
<a id="fileop-uploadserviceaccount"></a><h3>(upload) uploadserviceaccount</h3>
<p>This function is used to upload service account file for GCP vDiscovery.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>service_account_file</strong> ( String. )
The service account file name with which file has
been stored</p>
</section>
<section id="download-csv-error-log">
<a id="fileop-csv-error-log"></a><h3>(download) csv_error_log</h3>
<p>This function is used to export objects from the appliance in CSV
format.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>import_id</strong> ( Unsigned integer. )
The import_id of the operation to download the error log for.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-csv-export">
<a id="fileop-csv-export"></a><h3>(download) csv_export</h3>
<p>This function is used to export objects from the appliance in CSV
format.</p>
<p>Any parameter passed to this function and is not included in the list
of input parameters below will be treated as a search parameter for the
object type specified in _object. For example, if _object is set to
‘record:a’ and an additional search parameter of zone ‘zone.com’ is
passed, all A record objects in zone.com will be exported.</p>
<section id="local-file-export">
<h4>Local file export</h4>
<p>This function also supports exporting the CSV file to a named file in a
subdirectory called <em>wapi_output</em> in the file distribution area.</p>
<p>If the <em>_filename</em> or <em>_fileprefix</em> argument is passed, the function
exports the named file and does not return a token/url. The caller also
does not need to call downloadcomplete afterwards.</p>
<p>Exports older than a week are removed automatically from the file
area. Additional older exports are also removed automatically to keep
the size of the WAPI export file directory under 50% of the TFTP file
distribution area storage limit. The default value of the file
distribution storage limit is 500MB and can be configured in the file
distribution settings.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>_filename</strong> ( String. )
The filename to be used when exporting the data. Only _filename or
_fileprefix can be specified.</p>
<p><strong>_fileprefix</strong> ( String. )
The prefix to be used for the filename created when exporting the data.
The object type used in the export and the date/time the export was
executed are appended to the value. The extension “.txt” is
automatically added as well.</p>
<p><strong>_gzipfile</strong> ( Bool. )
Only used when exporting to a local file. If set to True, the exported
file is gzipped. In that case, the extension “.gz” is automatically
added.
The default value is “False”.</p>
<p><strong>_object</strong> ( String. ). This parameter is mandatory.
The WAPI object to be exported.</p>
<p><strong>_separator</strong> ( String. Valid values are: “COMMA”, “SEMICOLON”, “SPACE”, “TAB” )
The separator to be used for the data in the CSV file.
The default value is “COMMA”.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function. Only present
if _filename and _fileprefix are not specified.</p>
<p><strong>url</strong> ( String. )
The URL from which the requested file is downloaded. Only present if
_filename and _fileprefix are not specified.</p>
</section>
</section>
<section id="download-csv-snapshot-file">
<a id="fileop-csv-snapshot-file"></a><h3>(download) csv_snapshot_file</h3>
<p>This function is used to download the snapshot file for a zone which
has been overwritten. If a zone is overwritten the server will take
a snapshot before the overwriting operation starts, and after it
completes it will be made available to download.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>import_id</strong> ( Unsigned integer. )
The import_id of the operation to download the snapshot file for.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-csv-uploaded-file">
<a id="fileop-csv-uploaded-file"></a><h3>(download) csv_uploaded_file</h3>
<p>This function is used to download the original file uploaded by the
user for the CSV Import operation.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>import_id</strong> ( Unsigned integer. )
The import_id of the operation to download the CSV file for.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-download-pool-status">
<a id="fileop-download-pool-status"></a><h3>(download) download_pool_status</h3>
<p>This function is used to download a signed file with license
pools/static licenses.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
Download information. Used to download license file.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-downloadcertificate">
<a id="fileop-downloadcertificate"></a><h3>(download) downloadcertificate</h3>
<p>This function is used to download certificates.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>certificate_usage</strong> ( String. Valid values are: “ADMIN”, “CAPTIVE_PORTAL”, “SFNT_CLIENT_CERT”, “IFMAP_DHCP”, “EAP_CA”, “TAE_CA” ). This parameter is mandatory.
Certificate usage.</p>
<p><strong>member</strong> ( String. )
The member for which the certificate will be downloaded.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-generatecsr">
<a id="fileop-generatecsr"></a><h3>(download) generatecsr</h3>
<p>This function is used to generate a
certificate signing request (CSR).</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>algorithm</strong> ( String. Valid values are: “SHA-1”, “SHA-256”, “SHA-384”, “SHA-512” )
The digest algorithm.
The default value is “SHA-256”.</p>
<p><strong>certificate_usage</strong> ( String. Valid values are: “ADMIN”, “CAPTIVE_PORTAL”, “SFNT_CLIENT_CERT”, “IFMAP_DHCP” ). This parameter is mandatory.
The certificate usage.</p>
<p><strong>cn</strong> ( String. ). This parameter is mandatory.
The common name for the certificate.</p>
<p><strong>comment</strong> ( String. )
The descriptive comment.
The default value is “None”.</p>
<p><strong>country</strong> ( String. )
The 2-letter country code used to construct
the distinguished name of the subject.
The default value is “None”.</p>
<p><strong>email</strong> ( String. )
The contact email address used to construct
the distinguished name of the subject.
The default value is “None”.</p>
<p><strong>key_size</strong> ( Unsigned integer. )
The number of bits in the key. It must be 1024, 2048 or 4096.
The default value is “2048”.</p>
<p><strong>locality</strong> ( String. )
The location (e.g., city, town) used to construct
the distinguished name of the subject.
The default value is “None”.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member for which you want to generate the certificate.</p>
<p><strong>org</strong> ( String. )
The organization used to construct the
distinguished name of the subject.
The default value is “None”.</p>
<p><strong>org_unit</strong> ( String. )
The organizational unit used to construct the
distinguished name of the subject.
The default value is “None”.</p>
<p><strong>state</strong> ( String. )
The state or province used to construct the
distinguished name of the subject.
The default value is “None”.</p>
<p><strong>subject_alternative_names</strong> ( A/An <a href="/reference/structs/#struct-subjectalternativename">Subject alternative name structure</a> struct array. )
List of subject alternative names for certificate.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-generatedxlendpointcerts">
<a id="fileop-generatedxlendpointcerts"></a><h3>(download) generatedxlendpointcerts</h3>
<p>This function is used to generate DXL endpoint certificate
and retrieve CA certificate.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>ca_certificate_token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>ca_certificate_url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
<p><strong>client_certificate_token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>client_certificate_url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-generateselfsignedcert">
<a id="fileop-generateselfsignedcert"></a><h3>(download) generateselfsignedcert</h3>
<p>This function is used to generate
self-signed certificate.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>algorithm</strong> ( String. Valid values are: “SHA-1”, “SHA-256”, “SHA-384”, “SHA-512” )
The digest algorithm.
The default value is “SHA-256”.</p>
<p><strong>certificate_usage</strong> ( String. Valid values are: “ADMIN”, “CAPTIVE_PORTAL”, “SFNT_CLIENT_CERT”, “IFMAP_DHCP” ). This parameter is mandatory.
The certificate usage.</p>
<p><strong>cn</strong> ( String. ). This parameter is mandatory.
The common name for the certificate.</p>
<p><strong>comment</strong> ( String. )
The descriptive comment.
The default value is “None”.</p>
<p><strong>country</strong> ( String. )
The 2-letter country code used to construct
the distinguished name of the subject.
The default value is “None”.</p>
<p><strong>days_valid</strong> ( Unsigned integer. ). This parameter is mandatory.
The certificate validity period in days.</p>
<p><strong>email</strong> ( String. )
The contact email address used to construct
the distinguished name of the subject.
The default value is “None”.</p>
<p><strong>key_size</strong> ( Unsigned integer. )
The number of bits in the key. It must be 1024, 2048 or 4096.
The default value is “2048”.</p>
<p><strong>locality</strong> ( String. )
The location (e.g., city, town) used to construct
the distinguished name of the subject.
The default value is “None”.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member for which you want to generate the certificate.</p>
<p><strong>org</strong> ( String. )
The organization used to construct the
distinguished name of the subject.
The default value is “None”.</p>
<p><strong>org_unit</strong> ( String. )
The organizational unit used to construct the
distinguished name of the subject.
The default value is “None”.</p>
<p><strong>state</strong> ( String. )
The state or province used to construct the
distinguished name of the subject.
The default value is “None”.</p>
<p><strong>subject_alternative_names</strong> ( A/An <a href="/reference/structs/#struct-subjectalternativename">Subject alternative name structure</a> struct array. )
List of subject alternative names for certificate.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-generatethaleslunaclientcert">
<a id="fileop-generatethaleslunaclientcert"></a><h3>(download) generatethaleslunaclientcert</h3>
<p>This function is used to generate a
Thales Luna client certificate.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>algorithm</strong> ( String. Valid values are: “RSASHA1”, “RSASHA256” ). This parameter is mandatory.
The Thales Luna certificate digest algorithm.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member the Thales Luna client certificate belongs to.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-get-file-url">
<a id="fileop-get-file-url"></a><h3>(download) get_file_url</h3>
<p>You can use this function to retrieve the URL of the file that was
created using the fileop read request.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>task_id</strong> ( Unsigned integer. )
The task_id of the operation for which the URL is downloaded.</p>
<p><strong>Output fields</strong></p>
<p><strong>url</strong> ( String. )
The URL from which the requested file is downloaded.</p>
</section>
<section id="download-get-last-uploaded-atp-ruleset">
<a id="fileop-get-last-uploaded-atp-ruleset"></a><h3>(download) get_last_uploaded_atp_ruleset</h3>
<p>This function is used to obtain the last uploaded ATP ruleset.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token to donwload the ruleset. It can be used for calling
the downloadcomplete function.</p>
</section>
<section id="download-get-log-files">
<a id="fileop-get-log-files"></a><h3>(download) get_log_files</h3>
<p>This function is used to download log files from the Grid members,
Microsoft servers or endpoints.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>endpoint</strong> ( String. )
The endpoint is to be used to gather log files. You must specify
the endpoint if log_type is ‘OUTBOUND’. You must specify only a
member, a Microsoft(r) server, or an endpoint.</p>
<p><strong>high_frequency</strong> ( Bool. )
Determines which ptop log files are to be downloaded.
The default value is “False”.</p>
<p><strong>include_rotated</strong> ( Bool. )
Determines if rotated files are to be included.
The default value is “False”.</p>
<p><strong>log_type</strong> ( String. Valid values are: “SYSLOG”, “AUDITLOG”, “MSMGMTLOG”, “DELTALOG”, “OUTBOUND”, “PTOPLOG”, “DISCOVERY_CSV_ERRLOG” ). This parameter is mandatory.
The type of log files are to be downloaded.</p>
<p><strong>member</strong> ( String. )
The member from which you are downloading the logs.
You must specify only a member, a Microsoft(r) server, or an
endpoint.</p>
<p><strong>msserver</strong> ( String. )
The Microsoft server from which you are downloading the logs.
You must specify only a member, a Microsoft(r) server, or an
endpoint.</p>
<p><strong>node_type</strong> ( String. Valid values are: “ACTIVE”, “BACKUP” )
The node type.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
The URL to download files.</p>
</section>
<section id="download-get-support-bundle">
<a id="fileop-get-support-bundle"></a><h3>(download) get_support_bundle</h3>
<p>Export the support bundle from a member. Exported file is in
“tar.gz” format.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>cached_zone_data</strong> ( Bool. )
Include cached zone data files.
The default value is “False”.</p>
<p><strong>core_files</strong> ( Bool. )
Include core files in support bundle.
The default value is “True”.</p>
<p><strong>log_files</strong> ( Bool. )
Include log files in support bundle.
The default value is “True”.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member from which the support bundle is downloaded.</p>
<p><strong>nm_snmp_logs</strong> ( Bool. )
Include NetMRI SNMP logs.
The default value is “False”.</p>
<p><strong>recursive_cache_file</strong> ( Bool. )
Include DNS recursive cache dump.
If the cached DNS recursive data is large in size, it
might temporarily affect performance during the support
bundle download.
The default value is “True”.</p>
<p><strong>remote_url</strong> ( String. )
If set, the data will be uploaded to the specified location, the
format is [ftp|tftp|scp]://user:password&#64;hostip/path/filename</p>
<p><strong>rotate_log_files</strong> ( Bool. )
Include rotate_log files in support bundle.
The default value is “True”.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-getgriddata">
<a id="fileop-getgriddata"></a><h3>(download) getgriddata</h3>
<p>This function is used to download data from the appliance (
for example a backup).</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>discovery_data</strong> ( Bool. )
This flag controls whether Network Automation data should be exported.
The field is valid only when type is set to BACKUP.
The default value is “False”.</p>
<p><strong>download_keys</strong> ( Bool. )
If set, scp backup support to download keysThe default value is “False”.</p>
<p><strong>key_type</strong> ( String. Valid values are: “id_rsa”, “id_ecdsa” )
If set, scp backup support based on keys type</p>
<p><strong>nios_data</strong> ( Bool. )
This flag controls whether NIOS data should be exported.
The field is valid only when type is set to BACKUP.
The default value is “True”.</p>
<p><strong>remote_url</strong> ( String. )
If set, the data will be uploaded to the specified location, the
format is [ftp|tftp|scp]://user:password&#64;hostip/path/filename</p>
<p><strong>splunk_app_data</strong> ( Bool. )
This flag controls whether Splunk data should be exported.
The field is valid only when type is set to BACKUP.
The default value is “False”.</p>
<p><strong>type</strong> ( String. Valid values are: “NTP_KEY_FILE”, “SNMP_MIBS_FILE”, “BACKUP”, “BACKUP_DTC”, “HF_MANIFEST_FILE” ). This parameter is mandatory.
The type of data to download.</p>
<p><strong>upload_keys</strong> ( Bool. )
If set, scp backup support to upload keysThe default value is “False”.</p>
<p><strong>use_keys</strong> ( Bool. )
If set, scp backup support based on keysThe default value is “False”.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-getleasehistoryfiles">
<a id="fileop-getleasehistoryfiles"></a><h3>(download) getleasehistoryfiles</h3>
<p>This function is used to download DHCP lease history files from
the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>end_time</strong> ( Timestamp. )
End of the requested lease history period.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member from which the DHCP lease history
files will be downloaded.</p>
<p><strong>remote_url</strong> ( String. )
If set, the data will be uploaded to the specified location, the
format is [ftp|tftp|scp]://user:password&#64;hostip/path/filename</p>
<p><strong>start_time</strong> ( Timestamp. )
Start of the requested lease history period.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-getmemberdata">
<a id="fileop-getmemberdata"></a><h3>(download) getmemberdata</h3>
<p>This function is used to download member
data from the appliance.</p>
<p>Note : When ‘type’ is ‘DNS_ACCEL_CACHE’, the operation may take
approximately 15 seconds to complete. During this period, there
may be a slight impact on the DNS query performance for the member.
WRED operations may also be impacted when you run the command.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member from which the data will be downloaded.</p>
<p><strong>remote_url</strong> ( String. )
If set, the data will be uploaded to the specified location, the
format is [ftp|tftp|scp]://user:password&#64;hostip/path/filename</p>
<p><strong>type</strong> ( String. Valid values are: “NTP_KEY_FILE”, “DNS_CFG”, “DHCP_CFG”, “DHCPV6_CFG”, “RADIUS_CFG”, “DNS_CACHE”, “DNS_ACCEL_CACHE”, “DHCP_EXPERT_MODE_CFG”, “TRAFFIC_CAPTURE_FILE”, “DNS_STATS”, “DNS_RECURSING_CACHE”, “FP_CPU_USAGE” ). This parameter is mandatory.
Member data type.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-getthaleslunaclientcert">
<a id="fileop-getthaleslunaclientcert"></a><h3>(download) getthaleslunaclientcert</h3>
<p>This function is used to download
Thales Luna certificate.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>algorithm</strong> ( String. Valid values are: “RSASHA1”, “RSASHA256” ). This parameter is mandatory.
The Thales Luna certificate digest algorithm.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member the Thales Luna client certificate belongs to.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-read">
<a id="fileop-read"></a><h3>(download) read</h3>
<p>This function is used to read objects from the appliance and write them
to a named file.</p>
<p>Any parameter passed to this function and is not included in the list of
input parameters below is treated as a search parameter for the object
type specified in _object. For example, if _object is set to ‘record:a’
and an additional search parameter of zone ‘zone.com’ is passed, all A
record objects in zone.com are exported.</p>
<p>If _output_location is specified as LOCAL, <em>_filename</em>
or <em>_fileprefix</em> argument should not be passed, the name of exported
file will be generated automatically and function will return the URL
to exported file and token for downloadcomplete function. In case of
scheduling, the reference to scheduling task will be returned instead.
When scheduling task is complete, the get_file_url function should be
used to retrieve URL of the exported file, no need for calling the
downloadcomplete function.</p>
<p>If _output_location is specified as FILE_DISTRIBUTION (default value),
file with the results of the read is placed in a subdirectory called
“wapi_output” in the file distribution area. In this case, <em>_filename</em>
or <em>_fileprefix</em> argument must be passed. This function version does
not return a token/url. The caller also does not need to call
downloadcomplete afterwards.</p>
<p>Reads older than a week are removed automatically from the file
area. Additional older reads are also removed automatically to keep
the size of the WAPI export file directory under 50% of the TFTP file
distribution area storage limit. The default value of the file
distribution storage limit is 500MB and can be configured in the file
distribution settings.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>_encoding</strong> ( String. Valid values are: “JSON”, “XML”, “ROWJSON”, “ROWXML” )
The format that will be used when writing the file.
The default value is “JSON”.</p>
<p><strong>_filename</strong> ( String. )
The name of the file.</p>
<p><strong>_fileprefix</strong> ( String. )
The prefix to be used for the filename. The object type read and the
date/time the read was exceuted are appended to the value. The
extension “.txt” is automatically added as well.</p>
<p><strong>_gzipfile</strong> ( Bool. )
If set to True, the exported file is gzipped. In that case, the
extension “.gz” is automatically added.
The default value is “False”.</p>
<p><strong>_max_results</strong> ( Integer. )
The maximum number of objects to be returned in the read.
The default value is “-1000”.</p>
<p><strong>_object</strong> ( String. ). This parameter is mandatory.
The WAPI object to be read.</p>
<p><strong>_output_location</strong> ( String. Valid values are: “FILE_DISTRIBUTION”, “LOCAL” )
The output location for the file.
The default value is “FILE_DISTRIBUTION”.</p>
<p><strong>_return_fields</strong> ( String. )
The return fields to be used for the read.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function. Only present
if _output_location is passed as LOCAL and _filename, _fileprefix and
scheduling information are not specified.</p>
<p><strong>url</strong> ( String. )
The URL from which the requested file is downloaded. Only present if
_output_location is passed as LOCAL and _filename, _fileprefix and
scheduling information are not specified.</p>
</section>
<section id="download-restapi-template-export">
<a id="fileop-restapi-template-export"></a><h3>(download) restapi_template_export</h3>
<p>This function is used to export REST API template parameters.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>restapi_template</strong> ( String. ). This parameter is mandatory.
The name of REST API template to be exported.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="download-restapi-template-export-schema">
<a id="fileop-restapi-template-export-schema"></a><h3>(download) restapi_template_export_schema</h3>
<p>This function is used to export the schema for the RESTful API
template.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>schema_type</strong> ( String. Valid values are: “REST_ENDPOINT”, “REST_EVENT” ). This parameter is mandatory.
The type of RESTful API template schema to be exported.</p>
<p><strong>version</strong> ( String. )
The version of RESTful API template schema to be exported.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
</section>

## Examples


### Read or search example

This object does not support standard read/search operations in the legacy reference.

### Regular-expression search

Field capability evidence here is from the **WAPI 2.13.7 legacy source snapshot**; migration to 2.14 has not yet been validated. Per-field documented search modifiers are authoritative.

See [Search and inheritance](/getting-started/search-and-inheritance/) for shared guidance. A search may return multiple instances of this object type; it is not a cross-object-type search.

Never use regex as an unchecked mutation target. Review all results, verify each intended object's identity and permissions, and use its explicit `_ref` only for separately approved changes.

No regex-capable search field is established by this source snapshot.

Use only the read operations explicitly documented for this object; no executable regex request is inferred.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.

### Function call example

This object exposes function calls rather than standard CRUD operations. The example calls `download_atp_rule_update`; replace placeholder values with the function-specific input documented below.

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-206-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-206-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-206-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-206-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-206-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-206-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-206-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-206-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-curl-tab" data-language="curl">

```bash
# Function calls use POST with the _function query option.
# Replace payload values with inputs documented for this function.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request POST   --data '{}'   "https://${WAPI_HOST}/wapi/v2.13.7/fileop?_function=download_atp_rule_update"
```

</div>
<div id="tabs-206-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Function calls use POST with _function in the query string.
payload='{}'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request POST   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/fileop?_function=download_atp_rule_update"
```

</div>
<div id="tabs-206-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# Function calls use POST with _function in the query string.
# Replace payload values with inputs documented for this function.
payload = {}

response = wapi.post(
    "fileop",
    params={"_function": "download_atp_rule_update"},
    json=payload,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-206-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-powershell-tab" data-language="powershell">

```powershell
# Function calls use POST with _function in the query string.
$Body = @'
{}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/fileop?_function=download_atp_rule_update"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-206-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-go-tab" data-language="go">

<div class="callout warning"><strong>Go client limitation:</strong> This Go tab is intentionally not a code block for function call download_atp_rule_update. The documented <code>github.com/infobloxopen/infoblox-go-client/v2</code> connector supports object CRUD, but the reviewed v2.12.0 client does not expose a verified helper for this WAPI pattern in the target WAPI <code>v2.13.7</code> documentation set. Use one of the executable non-Go examples, the OpenAPI Explorer, or add and compile-check a verified v2-client mapping before publishing executable Go code for this case.</div>

</div>
<div id="tabs-206-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/fileop?_function=download_atp_rule_update", host);
    let payload: Value = serde_json::from_str(r#"{}"#)?;

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .post(url)
        .basic_auth(username, Some(password))
        .header("Accept", "application/json")
        .json(&payload)
        .send()?
        .error_for_status()?;

    let body: Value = response.json().unwrap_or_else(|_| json!({}));
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}
```

</div>
</div>


## Usage guidance

### Success response

The legacy reference does not document standard CRUD responses for this object. Function-only objects return the object-specific function response documented in the Function Calls section. Objects that are returned only as nested data use the response format of the parent object that returns them.

### Error guidance

| Status | Common Cause | Action |
|---|---|---|
| 400 | Invalid field, invalid search modifier, malformed JSON, or unsupported operation. | Check field names, required fields, and object restrictions. |
| 401 | Missing or incorrect credentials. | Verify authentication variables and account status. |
| 403 | User lacks permission for this object or operation. | Review WAPI user permissions. |
| 404 | Object reference was not found. | Search again and use the returned `_ref`. |
| 500 | Appliance-side failure. | Retry if safe and collect the returned error body for troubleshooting. |

### Pagination, filtering, and return fields

Use `_return_fields` to restrict fields, `_return_fields+` to add fields, `_max_results` to limit results, and `_paging=1&_return_as_object=1` for large result sets.

### Object reference handling

The legacy reference does not support standard object-reference read, update, or delete operations for this object. Use the documented collection query, search-only, or request-body behavior instead.
