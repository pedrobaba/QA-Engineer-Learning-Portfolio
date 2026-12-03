# Day 81 — Playwright Test Execution

## Overview

Day 81 focused on learning how to execute, filter, control, and debug Playwright tests.

The practical exercises used the existing Playwright automation project and SauceDemo test scenarios.

The main objective was to understand how QA engineers run tests under different conditions and interpret execution results.

---

## 1. Running All Tests

Command:

```powershell
npx playwright test
```

Runs all tests discovered by Playwright using the configured browser projects.

Day 81 result:

```text
Running 12 tests using 2 workers
12 passed
```

## 2. Running Tests in Headed Mode

Command:

```powershell
npx playwright test --headed
```

Headed mode displays the browser while tests execute.

This helps testers observe browser interactions, navigation, and application behaviour.

## 3. Listing Tests Without Executing Them

Command:

```powershell
npx playwright test --list
```

This displays discovered test cases without running them.

Our project contained:

- `example.spec.js`
  - has title
  - get started link
- `saucedemo.spec.js`
  - login page loads
  - valid login works

The tests were configured to run in Chromium, Firefox, and WebKit.

Total: 2 test scenarios × 3 browsers × 2 files = 12 test executions.

## 4. Running Tests by Title

Command:

```powershell
npx playwright test --grep "valid login works"
```

The `--grep` option filters tests by their title.

Result:

```text
Running 3 tests using 2 workers
3 passed
```

The matching login test ran in all three configured browsers.

## 5. Running a Specific Test File

Command:

```powershell
npx playwright test tests/saucedemo.spec.js
```

This executes tests in the specified file.

Result:

```text
Running 6 tests using 2 workers
6 passed
```

## 6. Running Tests in a Specific Browser

Playwright allows tests to be executed in a selected browser project.

### Chromium

```powershell
npx playwright test tests/saucedemo.spec.js --project=chromium
```

Result: 2 passed.

### Firefox

```powershell
npx playwright test tests/saucedemo.spec.js --project=firefox
```

Result: 2 passed.

### WebKit

```powershell
npx playwright test tests/saucedemo.spec.js --project=webkit
```

Result: 2 passed.

This exercise demonstrated cross-browser test execution.

## 7. Playwright Debugging

Debug command:

```powershell
$env:PWDEBUG="1"
npx playwright test tests/saucedemo.spec.js --project=chromium
```

The `PWDEBUG` environment variable enables Playwright debugging mode.

The Playwright Inspector provides tools for examining and controlling test execution.

Important Inspector controls:

- Resume: continues test execution.
- Step over: executes the next step.
- Pick locator: helps identify elements and generate locators.

After debugging, the environment variable can be removed in PowerShell:

```powershell
Remove-Item Env:PWDEBUG
```

## 8. Pausing Test Execution

Playwright provides:

```javascript
await page.pause();
```

This pauses execution at a specific point and opens the Inspector.

During practice, this command was added immediately after the login action:

```javascript
await page.getByRole("button", { name: "Login" }).click();

await page.pause();

await expect(page).toHaveURL(/inventory/);
```

The browser paused on the SauceDemo Products page.

After inspection, `page.pause()` was removed and the full test suite was executed again.

## 9. Inspecting Locators

Using the Inspector's Pick locator feature, the Products heading generated this locator:

```javascript
locator('[data-test="title"]')
```

This is a CSS attribute selector that targets an element with the attribute `data-test="title"`.

## 10. Final Test Execution

After removing the debugging pause, the complete test suite was executed:

```powershell
npx playwright test
```

Final result:

```text
Running 12 tests using 2 workers
12 passed (42.1s)
```

No test failures were reported.

---

## Key Takeaways

1. `npx playwright test` executes the complete test suite.
2. Headed mode displays browser activity.
3. `--list` displays discovered tests without executing them.
4. `--grep` filters tests by title.
5. A test file path limits execution to that file.
6. `--project` selects a configured browser.
7. Playwright supports Chromium, Firefox, and WebKit.
8. Playwright Inspector helps investigate test execution.
9. `page.pause()` allows inspection at a specific point.
10. Debugging code should be removed when it is no longer needed for normal test execution.