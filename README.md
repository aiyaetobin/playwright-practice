# Playwright Test Project

## Project Description

This project is practice in end-to-end and API testing with Playwright and TypeScript. It covers:

- **Login/logout:** tests a website's login and logout functionality.
- **Dynamic loading:** tests a page that loads content dynamically. This shows how Playwright waits for conditions to be met without using any `sleep` method.

## Instructions to Run

```bash
npm install
npx playwright install chromium
npx playwright test
```

## Playwright vs Selenium

| Concept | Selenium / JUnit | Playwright |
|---|---|---|
| Locators | `driver.findElement(By.id("username"))`, `By.cssSelector()`, `By.xpath()` | `page.locator("#username")`, `page.getByRole()`, `page.getByText()` |
| Waits | Explicit waits using `WebDriverWait` and `ExpectedConditions`; implicit waits also available | Built-in auto-waiting for actions; assertions automatically retry |
| Assertions | JUnit: `assertEquals()`, `assertTrue()`, `assertFalse()` | `await expect(locator).toBeVisible()`, `toHaveText()`, `toBeEnabled()` |
| Lifecycle | JUnit `@BeforeEach`, `@AfterEach`, `@BeforeAll`, `@AfterAll`; manually initialize and quit WebDriver | Playwright `test.beforeEach()`, `test.afterEach()`, `test.beforeAll()`, `test.afterAll()`; browser/page fixtures automatically managed |

## API Tests

### Tests Covered

- **Existing user:** requesting a real user returns status `200`, and the `id`, `name`, `email` and `address` values are verified.
- **Nonexistent user:** requesting a user that does not exist returns status `404`.

### API Used

[JSONPlaceholder](https://jsonplaceholder.typicode.com/users/): `https://jsonplaceholder.typicode.com/users/`

### How to Run

```bash
npx playwright test tests/api.spec.ts
```
