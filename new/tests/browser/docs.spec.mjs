import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", title: /Infoblox WAPI Docs/ },
  { path: "/getting-started/methods/", title: /Methods/ },
  { path: "/reference/objects/", title: /WAPI object index/ },
  { path: "/reference/objects/record-a/", title: /record:a/ },
  { path: "/reference/structs/", title: /Structures/ },
  { path: "/workflows/networks/", title: /Network Workflow/ },
  { path: "/openapi/", title: /OpenAPI Explorer/ }
];

test.beforeEach(async ({ page }) => {
  await page.route("**/__wapi_proxy/status", (route) => {
    route.fulfill({
      status: 204,
      body: ""
    });
  });

  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    if (message.text().includes("/__wapi_proxy/status")) return;
    consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.consoleErrors = consoleErrors;
  page.pageErrors = pageErrors;
});

test.afterEach(async ({ page }, testInfo) => {
  expect.soft(page.pageErrors, `${testInfo.title}: page errors`).toEqual([]);
  expect.soft(page.consoleErrors, `${testInfo.title}: console errors`).toEqual([]);
});

for (const item of pages) {
  test(`loads ${item.path} without layout overflow`, async ({ page }) => {
    await page.goto(item.path, { waitUntil: "domcontentloaded" });
    await expect(page).toHaveTitle(item.title);
    await expect(page.locator("#main-content")).toBeVisible();
    await expect(page.locator(".site-header")).toBeVisible();

    const overflow = await page.evaluate(() => {
      const root = document.documentElement;
      return root.scrollWidth - root.clientWidth;
    });
    expect(overflow).toBeLessThanOrEqual(2);
  });
}

test("mobile navigation opens and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile navigation is covered by mobile projects");

  await page.goto("/", { waitUntil: "domcontentloaded" });
  const toggle = page.getByRole("button", { name: /documentation navigation/i });
  const sidebar = page.locator("#site-sidebar");

  await expect(toggle).toBeVisible();
  await expect(sidebar).not.toBeVisible();
  await toggle.click();
  await expect(sidebar).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await toggle.click();
  await expect(sidebar).not.toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("methods headings and browser TOC stay in canonical order", async ({ page }) => {
  await page.goto("/getting-started/methods/", { waitUntil: "domcontentloaded" });
  const expected = ["GET", "POST", "PUT", "DELETE", "Function calls"];

  const headings = await page.locator(".doc-page h2").evaluateAll((nodes) =>
    nodes.map((node) => node.textContent.replace("#", "").trim()).filter((text) => ["GET", "POST", "PUT", "DELETE", "Function calls"].includes(text))
  );
  expect(headings).toEqual(expected);

  const toc = await page.locator("[data-toc] a").evaluateAll((nodes, expectedLabels) => nodes.map((node) => node.textContent.trim()).filter((text) => expectedLabels.includes(text)), expected);
  expect(toc).toEqual(expected);
});

test("search loads Pagefind results over HTTP", async ({ page }) => {
  test.skip(page.context().browser().browserType().name() === "webkit", "Pagefind WebAssembly search is covered in Chromium and Firefox automation");

  await page.goto("/", { waitUntil: "domcontentloaded" });
  const search = page.locator("#site-search");
  await search.fill("record");

  await expect(page.locator("#site-search-results")).toBeVisible({ timeout: 15000 });
  await expect(page.locator("#site-search-results")).not.toContainText("Search unavailable");
  await expect.poll(async () => page.locator("#site-search-results a.search-result").count(), { timeout: 15000 }).toBeGreaterThan(0);
});

test("theme toggle cycles and persists the selected theme", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const toggle = page.getByRole("button", { name: /Color theme:/ });

  await expect(toggle).toHaveText("System");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toHaveText("Dark");
});

test("code language tabs switch globally and persist", async ({ page }) => {
  await page.goto("/reference/objects/record-a/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".code-tabs").first()).toBeVisible();

  await page.getByRole("tab", { name: "Python" }).first().click();
  await expect(page.getByRole("tab", { name: "Python" }).first()).toHaveAttribute("aria-selected", "true");
  await expect(page.locator('[role="tabpanel"][data-language="python"]').first()).toBeVisible();

  await page.reload();
  await expect(page.getByRole("tab", { name: "Python" }).first()).toHaveAttribute("aria-selected", "true");
});

test("copy controls are injected for rendered code blocks", async ({ page }) => {
  await page.goto("/reference/objects/record-a/", { waitUntil: "domcontentloaded" });
  const copyButton = page.getByRole("button", { name: "Copy code" }).first();
  await expect(copyButton).toBeVisible();
  await copyButton.click();
  await expect(copyButton).toHaveText(/Copied|Failed|Copy/);
});

test("structure navigation controls expand and collapse categories", async ({ page }) => {
  await page.goto("/reference/structs/", { waitUntil: "domcontentloaded" });
  const toggle = page.getByRole("button", { name: /documentation navigation/i });
  if (await toggle.isVisible()) await toggle.click();
  const categories = page.locator("[data-structure-category]");
  await expect(categories.first()).toBeVisible();

  await page.getByRole("button", { name: "Collapse all" }).click();
  await expect.poll(async () => categories.evaluateAll((nodes) => nodes.every((node) => !node.open))).toBe(true);

  await page.getByRole("button", { name: "Expand all" }).click();
  await expect.poll(async () => categories.evaluateAll((nodes) => nodes.every((node) => node.open))).toBe(true);
});

test("OpenAPI Explorer loads local Swagger UI and documents proxy state", async ({ page }) => {
  await page.goto("/openapi/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#swagger-ui")).toBeVisible();
  await expect(page.locator("#explorer-results")).toBeVisible();
  await expect(page.locator("#explorer-connection-status")).toContainText(/Local proxy unavailable|Local proxy available|Interactive execution requires HTTP serving/, { timeout: 15000 });
  await expect(page.locator("#swagger-ui .swagger-ui").last()).toBeVisible({ timeout: 20000 });
});
