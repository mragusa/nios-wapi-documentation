import AxeBuilder from "@axe-core/playwright";
import { chromium, devices, firefox, webkit } from "@playwright/test";
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const repoRoot = path.resolve(root, "..");
const dist = path.join(root, "dist");
const resultsDir = path.join(root, "test-results");
const jsonPath = path.join(resultsDir, "accessibility-audit.json");
const reportPath = path.join(repoRoot, "ACCESSIBILITY_AUDIT.md");
const port = Number(process.env.A11Y_AUDIT_PORT || 4184);
const baseURL = `http://127.0.0.1:${port}`;
const axeTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const themes = ["light", "dark"];
const maxScans = Number(process.env.A11Y_AUDIT_MAX_SCANS || 0);
const includeSwaggerAdvisory = process.env.A11Y_AUDIT_INCLUDE_SWAGGER === "1";

const projects = [
  { name: "chromium-desktop", type: chromium, use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
  { name: "firefox-desktop", type: firefox, use: { ...devices["Desktop Firefox"], viewport: { width: 1440, height: 900 } } },
  { name: "webkit-desktop", type: webkit, use: { ...devices["Desktop Safari"], viewport: { width: 1440, height: 900 } } },
  { name: "chromium-mobile", type: chromium, use: { ...devices["Pixel 7"] } },
  { name: "webkit-mobile", type: webkit, use: { ...devices["iPhone 14"] } }
];

const pages = [
  { name: "Home", path: "/" },
  { name: "Methods", path: "/getting-started/methods/" },
  { name: "Authentication", path: "/getting-started/authentication/" },
  { name: "Object index", path: "/reference/objects/" },
  { name: "Dense object page", path: "/reference/objects/record-a/" },
  { name: "Structures", path: "/reference/structs/" },
  { name: "Network workflow", path: "/workflows/networks/" },
  {
    name: "OpenAPI Explorer shell",
    path: "/openapi/",
    beforeGoto: async (page) => {
      await page.route("**/assets/swagger-ui/**", (route) => route.fulfill({ status: 204, body: "" }));
      await page.route("**/__wapi_proxy/status", (route) => route.fulfill({ status: 204, body: "" }));
    },
    afterGoto: async (page) => {
      await page.locator("#swagger-ui").evaluate((element) => element.remove());
    }
  }
];

const statePages = [
  {
    name: "Search results",
    path: "/",
    projects: ["chromium-desktop", "firefox-desktop"],
    afterGoto: async (page) => {
      await page.locator("#site-search").fill("record");
      await page.locator("#site-search-results a.search-result").first().waitFor({ timeout: 15000 });
    }
  },
  {
    name: "Code tabs with Python selected",
    path: "/reference/objects/record-a/",
    projects: ["chromium-desktop", "firefox-desktop", "webkit-desktop"],
    afterGoto: async (page) => {
      await page.getByRole("tab", { name: "Python" }).first().click();
    }
  },
  {
    name: "Mobile navigation open",
    path: "/",
    projects: ["chromium-mobile", "webkit-mobile"],
    afterGoto: async (page) => {
      await page.getByRole("button", { name: /documentation navigation/i }).click();
    }
  },
  {
    name: "Structure navigation collapsed",
    path: "/reference/structs/",
    projects: ["chromium-desktop"],
    afterGoto: async (page) => {
      await page.getByRole("button", { name: "Collapse all" }).click();
    }
  },
  {
    name: "OpenAPI Explorer with Swagger UI",
    path: "/openapi/",
    owner: "third-party-advisory",
    projects: ["chromium-desktop"],
    beforeGoto: async (page) => {
      await page.route("**/__wapi_proxy/status", (route) => route.fulfill({ status: 204, body: "" }));
    },
    afterGoto: async (page) => {
      await page.locator("#swagger-ui .swagger-ui").last().waitFor({ timeout: 30000 });
    }
  }
];

function command(commandName, args, options = {}) {
  try {
    return execFileSync(commandName, args, { cwd: options.cwd || repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch (error) {
    return options.fallback || "unknown";
  }
}

async function waitForServer(url) {
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) return true;
    } catch (error) {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }
  return false;
}

async function startServer() {
  if (await waitForServer(baseURL)) return null;
  const child = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1", "--directory", dist], {
    cwd: root,
    stdio: ["ignore", "ignore", "pipe"]
  });
  if (!(await waitForServer(baseURL))) {
    child.kill();
    throw new Error(`Timed out waiting for ${baseURL}`);
  }
  return child;
}

async function newThemedContext(browser, project, theme) {
  const context = await browser.newContext(project.use);
  await context.addInitScript((selectedTheme) => {
    localStorage.setItem("wapi-docs-theme", selectedTheme);
  }, theme);
  return context;
}

