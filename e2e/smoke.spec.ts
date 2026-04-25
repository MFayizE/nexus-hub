import { expect, test } from "@playwright/test";

test("home renders without crashing", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).toBeVisible();
});
