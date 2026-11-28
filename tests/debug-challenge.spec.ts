
import { test, expect } from "@playwright/test";

test("debug challenge: login and logout", async ({ page }) => {
  await page.goto("/login");

  const username = page.getByLabel("Username");
  const password = page.getByLabel("Password");

  await username.fill("tomsmith");
  await password.fill("SuperSecretPassword!");

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/secure/);
  await expect(page.locator("#flash"))
    .toContainText("You logged into a secure area!");

  const logoutButton = page.getByRole("link", { name: "Logout" });
  await logoutButton.click();

  await expect(page).toHaveURL(/login/);
  await expect(page.getByRole("heading").getByText("Login Page")).toBeVisible();
});
