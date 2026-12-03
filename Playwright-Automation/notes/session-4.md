# Session 4: Playwright Test Execution and Debugging

**Date:** 03/12/2026  
**Week / Session:** Week 1 / Session 4 of 12  
**Time spent:** Not recorded  
**Goal:** Practise running Playwright tests in different ways, selecting browser projects, and using Playwright Inspector to investigate test behaviour.

---

## 1. Checklist

- [x] Run all Playwright tests using `npx playwright test`
- [x] Run tests with a visible browser using `--headed`
- [x] List discovered tests using `--list`
- [x] Run tests matching a title using `--grep`
- [x] Run a specific test file
- [x] Run tests in Chromium, Firefox, and WebKit
- [x] Enable debugging with `PWDEBUG`
- [x] Open and use Playwright Inspector
- [x] Practise Resume, Step over, and Pick locator
- [x] Use `page.pause()` to pause test execution
- [x] Remove the debugging pause after practice
- [x] Confirm the full test suite passes after debugging

## 2. Key Ideas (Like I'm 8)

| Word | Meaning |
|---|---|
| Test Execution | Running automated tests to check whether they work |
| Headed Mode | Running tests while watching the browser |
| Headless Mode | Running tests without displaying the browser |
| Test Discovery | Finding the tests Playwright can execute |
| Grep | Running tests whose titles match specified text |
| Browser Project | Running tests in a selected browser |
| Playwright Inspector | A tool for examining and debugging tests |
| PWDEBUG | An environment variable used to enable Playwright debugging |
| page.pause() | A command that pauses the test at a specific point |
| Pick Locator | A tool for identifying elements on a webpage |

## 3. Commands I Used

Run all tests:

```powershell
npx playwright test
```

Run tests with a visible browser:

```powershell
npx playwright test --headed
```

List discovered tests:

```powershell
npx playwright test --list
```

Run tests matching a title:

```powershell
npx playwright test --grep "valid login works"
```

Run a specific test file:

```powershell
npx playwright test tests/saucedemo.spec.js
```

Run tests in a selected browser:

```powershell
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Enable Playwright debugging:

```powershell
$env:PWDEBUG="1"
npx playwright test tests/saucedemo.spec.js --project=chromium
```

Remove the debugging environment variable:

```powershell
Remove-Item Env:PWDEBUG
```

## 4. Debugging Examples I Practised

Pause test execution inside a test:

```javascript
await page.pause();
```

Use the Pick locator tool in Playwright Inspector to identify an element.

The locator generated for the SauceDemo Products heading was:

```javascript
locator('[data-test="title"]')
```

This is a CSS attribute selector that targets an element with the attribute `data-test="title"`.

I also practised these Inspector controls:

- **Resume:** Continue the paused test.
- **Step over:** Execute the next step and inspect what happens.
- **Pick locator:** Select a webpage element and inspect its locator.

After practising, I removed `page.pause()` so the test could run normally.

## 5. Practical Work and Challenge

During this session, I practised running the existing Playwright project in different ways.

The project contained two test files:

- `example.spec.js`
- `saucedemo.spec.js`

The tests were configured to run across three browser projects:

- Chromium
- Firefox
- WebKit

Playwright discovered 12 test executions across the two files and three browser projects.

I also used Playwright Inspector to pause execution on the SauceDemo Products page and identify the Products heading locator.

## 6. Test Execution Result

| Test Activity | Result |
|---|---|
| Full test suite — final run | 12 passed |
| Full suite in headed mode | 12 passed |
| Test discovery with `--list` | 12 tests found |
| Grep: `valid login works` | 3 passed |
| SauceDemo test file | 6 passed |
| Chromium project — SauceDemo | 2 passed |
| Firefox project — SauceDemo | 2 passed |
| WebKit project — SauceDemo | 2 passed |

**Final full-suite result:** 12 passed, 0 failed (42.1 seconds).

## 7. Result

By the end of this session, I practised:

1. Running the complete Playwright test suite.
2. Running tests in headed mode.
3. Listing and filtering tests.
4. Selecting individual browser projects.
5. Using Playwright Inspector to examine test execution.
6. Pausing and resuming test execution.
7. Identifying a webpage element using Pick locator.
8. Removing debugging code before normal test execution.

**Evidence saved:**

- `Evidence/Day-81-evidence.png`
- `Evidence/saucedemo-6-tests-passed.png`

**Git commit status:** Not yet committed.

## 8. Next Session

**Session 5: Screenshots and Playwright Reports**

Topics to practise:

- Taking screenshots with Playwright
- Capturing screenshots after a test failure
- Understanding the HTML test report
- Reviewing test execution evidence
- Organising automation test evidence