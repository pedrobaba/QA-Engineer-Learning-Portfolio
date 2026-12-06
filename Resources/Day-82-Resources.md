# Day 82 — Playwright Screenshots and Reports Resources

## 1. Official Playwright Documentation

| Resource           | Purpose                                     | Link                                           |
| ------------------ | ------------------------------------------- | ---------------------------------------------- |
| Screenshots        | Learn how to capture webpage screenshots    | https://playwright.dev/docs/screenshots        |
| Test Reporters     | Understand HTML and other test reporters    | https://playwright.dev/docs/test-reporters     |
| Trace Viewer       | Inspect recorded test execution             | https://playwright.dev/docs/trace-viewer       |
| Test Configuration | Understand Playwright configuration options | https://playwright.dev/docs/test-configuration |
| Test Assertions    | Review Playwright's assertion methods       | https://playwright.dev/docs/test-assertions    |

## 2. Important Commands

### Run SauceDemo tests

```powershell
npx playwright test tests/saucedemo.spec.js --project=chromium
```

### Run tests using one worker

```powershell
npx playwright test tests/saucedemo.spec.js --project=chromium --workers=1
```

### Open HTML report

```powershell
npx playwright show-report
```

## 3. Important Code Examples

### Capture a full-page screenshot

```javascript
await page.screenshot({
  path: "Evidence/saucedemo-products.png",
  fullPage: true,
});
```

### Capture screenshots automatically when tests fail

```javascript
use: {
  screenshot: 'only-on-failure',
},
```

### Configure trace collection

```javascript
use: {
  trace: 'on-first-retry',
},
```

## 4. Important Concepts

| Concept                      | Description                                      |
| ---------------------------- | ------------------------------------------------ |
| Screenshot                   | A visual capture of a webpage                    |
| HTML Reporter                | Displays test execution results in a browser     |
| Trace Viewer                 | Allows investigation of recorded test execution  |
| Page Snapshot                | Shows the page's state during a recorded action  |
| Test Attachment              | Evidence associated with a test                  |
| Console Message              | A browser message that may require investigation |
| Automatic Failure Screenshot | A screenshot captured when a test fails          |

## 5. Portfolio Application

These resources support the practical work documented in:

- `Notes/Day-82-Playwright-Screenshots-and-Reports.md`
- `Learning-Journal/Day-82.md`
- `Projects/Day-82-Playwright-Screenshots-and-Reports-Practice.md`

The practical project uses SauceDemo to demonstrate screenshot capture, automatic failure screenshots, HTML reporting, and Trace Viewer investigation.
