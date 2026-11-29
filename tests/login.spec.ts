import { test, expect, type Page } from "@playwright/test";

async function login(
    page: Page,
    username: string,
    password: string
): Promise<void> {
    await page.getByLabel("Username").fill(username);
    await page.getByLabel("Password").fill(password);

    await page.getByRole("button", { name: "Login" }).click();
}


test.beforeEach('setup', async ({ page }) =>
{
    await page.goto("/login");
});



test("successful login", async ({ page }) =>
{

    await login(page, "tomsmith", "SuperSecretPassword!" );

    await expect(page).toHaveURL(/secure/);

    await expect(page.locator("#flash")).toContainText("You logged into a secure area!");

});


test("failed login", async ({ page }) =>
{

    await login(page, "tomsmith", "meow");

    await expect(page).toHaveURL(/login/);

    await expect(page.locator("#flash")).toContainText("Your password is invalid!");

});

test('dropdown option 2 is selectable', async ({page}) => {
    await page.goto("/dropdown");

    const dropdown = page.locator('#dropdown');
    await dropdown.selectOption('2');

    await expect(dropdown).toHaveValue('2');
});
