# Day 82 — Playwright Screenshots and Reports

**Date:** 06/12/2026  
**Goal:** Learn how to capture screenshots, configure automatic failure screenshots, generate HTML reports, and inspect automated test execution using Playwright Trace Viewer.

---

## 1. Learning Objectives

- Capture screenshots using Playwright
- Save screenshots in the project's Evidence folder
- Configure automatic screenshots when tests fail
- Generate and inspect HTML test reports
- Understand Playwright Trace Viewer
- Examine test actions, page snapshots, and console messages
- Understand how test evidence supports QA investigation

## 2. Manual Screenshot Capture

Playwright provides `page.screenshot()` to capture a webpage during test execution.

Example:

```javascript
await page.screenshot({
  path: "Evidence/saucedemo-products.png",
  fullPage: true,
});
```

**Practical work:** Added this screenshot command after the assertions in the SauceDemo valid login test.

**Result:** Screenshot successfully created in the Evidence folder.

## 3. Automatic Screenshots on Failure

Playwright can capture screenshots automatically when tests fail.

Configuration:

```javascript
use: {
  trace: 'on-first-retry',
  screenshot: 'only-on-failure',
},
```

Screenshot options:

| Setting           | Meaning                      |
| ----------------- | ---------------------------- |
| `off`             | No automatic screenshots     |
| `on`              | Screenshot for every test    |
| `only-on-failure` | Screenshot when a test fails |

**Practical work:** Changed the screenshot setting to `only-on-failure` and observed Playwright capture screenshots for two tests that timed out.

The failure screenshots were saved under:

```text
test-results/
```

The two failures occurred while navigating to SauceDemo and waiting for the page's `load` event.

A subsequent run using one worker passed both tests. The original timeout was therefore not confirmed as an application defect.

## 4. HTML Test Reports

The project already had the HTML reporter configured:

```javascript
reporter: 'html',
```

To open the report:

```powershell
npx playwright show-report
```

The report displayed the two SauceDemo test entries:

- `login page loads`
- `valid login works`

The report showed two passed tests and allowed access to test details and attachments.

## 5. Playwright Trace Viewer

Trace Viewer provides a detailed record of automated test execution.

It helps QA engineers investigate:

- Test actions
- Page snapshots
- Screenshots
- Network activity
- Console messages
- Errors and execution details

The trace was opened through the Trace button in the HTML report.

### Actions inspected

The valid login trace contained the following sequence:

1. Navigate to SauceDemo.
2. Fill the username field.
3. Fill the password field.
4. Click the Login button.
5. Verify the inventory URL.
6. Verify that the Products heading is visible.
7. Verify the Products heading text.
8. Verify that the Login button is no longer visible.
9. Capture the full-page screenshot.

### Trace investigation

During inspection:

- The Navigate action displayed a red X marker, but its details panel showed no error.
- The Console displayed: `Permissions policy violation: unload is not allowed in this document.`
- The Login action had no red X.
- The Products page snapshot showed the Products heading.

The console message was recorded as an observation, not treated as a confirmed application defect.

## 6. Final Configuration

For normal project execution, the screenshot setting was retained:

```javascript
screenshot: 'only-on-failure',
```

The trace setting was restored to:

```javascript
trace: 'on-first-retry',
```

This keeps trace collection selective while preserving automatic screenshots for failed tests.

## 7. Final Test Execution Result

Command:

```powershell
npx playwright test tests/saucedemo.spec.js --project=chromium --workers=1
```

Final result:

```text
Running 2 tests using 1 worker
2 passed (18.9s)
```

| Metric         |       Result |
| -------------- | -----------: |
| Tests executed |            2 |
| Passed         |            2 |
| Failed         |            0 |
| Browser        |     Chromium |
| Workers        |            1 |
| Duration       | 18.9 seconds |

## 8. Key Takeaways

1. `page.screenshot()` captures webpage evidence during test execution.
2. `screenshot: 'only-on-failure'` automatically captures screenshots when tests fail.
3. Playwright HTML reports help QA engineers review test results.
4. Trace Viewer provides detailed execution evidence.
5. Page snapshots help verify what the browser displayed at a particular action.
6. Console messages should be investigated rather than automatically classified as application defects.
7. A failed test must be investigated against its expected behaviour and actual evidence.
8. Test evidence makes defect investigation more reproducible.

## 9. Evidence and Project Files

- `Playwright-Automation/Evidence/saucedemo-products.png`
- `Playwright-Automation/Evidence/Day-81-evidence.png`
- `test-results/` — generated failure screenshots and test output
- Uploaded Trace Viewer ZIP — execution trace reviewed during practice

## 10. Next Learning Day

**Day 83 — Automating Login**

The next exercise will focus on building and improving a reusable automated login test.
