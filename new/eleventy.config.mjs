import markdownItAnchor from "markdown-it-anchor";
import fs from "node:fs";
import path from "node:path";
import Prism from "prismjs";
import "prismjs/components/prism-bash.js";
import "prismjs/components/prism-go.js";
import "prismjs/components/prism-http.js";
import "prismjs/components/prism-json.js";
import "prismjs/components/prism-markup.js";
import "prismjs/components/prism-python.js";
import "prismjs/components/prism-powershell.js";
import "prismjs/components/prism-rust.js";

const languageMap = {
  bash: "bash",
  shell: "bash",
  sh: "bash",
  curl: "bash",
  go: "go",
  golang: "go",
  http: "http",
  json: "json",
  xml: "markup",
  python: "python",
  powershell: "powershell",
  ps1: "powershell",
  rust: "rust",
  rs: "rust"
};

const outputDir = path.resolve("dist");
const openapiSource = fs.readFileSync(path.resolve("src/openapi.json"), "utf8");

function escapeScriptJson(value) {
  return value
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function relativeUrlForPage(pageOutputPath, rootRelativeUrl) {
  const [pathAndQuery, hash = ""] = rootRelativeUrl.split("#");
  const [pathname, query = ""] = pathAndQuery.split("?");
  const targetPath = pathname === "/" ? "/index.html" : pathname.endsWith("/") ? `${pathname}index.html` : pathname;
  const absoluteTarget = path.join(outputDir, targetPath.replace(/^\//, ""));
  const fromDir = path.dirname(path.resolve(pageOutputPath));
  let relative = path.relative(fromDir, absoluteTarget).replace(/\\/g, "/");
  if (!relative.startsWith(".")) relative = `./${relative}`;
  return `${relative}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}

function rewritePortableLinks(content, pageOutputPath) {
  if (!pageOutputPath || !pageOutputPath.endsWith(".html")) return content;
  const hasMigratedReference = /id="migrated-reference"/.test(content);
  return content
    .replace(/\s(?:href|src)="#[^"]*legacy-link[^"]*"/g, (match) => match.replace(/"[^"]*"$/, `"#${hasMigratedReference ? "migrated-reference" : "main-content"}"`))
    .replace(/\s(href|src)="\/(?!\/)([^"]*)"/g, (match, attribute, url) => ` ${attribute}="${relativeUrlForPage(pageOutputPath, `/${url}`)}"`);
}

function stripTags(html) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function escapeAttribute(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function slugifyHeading(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/<[^>]*>/g, "")
    .replace(/&(?:amp|lt|gt|quot);/g, "")
    .replace(/[^a-z0-9\s_-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/^-|-$/g, "") || "section";
}

function uniqueId(base, usedIds) {
  let id = base;
  let count = 2;
  while (usedIds.has(id)) id = `${base}-${count++}`;
  usedIds.add(id);
  return id;
}

function normalizeHeadingContent(inner) {
  const headerAnchor = inner.match(/^\s*<a class="header-anchor" href="#[^"]+"><span>([\s\S]*?)<\/span><\/a>\s*$/);
  return headerAnchor ? headerAnchor[1] : inner.replace(/\s*<a class="heading-link"[\s\S]*?<\/a>\s*$/i, "");
}

function normalizeCodeBlocks(content) {
  return content.replace(/<pre(?![^>]*\blanguage-)([^>]*)>/g, (match, attrs) => {
    const classMatch = attrs.match(/\sclass="([^"]*)"/);
    if (classMatch) return match.replace(classMatch[0], ` class="${classMatch[1]} language-text"`);
    return `<pre class="language-text"${attrs}>`;
  });
}

function normalizeHeadings(content) {
  if (!content.includes("<main")) return content;

  const usedIds = new Set([...content.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  let seenFirstArticleH1 = false;

  return content.replace(/<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/gi, (match, level, attrs, inner) => {
    let numericLevel = Number(level);
    if (numericLevel === 1) {
      if (!seenFirstArticleH1) {
        seenFirstArticleH1 = true;
        return match;
      }
      numericLevel = 2;
    }

    if (numericLevel !== 2 && numericLevel !== 3) {
      return `<h${numericLevel}${attrs}>${inner}</h${numericLevel}>`;
    }

    const idMatch = attrs.match(/\sid="([^"]+)"/);
    const headingInner = normalizeHeadingContent(inner);
    const text = stripTags(headingInner).replace(/#$/, "").trim();
    let id = idMatch ? idMatch[1] : "";

    if (!id) {
      id = uniqueId(slugifyHeading(text), usedIds);
      attrs += ` id="${id}"`;
    }

    const label = escapeAttribute(text ? `Link to ${text}` : "Link to this section");
    const link = `<a class="heading-link" href="#${escapeAttribute(id)}" aria-label="${label}"><span aria-hidden="true">#</span></a>`;
    return `<h${numericLevel}${attrs}>${headingInner}${link}</h${numericLevel}>`;
  });
}

export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/openapi.json": "openapi.json" });
  eleventyConfig.addPassthroughCopy({ "node_modules/swagger-ui-dist/swagger-ui.css": "assets/swagger-ui/swagger-ui.css" });
  eleventyConfig.addPassthroughCopy({ "node_modules/swagger-ui-dist/swagger-ui-bundle.js": "assets/swagger-ui/swagger-ui-bundle.js" });
  eleventyConfig.addPassthroughCopy({ "node_modules/swagger-ui-dist/swagger-ui-standalone-preset.js": "assets/swagger-ui/swagger-ui-standalone-preset.js" });
  eleventyConfig.addGlobalData("openapiInlineJson", escapeScriptJson(openapiSource));

  eleventyConfig.addTransform("portable-offline-links", function(content) {
    return rewritePortableLinks(content, this.page.outputPath);
  });

  eleventyConfig.addTransform("heading-and-code-normalization", function(content) {
    if (!this.page.outputPath || !this.page.outputPath.endsWith(".html")) return content;
    return normalizeCodeBlocks(normalizeHeadings(content));
  });

  eleventyConfig.amendLibrary("md", (md) => {
    md.use(markdownItAnchor, {
      permalink: markdownItAnchor.permalink.headerLink({ safariReaderFix: true }),
      slugify: (value) => value.toLowerCase().trim().replace(/[^a-z0-9\s_-]/g, "").replace(/\s+/g, "-")
    });

    const fence = md.renderer.rules.fence;
    md.renderer.rules.fence = (tokens, idx, options, env, self) => {
      const token = tokens[idx];
      const info = token.info ? token.info.trim() : "";
      const lang = languageMap[info.split(/\s+/)[0]] || info.split(/\s+/)[0] || "text";
      const grammar = Prism.languages[lang];
      const code = grammar ? Prism.highlight(token.content, grammar, lang) : md.utils.escapeHtml(token.content);
      return `<pre class="code-block language-${md.utils.escapeHtml(lang)}"><code class="language-${md.utils.escapeHtml(lang)}">${code}</code></pre>`;
    };
  });

  eleventyConfig.addFilter("json", (value) => JSON.stringify(value));
  eleventyConfig.addFilter("readableDate", (value) => new Date(value).toISOString().slice(0, 10));
  eleventyConfig.addFilter("startsWith", (value, prefix) => String(value || "").startsWith(prefix));

  return {
    dir: {
      input: "src/content",
      includes: "../includes",
      data: "../data",
      output: "dist"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"]
  };
}
