const { test, expect } = require("@playwright/test");

test("login page loads", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await expect(page).toHaveTitle("Swag Labs");
});

test("valid login works", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText("Products")).toBeVisible();
  await expect(page.locator(".title")).toHaveText("Products");
  await expect(page.getByRole("button", { name: "Login" })).not.toBeVisible();
  await page.screenshot({
    path: "Evidence/saucedemo-products.png",
    fullPage: true,
  });
});
