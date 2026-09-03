import { expect, test } from "@playwright/test";

const pages = [
  { slug: "home", path: "/" },
  { slug: "methods", path: "/getting-started/methods/" },
  { slug: "object-index", path: "/reference/objects/" },
  { slug: "record-a", path: "/reference/objects/record-a/" },
  { slug: "structures", path: "/reference/structs/" },
  { slug: "network-workflow", path: "/workflows/networks/" },
  { slug: "openapi-shell", path: "/openapi/" }
];

const themes = ["light", "dark"];

test.beforeEach(async ({ page }) => {
  await page.route("**/__wapi_proxy/status", (route) => route.fulfill({ status: 204, body: "" }));
});

for (const theme of themes) {
  for (const item of pages) {
    test(`${item.slug} ${theme} visual baseline`, async ({ page }) => {
      await page.addInitScript((selectedTheme) => {
        localStorage.setItem("wapi-docs-theme", selectedTheme);
      }, theme);
      await page.goto(item.path, { waitUntil: "domcontentloaded" });
      await expect(page.locator("#main-content")).toBeVisible();
      await expect(page.locator(".site-header")).toBeVisible();
      await expect(page).toHaveScreenshot(`${item.slug}-${theme}.png`, {
        animations: "disabled",
        caret: "hide",
        maxDiffPixelRatio: 0.01
      });
    });
  }
}
