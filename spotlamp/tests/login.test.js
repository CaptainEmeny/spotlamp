import { test, expect } from "@playwright/test";

// tests public endpoint
test("user can log in and access their account", async ({ page }) => {

  // Step 1: Navigate to login page
  await page.goto("http://localhost:5173/login");

  // Step 2: Fill out login form
  await page.getByLabel("Username").fill("testuser");
  await page.getByLabel("Password").fill("testpassword22");

  // Step 3: Submit login form
  await page.getByRole("button", { name: "Login" }).click();

  // Step 4: Verify successful navigation
  await expect(page).toHaveURL(/account-landing/);

});

//tests private endpoint
test("unauthenticated users cannot access account page", async ({ page }) => {

  await page.goto("http://localhost:5173/account-landing");

  await expect(page).toHaveURL(/login/);

});