function compactViolations(violations) {
  return violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact || "unknown",
    help: violation.help,
    helpUrl: violation.helpUrl,
    tags: violation.tags.filter((tag) => /^wcag/.test(tag)),
    nodes: violation.nodes.slice(0, 5).map((node) => ({
      target: node.target,
      failureSummary: node.failureSummary || "",
      html: node.html.slice(0, 300)
    }))
  }));
}

async function scanEntry(browser, project, theme, entry) {
  const context = await newThemedContext(browser, project, theme);
  const page = await context.newPage();
  await entry.beforeGoto?.(page);
  await page.goto(new URL(entry.path, baseURL).toString(), { waitUntil: "domcontentloaded" });
  await entry.afterGoto?.(page);
  const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
  await context.close();
  return {
    name: entry.name,
    path: entry.path,
    owner: entry.owner || "docs-owned",
    project: project.name,
    theme,
    violations: compactViolations(results.violations),
    violationCount: results.violations.length
  };
}

async function runKeyboardChecks(chromiumBrowser) {
  const failures = [];
  const desktop = projects.find((project) => project.name === "chromium-desktop");
  const mobile = projects.find((project) => project.name === "chromium-mobile");

  let context = await newThemedContext(chromiumBrowser, desktop, "light");
  let page = await context.newPage();
  await page.goto(new URL("/", baseURL).toString(), { waitUntil: "domcontentloaded" });
  await page.keyboard.press("Tab");
  if (!(await page.locator(".skip-link").evaluate((element) => document.activeElement === element))) failures.push("Skip link is not first keyboard focus target.");
  await page.keyboard.press("Enter");
  if (!(await page.locator("#main-content").evaluate((element) => document.activeElement === element))) failures.push("Skip link does not move focus to main content.");
  await context.close();

  context = await newThemedContext(chromiumBrowser, desktop, "light");
  page = await context.newPage();
  await page.goto(new URL("/reference/objects/record-a/", baseURL).toString(), { waitUntil: "domcontentloaded" });
  const firstTab = page.getByRole("tab", { name: "cURL" }).first();
  await firstTab.focus();
  await page.keyboard.press("ArrowRight");
  const pythonSelected = await page.getByRole("tab", { name: "Bash" }).first().getAttribute("aria-selected");
  if (pythonSelected !== "true") failures.push("Code tabs do not respond to ArrowRight keyboard selection.");
  await context.close();

  context = await newThemedContext(chromiumBrowser, desktop, "light");
  page = await context.newPage();
  await page.goto(new URL("/", baseURL).toString(), { waitUntil: "domcontentloaded" });
  const themeToggle = page.getByRole("button", { name: /Color theme:/ });
  await themeToggle.focus();
  await page.keyboard.press("Space");
  if ((await page.locator("html").getAttribute("data-theme")) !== "dark") failures.push("Theme toggle is not operable with the keyboard Space key.");
  await context.close();

  context = await newThemedContext(chromiumBrowser, mobile, "light");
  page = await context.newPage();
  await page.goto(new URL("/", baseURL).toString(), { waitUntil: "domcontentloaded" });
  const menu = page.getByRole("button", { name: /documentation navigation/i });
  await menu.focus();
  await page.keyboard.press("Enter");
  if ((await menu.getAttribute("aria-expanded")) !== "true") failures.push("Mobile menu is not keyboard-operable with Enter.");
  await context.close();

  return failures;
}

function allScanEntries() {
  const entries = [];
  for (const page of pages) {
    for (const project of projects) {
      for (const theme of themes) entries.push({ page, project, theme });
    }
  }
  for (const page of statePages) {
    if (page.owner === "third-party-advisory" && !includeSwaggerAdvisory) continue;
    for (const project of projects.filter((candidate) => page.projects.includes(candidate.name))) {
      for (const theme of themes) entries.push({ page, project, theme });
    }
  }
  return maxScans > 0 ? entries.slice(0, maxScans) : entries;
}

function summarize(scans, keyboardFailures) {
  const docsViolations = scans.flatMap((scan) => scan.owner === "docs-owned" ? scan.violations.map((violation) => ({ scan, violation })) : []);
  const advisoryViolations = scans.flatMap((scan) => scan.owner !== "docs-owned" ? scan.violations.map((violation) => ({ scan, violation })) : []);
  return {
    scanCount: scans.length,
    docsViolationCount: docsViolations.length,
    advisoryViolationCount: advisoryViolations.length,
    keyboardFailureCount: keyboardFailures.length,
    status: docsViolations.length || keyboardFailures.length ? "Failed pending fixes" : "Passed automated checks with manual screen-reader review required"
  };
}

function markdownList(items, fallback) {
  return items.length ? items.map((item) => `- ${item}`).join("\n") : fallback;
}

