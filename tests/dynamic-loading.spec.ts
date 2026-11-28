import {test, expect} from "@playwright/test";

test('dynamic loading will wait for updated text without sleep', async ({ page }) =>
{
    await page.goto("/dynamic_loading/1");
    await page.getByRole("button", { name: "Start" }).click();

    await expect(page.getByText("Hello World!")).toBeVisible({ timeout: 10000 });
});