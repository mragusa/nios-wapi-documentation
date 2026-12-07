import { createHash } from 'node:crypto';

// Deliberately only the reviewed record:a template, not a program/Markdown parser.
export const sourcePath = 'new/src/content/reference/objects/record-a.md';
export const languages = Object.freeze(['curl', 'bash', 'python', 'powershell', 'go', 'rust']);
const reviewed = {
  curl: '0c02fd920da7ea8a3107c43343bf9357b38d240919a20ef8d22e0ab6bb694c82',
  bash: 'ce78e2488c595e524ff849c2581c49ae46195e439ebbb7d89163758748b0464b',
  python: '2b3836bbd201a34a1a99c28acb60bee6e1476aff7fdc73ba3f7977d0ff94b4e2',
  powershell: '3786303539479511a0353c15501b2aa31be6c1bca744714b229b0908f2ee57b7',
  go: '46fd78ce39240b3f7a775a30c170740f8860510be8e10908b99a6cf44da17e4e',
  rust: '69660f94bbebab71658a52ac8feeaf7334417d1117e889bc88c2434694989cd1',
};
export const sha256 = text => createHash('sha256').update(text).digest('hex');
function requireShape(ok) {
  if (!ok) throw new Error('Unsupported representative read source shape; review required');
}

export function extractRepresentativeReadGroup(markdown) {
  requireShape(typeof markdown === 'string');
  const heading = '### Read or search example\n';
  requireShape(markdown.split(heading).length === 2);
  const start = markdown.indexOf(heading) + heading.length;
  const end = markdown.indexOf('\n### ', start);
  requireShape(end > start);
  const group = markdown.slice(start, end);
  const panels = [...group.matchAll(/<div id="tabs-524-([a-z]+)" class="tab-panel" role="tabpanel" aria-labelledby="tabs-524-\1-tab" data-language="\1">\n\n```([a-z]+)\n([\s\S]*?)```\n\n<\/div>/g)];
  requireShape(panels.length === 6 && (group.match(/role="tabpanel"/g) ?? []).length === 6);
  requireShape((group.match(/^```/gm) ?? []).length === 12);
  requireShape(panels.map(m => m[1]).join(',') === languages.join(','));
  // Reject unexpected group markup/content as well as missing/duplicate tabs.
  let remainder = group;
  for (const panel of panels) remainder = remainder.replace(panel[0], '');
  const buttons = languages.map((lang, i) =>
    `<button id="tabs-524-${lang}-tab" role="tab" type="button" aria-selected="${i === 0}" aria-controls="tabs-524-${lang}" data-language="${lang}" tabindex="${i === 0 ? 0 : -1}">${({ curl: 'cURL', bash: 'Bash', python: 'Python', powershell: 'PowerShell', go: 'Go', rust: 'Rust' })[lang]}</button>`).join('\n');
  requireShape(remainder.trim() === `<div class="code-tabs">\n<div class="tab-list" role="tablist" aria-label="Language examples">\n${buttons}\n</div>\n${'\n'.repeat(6)}</div>`.trim());
  return panels.map(m => {
    requireShape(m[2] === (m[1] === 'curl' ? 'bash' : m[1]));
    const bodyStart = start + m.index + m[0].indexOf(`\n${m[3]}`) + 1;
    const bodyEnd = bodyStart + m[3].length;
    const line = offset => markdown.slice(0, offset).split('\n').length;
    return {
      language: m[1], body: m[3], bodySha256: sha256(m[3]),
      sourcePath, fileSha256: sha256(markdown),
      locators: {
        bodyStartByte: Buffer.byteLength(markdown.slice(0, bodyStart)),
        bodyEndByte: Buffer.byteLength(markdown.slice(0, bodyEnd)),
        bodyStartLine: line(bodyStart), bodyEndLine: line(bodyEnd),
        containerStartLine: line(bodyStart) - 1, containerEndLine: line(bodyEnd) + 1,
      },
    };
  });
}

export function classifyRepresentativeRead({ language, body }) {
  requireShape(Object.hasOwn(reviewed, language) && typeof body === 'string');
  // Whole-template allowlist is intentional: even additional valid-looking calls
  // or mutations cannot be silently ignored. Hashes are not runtime evidence.
  requireShape(sha256(body) === reviewed[language]);
  const code = body.split('\n').filter(line => !line.trimStart().startsWith('#') && !line.trimStart().startsWith('//')).join('\n');
  const sdk = language === 'python' || language === 'go';
  let parameterEvidence;
  if (language === 'curl' || language === 'bash' || language === 'powershell') {
    const template = language === 'powershell' ? 'https://$HostName' : 'https://${WAPI_HOST}';
    const matches = [...code.matchAll(/https:\/\/(?:\$\{WAPI_HOST\}|\$HostName)\/wapi\/[^"\n]+/g)];
    requireShape(matches.length === 1 && matches[0][0].startsWith(template));
    const url = new URL(matches[0][0].replace(template, 'https://source-contract.invalid'));
    requireShape(url.pathname === '/wapi/v2.13.7/record:a');
    requireShape(JSON.stringify([...url.searchParams]) === JSON.stringify([['_return_fields', 'ipv4addr,name,view'], ['_max_results', '25']]));
    if (language === 'powershell') requireShape(code.includes('Invoke-RestMethod -Method Get -Uri $Uri'));
    else requireShape(code.includes('curl --fail-with-body --show-error --silent') && !/(?:-X|--request|--data|(?:^|\s)-d(?:\s|$))/.test(code));
    parameterEvidence = 'literal URL query';
  } else if (language === 'python') {
    requireShape(code.includes('from ibx_sdk.nios.gift import Gift') &&
      code.includes('wapi = Gift(') &&
      code.includes('grid_mgr=os.environ["WAPI_HOST"]') &&
      code.includes('wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7")') &&
      code.includes('ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True)') &&
      code.includes('wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])') &&
      code.includes('response = wapi.get(\n    "record:a",\n    params={"_return_fields": "ipv4addr,name,view", "_max_results": 25},'));
    parameterEvidence = 'Gift.get authored params; integer 25 projected to HTTP string intent';
  } else if (language === 'go') {
    requireShape(code.includes('ibclient "github.com/infobloxopen/infoblox-go-client/v2"') &&
      code.includes('Scheme:  envDefault("WAPI_SCHEME", "https")') &&
      code.includes('Host:    os.Getenv("WAPI_HOST")') &&
      code.includes('Version: envDefault("WAPI_VERSION", "2.13.7")') &&
      code.includes('Port:    envDefault("WAPI_PORT", "443")') &&
      code.includes('Username: os.Getenv("WAPI_USERNAME")') &&
      code.includes('Password: os.Getenv("WAPI_PASSWORD")') &&
      code.includes('ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)') &&
      code.includes('func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }') &&
      code.includes('newWAPIObject("record:a", []string{"ipv4addr", "name", "view"}, nil)') &&
      code.includes('ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"})') &&
      code.includes('conn.GetObject(object, "", query, &result)'));
    parameterEvidence = 'object ReturnFields source array plus NewQueryParams map; not a literal query';
  } else {
    requireShape(code.includes('use reqwest::blocking::Client;') &&
      code.includes('format!("https://{}/wapi/v2.13.7/record:a", host)') &&
      code.includes('.get(url)') &&
      code.includes('.query(&[("_return_fields", "ipv4addr,name,view"), ("_max_results", "25")])'));
    parameterEvidence = 'reqwest authored query array';
  }
  return {
    language,
    canonicalDefaultIntent: {
      method: 'GET', version: '2.13.7',
      path: '/wapi/v2.13.7/record:a',
      query: [['_return_fields', 'ipv4addr,name,view'], ['_max_results', '25']],
    },
    policy: {
      credentials: 'environment', wireAuth: 'unverified', tlsRuntime: 'unverified',
      connectionEvidence: language === 'python'
        ? { scheme: 'not explicit; SDK configuration unverified', port: 'not explicit; SDK configuration unverified' }
        : language === 'go'
          ? { scheme: { authoredFallback: 'https', override: 'WAPI_SCHEME' }, port: { authoredFallback: '443', override: 'WAPI_PORT' } }
          : { scheme: 'explicit HTTPS literal', port: 'not explicit; environment host may contain port' },
      acceptJson: sdk ? 'not explicit in source; SDK behavior unverified' : 'explicit in source',
      overrides: language === 'python'
        ? { WAPI_VERSION: '2.13.7', WAPI_CA_BUNDLE: true }
        : language === 'go'
          ? { WAPI_VERSION: '2.13.7', WAPI_SCHEME: 'https', WAPI_PORT: '443', WAPI_SSL_VERIFY: 'true' }
          : {},
    },
    evidence: {
      parameterEvidence,
      ...(language === 'go' ? { newQueryParamsFirstArgument: false, argumentMeaning: 'authored only; wire meaning unverified' } : {}),
      sdkWireSerialization: 'unverified',
      scope: 'source-contract-only', runtimeExecutions: 0,
    },
  };
}
