# Day 81 — Playwright Test Execution Practice

## Project Overview

This project documents practical exercises completed while learning Playwright test execution and debugging.

The exercises were performed using the existing SauceDemo automation project.

**Application tested:** https://www.saucedemo.com/

**Automation framework:** Playwright

**Test directory:** `Playwright-Automation/tests/`

---

## 1. Test Suite Structure

The project contained two test files:

```text
tests/
├── example.spec.js
└── saucedemo.spec.js
```

The discovered test scenarios were:

| Test file         | Test scenario     |
| ----------------- | ----------------- |
| example.spec.js   | has title         |
| example.spec.js   | get started link  |
| saucedemo.spec.js | login page loads  |
| saucedemo.spec.js | valid login works |

The Playwright configuration included three browser projects:

- Chromium
- Firefox
- WebKit

This resulted in 12 test executions across the two files.

---

## 2. Test Execution Exercises

### Exercise 1 — Run the complete test suite

Command:

```powershell
npx playwright test
```

Result:

```text
Running 12 tests using 2 workers
12 passed (39.2s)
```

Outcome: Passed.

### Exercise 2 — Run in headed mode

Command:

```powershell
npx playwright test --headed
```

Result:

```text
Running 12 tests using 2 workers
12 passed (46.6s)
```

Outcome: Passed.

Observation: Browser windows opened, allowing visual observation of test execution.

### Exercise 3 — List discovered tests

Command:

```powershell
npx playwright test --list
```

Result: 12 test executions discovered across two files and three browser projects.

Outcome: Successfully listed without executing the tests.

### Exercise 4 — Filter by test title

Command:

```powershell
npx playwright test --grep "valid login works"
```

Result:

```text
Running 3 tests using 2 workers
3 passed (13.1s)
```

Outcome: Passed.

Observation: The matching login test ran once in each configured browser.

### Exercise 5 — Run a specific test file

Command:

```powershell
npx playwright test tests/saucedemo.spec.js
```

Result:

```text
Running 6 tests using 2 workers
6 passed (32.2s)
```

Outcome: Passed.

### Exercise 6 — Browser-specific execution

The SauceDemo test file was executed separately in each browser.

| Browser  | Tests passed |
| -------- | -----------: |
| Chromium |            2 |
| Firefox  |            2 |
| WebKit   |            2 |
| Total    |            6 |

All browser-specific executions passed.

---

## 3. Debugging Practice

### Playwright Inspector

Debugging was initiated using:

```powershell
$env:PWDEBUG="1"
npx playwright test tests/saucedemo.spec.js --project=chromium
```

The Playwright Inspector opened successfully.

The browser initially displayed no page because execution was paused before navigation continued. After resuming execution, the browser navigated to SauceDemo.

### Using page.pause()

The following statement was temporarily added after the login action:

```javascript
await page.pause();
```

This paused the test on the Products page.

### Locator inspection

Using the Inspector's Pick locator feature, the Products heading generated:

```javascript
locator('[data-test="title"]');
```

This demonstrated how Playwright Inspector can help identify and inspect page elements.

After the exercise, the temporary debugging statement was removed.

---

## 4. Final Verification

The complete test suite was executed again after removing the debugging pause.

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

---

## 5. Skills Practised

Through this project, I practised:

1. Running complete Playwright test suites.
2. Executing tests in headed mode.
3. Listing discovered test cases.
4. Filtering tests by title.
5. Running tests from a specific file.
6. Selecting Chromium, Firefox, and WebKit.
7. Using Playwright Inspector.
8. Pausing execution with `page.pause()`.
9. Inspecting page elements and generated locators.
10. Verifying that the test suite still passes after debugging.

---

## 6. Project Conclusion

Day 81 improved my understanding of Playwright test execution and debugging.

I can now select tests by file, title, and browser project, observe headed execution, and use Playwright Inspector to investigate test behaviour.

The final execution confirmed that all 12 tests passed successfully across the configured browser projects.
