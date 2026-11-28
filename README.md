# Project Description 

Practiced testing using playwright/typescript. Tested a website's login/logout functionality aswell as a dynamic loading page demonstrating an understanding of how playwright will wait for certain conditions without using any sleep method.


# Instructions to Run

npm install
npx playwright install chromium
npx playwright test

# Playwright vs Selenium

| Concept | Selenium / JUnit | Playwright |
|---|---|---|
| Locators | `driver.findElement(By.id("username"))`, `By.cssSelector()`, `By.xpath()` | `page.locator("#username")`, `page.getByRole()`, `page.getByText()` |
| Waits | Explicit waits using `WebDriverWait` and `ExpectedConditions`; implicit waits also available | Built-in auto-waiting for actions; assertions automatically retry |
| Assertions | JUnit: `assertEquals()`, `assertTrue()`, `assertFalse()` | `await expect(locator).toBeVisible()`, `toHaveText()`, `toBeEnabled()` |
| Lifecycle | JUnit `@BeforeEach`, `@AfterEach`, `@BeforeAll`, `@AfterAll`; manually initialize and quit WebDriver | Playwright `test.beforeEach()`, `test.afterEach()`, `test.beforeAll()`, `test.afterAll()`; browser/page fixtures automatically managed |
|