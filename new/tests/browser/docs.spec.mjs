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

  if (isMobile) {
    await toggle.click();
    const links = sidebar.locator("a:visible");
    await expect(links.first()).toBeFocused();
    await page.evaluate(() => {
      const sidebar = document.querySelector("#site-sidebar");
      const focusable = Array.from(sidebar.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
      focusable.at(-1).focus();
      focusable.at(-1).dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    });
    await expect(links.first()).toBeFocused();
    await page.evaluate(() => {
      const sidebar = document.querySelector("#site-sidebar");
      const focusable = Array.from(sidebar.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
      focusable[0].dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", shiftKey: true, bubbles: true }));
    });
    await expect(links.last()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(sidebar).not.toBeVisible();
    await expect(toggle).toBeFocused();
  }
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

test("search handles no results, keyboard navigation, and dismissal deterministically", async ({ page }) => {
  await page.addInitScript(() => {
    window.pagefind = {
      options: async () => {},
      search: async (query) => query === "none" ? { results: [] } : {
        results: [{ data: async () => ({ meta: { title: "Mock result" }, excerpt: "A deterministic result", url: "/" }) }]
      }
    };
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const search = page.locator("#site-search");
  const results = page.locator("#site-search-results");
  await search.fill("none");
  await expect(results).toContainText("No results");
  await expect(search).toHaveAttribute("aria-expanded", "true");
  await search.fill("mock");
  await expect(results.locator("a.search-result").first()).toBeVisible();
  await search.press("ArrowDown");
  await expect(results.locator("a.search-result").first()).toBeFocused();
  await search.press("Escape");
  await expect(results).toBeHidden();
  await search.fill("mock");
  await expect(results.locator("a.search-result").first()).toBeVisible();
  await page.locator("#main-content").click();
  await expect(results).toBeHidden();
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

test("theme falls back safely for invalid and unavailable storage", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("wapi-docs-theme", "invalid-theme");
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "system");

  await page.addInitScript(() => {
    const original = Storage.prototype.getItem;
    Storage.prototype.getItem = function (key) {
      if (key === "wapi-docs-theme") throw new Error("storage disabled");
      return original.call(this, key);
    };
    Storage.prototype.setItem = function () { throw new Error("storage disabled"); };
  });
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "system");
  await page.getByRole("button", { name: /Color theme:/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("system theme follows the requested color scheme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.evaluate(() => localStorage.removeItem("wapi-docs-theme"));
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "system");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(13, 21, 17)");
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
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => {} } });
  });
  await page.goto("/reference/objects/record-a/", { waitUntil: "domcontentloaded" });
  const copyButton = page.getByRole("button", { name: "Copy code" }).first();
  await expect(copyButton).toBeVisible();
  await copyButton.click();
  await expect(copyButton).toHaveText("Copied");
  await expect(page.locator("#interaction-status")).toHaveText("Code copied to the clipboard.");
});

test("copy controls report clipboard failure with live status", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("denied"); } } });
  });
  await page.goto("/reference/objects/record-a/", { waitUntil: "domcontentloaded" });
  const copyButton = page.getByRole("button", { name: "Copy code" }).first();
  await copyButton.click();
  await expect(copyButton).toHaveText("Failed");
  await expect(page.locator("#interaction-status")).toHaveText("Copy failed. Select the code manually.");
});

