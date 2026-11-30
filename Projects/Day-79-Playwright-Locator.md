# Day 79 — Playwright Locator Practice: SauceDemo Login

## 1. Project Overview

Day 79 focused on practising Playwright locators using the SauceDemo login page.

The objective was to understand how Playwright identifies webpage elements and interacts with them during automated testing.

This exercise extended the existing Playwright automation project in my QA portfolio.

## 2. Project Objectives

- Practise different Playwright locator methods.
- Identify username and password input fields.
- Locate and interact with login buttons.
- Understand CSS ID selectors.
- Investigate locator failures.
- Execute automated tests and review the HTML report.

## 3. Technology Stack

- JavaScript
- Playwright Test
- Node.js
- npm
- Visual Studio Code
- Google Chrome
- PowerShell

## 4. Locator Methods Practised

### CSS ID Locator

```javascript
await page.locator("#user-name").fill("standard_user");
```

### Role-Based Locator

```javascript
await page.getByRole("button", { name: "Login" }).click();
```

### Placeholder Locator

```javascript
await page.getByPlaceholder("Enter your email").fill("test@gmail.com");
```

### Text Locator

```javascript
page.getByText("Payment successful");
```

### Test ID Locator

```javascript
await page.getByTestId("add-to-cart").click();
```

## 5. Practical Implementation

The existing SauceDemo login test initially used CSS selectors.

During the exercise, I attempted to use placeholder-based locators and a role-based locator:

```javascript
await page.getByPlaceholder("Username").fill("standard_user");
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.getByRole("button", { name: "Login" }).click();
```

The test failed because Playwright could not locate the username input using the specified placeholder.

### Error Encountered

```text
Test timeout of 30000ms exceeded.

Error: locator.fill: Test timeout of 30000ms exceeded.

Call log:
- waiting for getByPlaceholder('Username')
```

### Resolution

I investigated the error and returned to the verified CSS ID selectors already used in the project:

```javascript
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("secret_sauce");
await page.locator("#login-button").click();
```

This resolved the locator failure.

## 6. Test Execution

Command used:

```powershell
npx playwright test tests/saucedemo.spec.js
```

### Final Execution Result

```text
Running 6 tests using 2 workers

6 passed (27.3s)
```

**Result:** All six tests passed.

The Playwright HTML report was also opened successfully using:

```powershell
npx playwright show-report
```

## 7. Project Structure

The Day 79 work was performed within the existing Playwright project:

```text
Playwright-Automation/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── notes/
│   └── session-1.md
├── tests/
│   ├── example.spec.js
│   └── saucedemo.spec.js
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

No separate automation project was created for Day 79.

## 8. QA Skills Demonstrated

Through this exercise, I practised:

- Identifying webpage elements using different locator strategies.
- Entering text into form fields.
- Clicking webpage buttons.
- Understanding accessible roles and names.
- Investigating locator timeout errors.
- Comparing expected locator behaviour with actual webpage behaviour.
- Running automated tests.
- Reviewing Playwright execution reports.

## 9. Evidence

Recommended evidence to retain:

- Screenshot of the six passing tests in the terminal.
- Screenshot of the Playwright HTML report showing the passing results.

Evidence location:

```text
Playwright-Automation/
└── evidence/
    └── Day-79/
        └── saucedemo-6-tests-passed.png
```

The screenshot should only be marked as saved after it has actually been captured and added to the repository.

## 10. Limitations and Future Improvements

- Practise more locator strategies on different application pages.
- Explore locator chaining and filtering.
- Learn how to handle elements with duplicate text.
- Use assertions to verify application behaviour.
- Improve automated test coverage.

## 11. Conclusion

Day 79 improved my understanding of Playwright locators and how they are used in browser automation.

I successfully practised five locator methods, investigated a real locator timeout, corrected the test, and achieved a final result of six passing tests.

The next learning objective is **Day 80 — Playwright Assertions**, where I will learn how to verify that application behaviour matches expected results.
