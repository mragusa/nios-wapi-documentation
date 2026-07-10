import markdownItAnchor from "markdown-it-anchor";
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

export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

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
