# Day 81 — Learning Journal

**Date:** 3 December 2026  
**Week:** 1  
**Session:** 4 of 12  
**Topic:** Playwright Test Execution

## Today's Learning Goal

Today's goal was to understand how to execute Playwright tests in different ways, select specific tests and browsers, and use debugging tools to investigate test behaviour.

## What I Learned

Today, I learned how to:

- Execute the complete Playwright test suite.
- Run tests in headed mode.
- List discovered tests without executing them.
- Filter tests using `--grep`.
- Execute tests from a specific test file.
- Select individual browser projects.
- Use Playwright Inspector for debugging.
- Pause execution with `page.pause()`.
- Inspect page elements and generated locators.

## Practical Exercises

### 1. Full Test Execution

Command:

```powershell
npx playwright test
```

Result: 12 tests passed.

### 2. Headed Mode

Command:

```powershell
npx playwright test --headed
```

Result: 12 tests passed.

I observed the browsers opening and executing the tests.

### 3. Listing Tests

Command:

```powershell
npx playwright test --list
```

I identified 12 test executions across two test files and three browser projects.

### 4. Filtering by Test Title

Command:

```powershell
npx playwright test --grep "valid login works"
```

Result: 3 tests passed.

### 5. Running a Specific Test File

Command:

```powershell
npx playwright test tests/saucedemo.spec.js
```

Result: 6 tests passed.

### 6. Browser-Specific Execution

I executed the SauceDemo test file separately in:

- Chromium: 2 passed.
- Firefox: 2 passed.
- WebKit: 2 passed.

### 7. Debugging Practice

I opened Playwright Inspector using:

```powershell
$env:PWDEBUG="1"
npx playwright test tests/saucedemo.spec.js --project=chromium
```

I observed the browser navigation and used the Inspector's Pick locator feature.

The generated locator for the Products heading was:

```javascript
locator('[data-test="title"]');
```

### 8. Using page.pause()

I added:

```javascript
await page.pause();
```

after the login action.

The browser successfully paused on the Products page, allowing me to inspect the application before continuing execution.

I removed the debugging pause after the exercise.

## Final Verification

Command:

```powershell
npx playwright test
```

Final result:

```text
Running 12 tests using 2 workers
12 passed (42.1s)
```

**Final outcome:** All 12 tests passed.

## Challenges and Observations

- I observed how Playwright distributes test execution across two workers.
- I learned that selecting a specific browser reduces the number of test executions.
- I observed that the browser closes automatically when a test finishes.
- I learned how to pause execution to inspect the application.
- I practised identifying a CSS attribute locator using Playwright Inspector.

## Personal Reflection

Today's session helped me understand that test execution is more than simply running a command. A QA engineer should know how to select the right tests, isolate browser-specific behaviour, observe execution, and investigate unexpected results.

I also gained practical experience using Playwright Inspector and `page.pause()`.

## Next Learning Session

**Day 82 — Screenshots and Playwright Reports**

My next goal is to learn how to capture screenshots, generate reports, and use test evidence to investigate and communicate test results.
