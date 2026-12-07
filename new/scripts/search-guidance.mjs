/** Infer capability only from a field's documented Search section. */
export function supportsRegexSearch(field) {
  const text = String(field.searchHtml || "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:tilde|sim);|&#(?:126|x7e);/gi, "~")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
  if (/\b(?:not available for search|not searchable)\b/i.test(text)) return false;
  if (/\b(?:no|not|unsupported|without)\b[^.;]*?(?:regular expressions?|~)|(?:regular expressions?|~)[^.;]*?\b(?:not supported|unsupported|not available|disabled)\b/i.test(text)) return false;
  return /regular expressions?/i.test(text) || /(?:^|[\s‘’'"(,])~=?(?=$|[\s‘’'"),])/i.test(text);
}

/** Pure URL template for a trusted source object; no request is performed. */
export function buildRegexURL(objectName, fieldName, pattern) {
  const encode = (value) => encodeURIComponent(value).replace(/[!'()*~]/g, (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`);
  return `https://GRID_HOST/wapi/v2.13.7/${objectName}?${encode(`${fieldName}~`)}=${encode(pattern)}&_max_results=20`;
}

/** Pure Markdown rendering; no requests, mutations, or generator side effects. */
export function regexSearchGuidance(objectName, fields, support = {}) {
  const field = fields.find((candidate) => supportsRegexSearch(candidate));
  const introduction = `### Regular-expression search

Field capability evidence here is from the **WAPI 2.13.7 legacy source snapshot**; migration to 2.14 has not yet been validated. Per-field documented search modifiers are authoritative.

See [Search and inheritance](/getting-started/search-and-inheritance/) for shared guidance. A search may return multiple instances of this object type; it is not a cross-object-type search.

Never use regex as an unchecked mutation target. Review all results, verify each intended object's identity and permissions, and use its explicit \`_ref\` only for separately approved changes.`;
  if (!field) {
    return `${introduction}

No regex-capable search field is established by this source snapshot.

${support.collectionGet ? "Use the documented read/list example above to inspect this collection; no executable regex request is inferred." : "Use only the read operations explicitly documented for this object; no executable regex request is inferred."}`;
  }
  const pattern = "^(example1|example2)$";
  return `${introduction}

The Search section for \`${field.name}\` documents regex support. The pattern \`${pattern}\` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

${support.collectionGet ? `Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

\`\`\`text
${buildRegexURL(objectName, field.name, pattern)}
\`\`\`

The field's \`~\` operator and pattern are URL-encoded. \`_max_results=20\` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.` : "Collection GET is not established for this object; no executable regex request is inferred."}

Patterns before URL encoding: \`^example\` means prefix, \`example\` means unanchored substring, and \`^example\\.com$\` matches a complete value with a literal dot. Parentheses and \`|\` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.`;
}
