import { test, expect } from "@playwright/test";

test.skip("dropdown has value 999", async ({ page }) => {
    await page.goto("/dropdown");
    const dropdown = page.locator('#dropdown');

    expect(dropdown).toHaveValue('999');
    await dropdown.selectOption('2');
});