test("responsive tables keep readable columns inside accessible overflow wrappers", async ({ page, isMobile }) => {
  await page.goto("/reference/objects/record-a/", { waitUntil: "domcontentloaded" });
  const wrappers = page.locator(".table-scroll");
  await expect(wrappers.first()).toBeVisible();
  await expect(wrappers.first()).toHaveAttribute("tabindex", "0");
  await expect(wrappers.first()).toHaveAttribute("aria-label", "Scrollable table");
  expect(await wrappers.evaluateAll((nodes) => nodes.every((node) => getComputedStyle(node).overflowX === "auto"))).toBe(true);
  const geometry = await wrappers.evaluateAll((nodes) => nodes.flatMap((wrapper) =>
    Array.from(wrapper.querySelectorAll("table")).map((table) => ({
      wrapperWidth: wrapper.clientWidth,
      tableWidth: table.getBoundingClientRect().width,
      columnWidths: Array.from(table.rows[0]?.cells ?? []).map((cell) => cell.getBoundingClientRect().width),
      canScroll: wrapper.scrollWidth > wrapper.clientWidth
    }))
  ));
  expect(geometry.length).toBeGreaterThan(0);
  for (const table of geometry) {
    expect(table.tableWidth).toBeGreaterThan(0);
    expect(Math.min(...table.columnWidths)).toBeGreaterThan(24);
    if (isMobile && table.tableWidth > table.wrapperWidth + 1) expect(table.canScroll).toBe(true);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(2);
});

test("Python library tables preserve short labels and wrap descriptions", async ({ page, isMobile }, testInfo) => {
  await page.goto("/getting-started/python-libraries/", { waitUntil: "domcontentloaded" });
  const tables = page.locator(".doc-page .table-scroll table");
  await expect(tables).toHaveCount(2);

  const measurements = await tables.evaluateAll((nodes) => nodes.map((table) => {
    const wrapper = table.parentElement;
    const firstCode = table.querySelector("td code");
    const sourceLink = Array.from(table.querySelectorAll("a")).find((link) => link.textContent.trim() === "infoblox-client");
    const descriptionCell = table.querySelector("tbody tr td:nth-child(2)");
    const descriptionRange = document.createRange();
    descriptionRange.selectNodeContents(descriptionCell);
    const labelRange = document.createRange();
    labelRange.selectNodeContents(firstCode);
    const labelRects = Array.from(labelRange.getClientRects());
    return {
      wrapperWidth: wrapper.clientWidth,
      tableWidth: table.getBoundingClientRect().width,
      documentOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      tableClass: table.classList.contains("python-library-table"),
      sourceWhiteSpace: sourceLink ? getComputedStyle(sourceLink).whiteSpace : null,
      descriptionTextLines: descriptionRange.getClientRects().length,
      labelTextLines: labelRects.length,
      labelWidth: labelRects[0]?.width ?? 0,
      canScroll: wrapper.scrollWidth > wrapper.clientWidth
    };
  }));

  for (const table of measurements) {
    expect(table.wrapperWidth).toBeGreaterThan(0);
    if (table.tableWidth > table.wrapperWidth + 1) expect(table.canScroll).toBe(true);
    expect(table.documentOverflow).toBeLessThanOrEqual(2);
    expect(table.tableClass).toBe(true);
    if (table.sourceWhiteSpace) expect(table.sourceWhiteSpace).toBe("nowrap");
    expect(table.descriptionTextLines).toBeGreaterThan(0);
    expect(table.labelTextLines).toBe(1);
    expect(table.labelWidth).toBeGreaterThan(0);
  }
  if (isMobile) expect(measurements.some((table) => table.descriptionTextLines > 1)).toBe(true);
  await tables.first().screenshot({ path: testInfo.outputPath("python-table-review.png") });
});

test("object, structure, and Go guide tables wrap prose without narrow columns", async ({ page }) => {
  for (const path of ["/reference/objects/record-a/", "/reference/structs/", "/getting-started/nios-go-client/"]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    const result = await page.locator(".doc-page .table-scroll table").evaluateAll((tables) => {
      const cells = tables.flatMap((table) => Array.from(table.querySelectorAll("tbody td")));
      const proseCells = cells.filter((cell) => cell.textContent.trim().length > 50);
      const wrappedCells = proseCells.filter((cell) => {
        const range = document.createRange();
        range.selectNodeContents(cell);
        return range.getClientRects().length > 1;
      });
      return {
        tableCount: tables.length,
        forcedNoWrap: cells.some((cell) => getComputedStyle(cell).whiteSpace === "nowrap"),
        proseCellCount: proseCells.length,
        wrappedProseCount: wrappedCells.length,
        narrowColumns: tables.flatMap((table) => Array.from(table.rows[0]?.cells ?? [])).filter((cell) => cell.getBoundingClientRect().width < 24).length,
        documentOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      };
    });
    expect(result.tableCount, `${path} should contain at least one table`).toBeGreaterThan(0);
    expect(result.forcedNoWrap).toBe(false);
    expect(result.narrowColumns).toBe(0);
    expect(result.documentOverflow).toBeLessThanOrEqual(2);
    if (path === "/reference/objects/record-a/" || path === "/reference/structs/") {
      expect(result.proseCellCount, `${path} should contain prose cells`).toBeGreaterThan(0);
      expect(result.wrappedProseCount, `${path} should wrap prose across multiple lines`).toBeGreaterThan(0);
    }
  }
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
