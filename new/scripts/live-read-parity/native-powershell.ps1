# Direct System.Net.Http transport; stdout is a private bounded harness pipe.
$ErrorActionPreference = 'Stop'
try {
    if ($env:WAPI_HOST -cne '10.113.21.86' -or ($env:WAPI_VERSION -and $env:WAPI_VERSION -cne '2.14')) { throw 'config' }
    if (!$env:WAPI_USERNAME -or !$env:WAPI_PASSWORD -or $env:WAPI_USERNAME.Contains(':') -or
        ($env:WAPI_USERNAME + $env:WAPI_PASSWORD) -match "[`r`n`0]") { throw 'config' }
    if ($env:WAPI_READ_INDEX -cnotin @('0','1','2','3','4','5','6','7')) { throw 'config' }
    if ($env:WAPI_ALLOW_INSECURE_TLS -and $env:WAPI_ALLOW_INSECURE_TLS -cnotin @('0','1')) { throw 'config' }
    $view = if ($env:WAPI_LAB_VIEW) { $env:WAPI_LAB_VIEW } else { 'default' }
    if ($view.Length -gt 256 -or $view -match '[\x00-\x1f\x7f]') { throw 'config' }
    $route = if ($env:WAPI_READ_INDEX -ceq '0') { '/wapi/v2.14/?_schema=1&_schema_version=2' } else {
        '/wapi/v2.14/view?name=' + [Uri]::EscapeDataString($view) + '&_max_results=2&_return_fields=name'
    }
    if ($env:WAPI_READ_INDEX -cin @('2','3','4')) { $route += ',is_default' }
    if ($env:WAPI_READ_INDEX -ceq '5') { $route += ',max_cache_ttl,use_max_cache_ttl' }
    if ($env:WAPI_READ_INDEX -ceq '3') { $route += '&is_default=true' }
    if ($env:WAPI_READ_INDEX -ceq '4') { $route += '&is_default=false' }
    if ($env:WAPI_READ_INDEX -ceq '6') { $route = '/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default' }
    if ($env:WAPI_READ_INDEX -ceq '7') { $route = '/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default,associated_dns_views' }
    $handler = [System.Net.Http.HttpClientHandler]::new()
    $handler.AllowAutoRedirect = $false
    $handler.UseProxy = $false
    $handler.UseCookies = $false
    $handler.AutomaticDecompression = [System.Net.DecompressionMethods]::None
    $handler.MaxResponseHeadersLength = 64
    if ($env:WAPI_ALLOW_INSECURE_TLS -ceq '1') {
        # Scoped to this handler after exact target validation; never process/global TLS state.
        $handler.ServerCertificateCustomValidationCallback = [System.Net.Http.HttpClientHandler]::DangerousAcceptAnyServerCertificateValidator
    }
    $client = [System.Net.Http.HttpClient]::new($handler)
    $client.Timeout = [TimeSpan]::FromSeconds(15)
    $cancel = [System.Threading.CancellationTokenSource]::new([TimeSpan]::FromSeconds(15))
    $request = [System.Net.Http.HttpRequestMessage]::new([System.Net.Http.HttpMethod]::Get, ('https://10.113.21.86' + $route))
    $auth = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($env:WAPI_USERNAME + ':' + $env:WAPI_PASSWORD))
    $request.Headers.Authorization = [System.Net.Http.Headers.AuthenticationHeaderValue]::new('Basic', $auth)
    $response = $client.SendAsync($request, [System.Net.Http.HttpCompletionOption]::ResponseHeadersRead, $cancel.Token).GetAwaiter().GetResult()
    $output = [Console]::OpenStandardOutput()
    if ([int]$response.StatusCode -eq 200) {
        $stream = $response.Content.ReadAsStreamAsync($cancel.Token).GetAwaiter().GetResult()
        $memory = [IO.MemoryStream]::new()
        $buffer = [byte[]]::new(8192)
        while (($count = $stream.ReadAsync($buffer, 0, $buffer.Length, $cancel.Token).GetAwaiter().GetResult()) -gt 0) {
            if ($memory.Length + $count -gt 1048576) { throw 'cap' }
            $memory.Write($buffer, 0, $count)
        }
        $bytes = $memory.ToArray()
        if ($env:WAPI_READ_INDEX -cin @('2','3','4','5','6','7')) {
            $text = [Text.UTF8Encoding]::new($false, $true).GetString($bytes)
            $document = [System.Text.Json.JsonDocument]::Parse($text)
            try {
                $root = $document.RootElement
                if ($root.ValueKind -ne [System.Text.Json.JsonValueKind]::Array) { throw 'body' }
                if ($root.GetArrayLength() -gt 1 -or
                    ($env:WAPI_READ_INDEX -cin @('2','5','6','7') -and $root.GetArrayLength() -ne 1)) { throw 'body' }
                foreach ($row in $root.EnumerateArray()) {
                    if ($row.ValueKind -ne [System.Text.Json.JsonValueKind]::Object) { throw 'body' }
                    if ($env:WAPI_READ_INDEX -ceq '7') {
                        if ($row.GetProperty('is_default').ValueKind -ne [System.Text.Json.JsonValueKind]::True) { throw 'body' }
                        $labels = $row.GetProperty('associated_dns_views')
                        if ($labels.ValueKind -ne [System.Text.Json.JsonValueKind]::Array) { throw 'body' }
                        foreach ($label in $labels.EnumerateArray()) {
                            if ($label.ValueKind -ne [System.Text.Json.JsonValueKind]::String) { throw 'body' }
                        }
                        foreach ($property in $row.EnumerateObject()) {
                            if ($property.Name -cnotin @('is_default', 'associated_dns_views', '_ref')) { throw 'body' }
                        }
                        continue
                    }
                    if ($env:WAPI_READ_INDEX -ceq '6') {
                        if ($row.GetProperty('is_default').ValueKind -ne [System.Text.Json.JsonValueKind]::True) { throw 'body' }
                        foreach ($property in $row.EnumerateObject()) {
                            if ($property.Name -cnotin @('is_default', '_ref')) { throw 'body' }
                        }
                        continue
                    }
                    $name = $row.GetProperty('name')
                    if ($env:WAPI_READ_INDEX -ceq '5') {
                        $ttl = $row.GetProperty('max_cache_ttl')
                        $flag = $row.GetProperty('use_max_cache_ttl')
                        if ($name.ValueKind -ne [System.Text.Json.JsonValueKind]::String -or
                            ![string]::Equals($name.GetString(), $view, [StringComparison]::Ordinal) -or
                            $ttl.ValueKind -ne [System.Text.Json.JsonValueKind]::Number -or
                            ($flag.ValueKind -ne [System.Text.Json.JsonValueKind]::True -and
                             $flag.ValueKind -ne [System.Text.Json.JsonValueKind]::False)) { throw 'body' }
                        $number = $ttl.GetDouble()
                        if (!($number -ge 0 -and $number -le 4294967295) -or
                            $number -ne [double][uint32]$number) { throw 'body' }
                        foreach ($property in $row.EnumerateObject()) {
                            if ($property.Name -cnotin @('name', 'max_cache_ttl', 'use_max_cache_ttl', '_ref')) { throw 'body' }
                        }
                        continue
                    }
                    $flag = $row.GetProperty('is_default')
                    if ($name.ValueKind -ne [System.Text.Json.JsonValueKind]::String -or
                        ![string]::Equals($name.GetString(), $view, [StringComparison]::Ordinal) -or
                        ($flag.ValueKind -ne [System.Text.Json.JsonValueKind]::True -and
                         $flag.ValueKind -ne [System.Text.Json.JsonValueKind]::False)) { throw 'body' }
                    if (($env:WAPI_READ_INDEX -ceq '3' -and !$flag.GetBoolean()) -or
                        ($env:WAPI_READ_INDEX -ceq '4' -and $flag.GetBoolean())) { throw 'body' }
                    foreach ($property in $row.EnumerateObject()) {
                        if ($property.Name -cnotin @('name', 'is_default', '_ref')) { throw 'body' }
                    }
                }
            } finally {
                $document.Dispose()
            }
        }
        $output.Write($bytes, 0, $bytes.Length)
    }
    $suffix = [Text.Encoding]::ASCII.GetBytes("`n" + [int]$response.StatusCode)
    $output.Write($suffix, 0, $suffix.Length)
    $response.Dispose()
    $request.Dispose()
    $client.Dispose()
    $cancel.Dispose()
    exit 0
} catch {
    # Do not let PowerShell format errors, request URIs, or credentials.
    exit 1
}
