# Session 5: Playwright Screenshots and Reports

**Day:** 82 of 90-Day QA Learning Plan  
**Date:** 06/12/2026  
**Time Spent:** 3 hours  
**Topic:** Playwright Screenshots and Reports

---

## 1. Learning Objectives

The goal of this session was to understand how Playwright captures test evidence and helps QA engineers investigate test execution.

By the end of the session, I practised how to:

- Capture screenshots during test execution.
- Configure automatic screenshots when tests fail.
- Generate and view HTML test reports.
- Use Playwright Trace Viewer.
- Inspect test actions, snapshots, and console messages.
- Understand the difference between a test failure and a browser console observation.

---

## 2. Capturing Screenshots

I added a screenshot command to the successful login test in `tests/saucedemo.spec.js`.

```javascript
await page.screenshot({
  path: "Evidence/saucedemo-products.png",
  fullPage: true,
});
```

This captures the Products page after a successful login.

**Evidence generated:**

`Evidence/saucedemo-products.png`

I confirmed that the screenshot file was created successfully.

---

## 3. Automatic Screenshots on Failure

I configured Playwright to capture screenshots automatically when a test fails.

In `playwright.config.js`:

```javascript
use: {
  trace: "on-first-retry",
  screenshot: "only-on-failure",
},
```

This configuration helps preserve evidence when a test fails.

I also learned that Playwright can store failure screenshots and other debugging information inside the generated `test-results/` directory.

---

## 4. HTML Test Reports

I used the HTML reporter configured in `playwright.config.js`:

```javascript
reporter: "html",
```

To open the report, I ran:

```powershell
npx playwright show-report
```

The report displayed:

- Test names
- Execution results
- Passed and failed test counts
- Test details
- Available attachments

The successful report showed two tests passing.

---

## 5. Exploring Playwright Trace Viewer

I temporarily changed the trace configuration to:

```javascript
trace: "on",
```

I ran the tests and opened the generated HTML report to inspect the trace.

The Trace Viewer helped me examine:

- Navigation actions
- Username and password input
- Login button interaction
- Assertions
- DOM snapshots
- Network information
- Console messages
- Screenshots and screencast frames

After completing the investigation, I restored the configuration to:

```javascript
trace: "on-first-retry",
```

This avoids collecting traces for every successful test during normal execution.

---

## 6. Trace Viewer Observations

During inspection, I noticed a red X marker around a navigation action.

However, the navigation action's details did not show a confirmed application error.

I also observed this console message:

```text
Permissions policy violation: unload is not allowed in this document.
```

The Login button action did not show a red X, and the post-login snapshot displayed the Products page.

**QA observation:**

The console message was recorded as an observation, not reported as a confirmed application defect. A console message alone does not establish that the application is malfunctioning.

This exercise helped me understand why QA engineers should investigate evidence before reporting a bug.

---

## 7. Test Execution Results

### Successful execution

Command:

```powershell
npx playwright test tests/saucedemo.spec.js --project=chromium
```

Result:

```text
2 passed (9.5s)
```

### Parallel execution investigation

A run using two workers experienced timeouts during navigation.

Playwright automatically generated failure screenshots and error-context files inside `test-results/`.

I subsequently ran the tests using one worker:

```powershell
npx playwright test tests/saucedemo.spec.js --project=chromium --workers=1
```

Result:

```text
2 passed (10.7s)
```

### Final execution after restoring configuration

Command:

```powershell
npx playwright test tests/saucedemo.spec.js --project=chromium --workers=1
```

Final result:

```text
2 passed (18.9s)
```

The final run completed successfully after restoring the trace configuration.

---

## 8. Key Lessons Learned

1. Playwright can capture screenshots during test execution.
2. `fullPage: true` captures the full page rather than only the visible viewport.
3. `screenshot: "only-on-failure"` automatically captures screenshots when tests fail.
4. HTML reports provide a convenient way to review test execution results.
5. Trace Viewer helps investigate what happened during a test.
6. DOM snapshots help confirm what the page looked like at particular stages.
7. Console messages should be investigated before being classified as defects.
8. A failed test does not automatically mean the application has a bug.
9. QA engineers should use evidence to support their findings.
10. Configuration should be restored after temporary debugging experiments.

---

## 9. Evidence and Files

| Evidence | Location |
|---|---|
| Successful Products page screenshot | `Evidence/saucedemo-products.png` |
| Automatic failure screenshots | Generated under `test-results/` |
| HTML test report | Generated by Playwright |
| Trace Viewer data | Available through the generated test report |

Note: `test-results/` contains generated test output and is not intended to replace the permanent evidence folder.

---

## 10. Session Summary

In this session, I practised screenshot capture, automatic failure screenshots, HTML reporting, and Trace Viewer.

I also investigated a navigation marker and a browser console message without incorrectly classifying either as an application defect.

**Final test result: 2 passed, 0 failed.**

**Git commit status:** Not yet committed.

---

## 11. Next Session

**Session 6: Automating Login**

The next session will focus on improving and organising the SauceDemo login automation, including valid and invalid login scenarios and meaningful assertions.