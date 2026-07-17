import markdownItAnchor from "markdown-it-anchor";
import path from "node:path";
import Prism from "prismjs";
import "prismjs/components/prism-bash.js";
import "prismjs/components/prism-json.js";
import "prismjs/components/prism-python.js";
import "prismjs/components/prism-powershell.js";

const languageMap = {
  bash: "bash",
  shell: "bash",
  sh: "bash",
  curl: "bash",
  json: "json",
  python: "python",
  powershell: "powershell",
  ps1: "powershell"
};

const outputDir = path.resolve("dist");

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

export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/openapi.json": "openapi.json" });
  eleventyConfig.addPassthroughCopy({ "node_modules/swagger-ui-dist/swagger-ui.css": "assets/swagger-ui/swagger-ui.css" });
  eleventyConfig.addPassthroughCopy({ "node_modules/swagger-ui-dist/swagger-ui-bundle.js": "assets/swagger-ui/swagger-ui-bundle.js" });
  eleventyConfig.addPassthroughCopy({ "node_modules/swagger-ui-dist/swagger-ui-standalone-preset.js": "assets/swagger-ui/swagger-ui-standalone-preset.js" });

  eleventyConfig.addTransform("portable-offline-links", function(content) {
    return rewritePortableLinks(content, this.page.outputPath);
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