function violationRows(scans, owner) {
  const rows = [];
  for (const scan of scans.filter((candidate) => candidate.owner === owner)) {
    for (const violation of scan.violations) {
      rows.push(`| ${scan.project} | ${scan.theme} | ${scan.name} | ${violation.id} | ${violation.impact} | ${violation.nodes.length} |`);
    }
  }
  return rows.join("\n") || "| None | None | None | None | None | 0 |";
}

function writeReport(scans, keyboardFailures, summary) {
  fs.mkdirSync(resultsDir, { recursive: true });
  const generatedAt = new Date().toISOString();
  const commit = command("git", ["rev-parse", "--short", "HEAD"]);
  const scannedPages = [...new Set(scans.map((scan) => `\`${scan.path}\` - ${scan.name}${scan.owner !== "docs-owned" ? ` (${scan.owner})` : ""}`))];
  const payload = { generatedAt, commit, target: "WCAG 2.2 AA", axeTags, summary, keyboardFailures, scans };
  fs.writeFileSync(jsonPath, JSON.stringify(payload, null, 2), "utf8");

  const markdown = `# Accessibility Audit

Generated by \`npm run audit:a11y\`.

| Field | Value |
| --- | --- |
| Generated | ${generatedAt} |
| Commit | \`${commit}\` |
| Target | WCAG 2.2 AA |
| Disposition | ${summary.status} |
| Axe tags | ${axeTags.map((tag) => `\`${tag}\``).join(", ")} |
| Automated scans | ${summary.scanCount} |
| Docs-owned violations | ${summary.docsViolationCount} |
| Third-party advisory violations | ${summary.advisoryViolationCount} |
| Scripted keyboard failures | ${summary.keyboardFailureCount} |
| Full Swagger UI advisory scan | ${includeSwaggerAdvisory ? "Included" : "Skipped by default; run with `A11Y_AUDIT_INCLUDE_SWAGGER=1` for an expensive third-party scan"} |

## Scope

- Docs-owned pages, navigation, search states, code tabs, theme toggle, responsive layout, and OpenAPI Explorer shell.
- Desktop Chromium, Firefox, WebKit, mobile Chromium, and mobile WebKit.
- Light and dark themes.
- Color contrast is enabled in this audit.
- Full third-party Swagger UI rendering is optional advisory evidence because fixes must remain limited to safe scoped overrides and the full generated operation tree is expensive to scan.

## Pages And States

${markdownList(scannedPages, "- None")}

## Scripted Keyboard Checks

${keyboardFailures.length ? markdownList(keyboardFailures, "") : "No scripted keyboard failures were recorded for skip link, code tabs, theme toggle, or mobile menu operation."}

## Docs-Owned Axe Violations

| Browser Project | Theme | Page Or State | Rule | Impact | Nodes Sampled |
| --- | --- | --- | --- | --- | --- |
${violationRows(scans, "docs-owned")}

## Third-Party Advisory Axe Violations

| Browser Project | Theme | Page Or State | Rule | Impact | Nodes Sampled |
| --- | --- | --- | --- | --- | --- |
${violationRows(scans, "third-party-advisory")}

## Manual Review Requirement

This CLI-run audit does not complete a human screen-reader review. A final full WCAG 2.2 AA signoff should still include VoiceOver and, if available, NVDA review for landmarks, headings, tables, search announcements, tab panels, dialogs, and Explorer status updates.

## Evidence Files

- \`new/test-results/accessibility-audit.json\`
- \`ACCESSIBILITY_AUDIT.md\`
`;
  fs.writeFileSync(reportPath, markdown, "utf8");
}

async function main() {
  if (!fs.existsSync(dist)) throw new Error("dist directory not found. Run npm run build first.");
  const server = await startServer();
  const scans = [];
  const entries = allScanEntries();
  const openBrowsers = new Map();

  try {
    for (const project of projects) openBrowsers.set(project.name, await project.type.launch());
    for (const [index, entry] of entries.entries()) {
      const browser = openBrowsers.get(entry.project.name);
      process.stdout.write(`Scan ${index + 1}/${entries.length}: ${entry.project.name} ${entry.theme} ${entry.page.name}\n`);
      scans.push(await scanEntry(browser, entry.project, entry.theme, entry.page));
    }
    const keyboardFailures = await runKeyboardChecks(openBrowsers.get("chromium-desktop"));
    const summary = summarize(scans, keyboardFailures);
    writeReport(scans, keyboardFailures, summary);
    console.log(`Wrote ${path.relative(repoRoot, reportPath)}`);
    console.log(`Wrote ${path.relative(repoRoot, jsonPath)}`);
    if (summary.docsViolationCount || summary.keyboardFailureCount) process.exitCode = 1;
  } finally {
    await Promise.all([...openBrowsers.values()].map((browser) => browser.close()));
    if (server) server.kill();
  }
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exit(1);
});
