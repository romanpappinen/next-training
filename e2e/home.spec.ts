import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test("opens the home page and verifies the main heading is visible", async ({ page }) => {
    await page.goto("/");
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText(/welcome to my next\.js app/i);
  });

  test("navigation bar is visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("navigation")).toBeVisible();
  });

  test("theme toggle button is present", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: /dark mode|light mode/i })).toBeVisible();
  });
});
