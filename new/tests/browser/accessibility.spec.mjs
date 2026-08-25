import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/getting-started/methods/",
  "/reference/objects/record-a/",
  "/reference/structs/"
];

for (const path of pages) {
  test(`axe accessibility scan ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    const results = await new AxeBuilder({ page })
      .disableRules(["color-contrast"])
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}

test("axe accessibility scan /openapi/ docs-owned shell", async ({ page }) => {
  await page.route("**/assets/swagger-ui/**", (route) => {
    route.fulfill({ status: 204, body: "" });
  });
  await page.route("**/__wapi_proxy/status", (route) => {
    route.fulfill({
      status: 204,
      body: ""
    });
  });
  await page.goto("/openapi/", { waitUntil: "domcontentloaded" });
  await page.locator("#swagger-ui").evaluate((element) => element.remove());
  const results = await new AxeBuilder({ page })
    .disableRules(["color-contrast"])
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  expect(results.violations).toEqual([]);
});
