# Day 78 — Playwright Automation Setup

## Project Information

| Field | Details |
|---|---|
| Project Name | Playwright Automation Setup |
| Application | Playwright Website and SauceDemo |
| Project Type | Browser Automation Testing |
| Testing Framework | Playwright Test |
| Programming Language | JavaScript |
| Project Phase | Initial Automation Setup |
| Status | Initial setup and test scripts created |
| Learning Roadmap | Day 78 |

## 1. Project Overview

This project focuses on establishing a browser automation testing environment using Playwright.

The objective is to understand the structure of a Playwright project, configure the test runner, create introductory automated tests, and establish a foundation for future automation of the SauceDemo application.

The project builds on the manual QA testing experience developed during the earlier stages of the QA Engineering roadmap.

## 2. Project Objectives

- Set up Playwright Test in a JavaScript project.
- Understand the purpose of Playwright configuration.
- Organise automated tests inside a dedicated test directory.
- Create introductory browser automation tests.
- Verify the Playwright website title and navigation.
- Automate basic SauceDemo login checks.
- Understand browser projects and test reporting.
- Review the existing GitHub Actions workflow.

## 3. Tools and Technologies

| Tool | Purpose |
|---|---|
| Playwright Test | Browser automation and test execution |
| JavaScript | Test scripting |
| Node.js | JavaScript runtime |
| npm | Dependency management |
| Visual Studio Code | Code editing |
| Chrome / Chromium | Browser automation environment |
| SauceDemo | Application under test |
| Git and GitHub | Version control and project hosting |
| GitHub Actions | Continuous integration workflow |

## 4. Project Structure

```text
Playwright-Automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── notes/
│   └── session-1.md
│
├── tests/
│   ├── example.spec.js
│   └── saucedemo.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## 5. Test Coverage

The project currently contains four introductory automated tests across two test files.

### A. Playwright Website Tests

File: `tests/example.spec.js`

| Test | Description | Expected Result |
|---|---|---|
| PW-001 | Verify Playwright website title | Page title contains Playwright |
| PW-002 | Verify Get Started navigation | Installation heading is visible |

### B. SauceDemo Tests

File: `tests/saucedemo.spec.js`

| Test | Description | Expected Result |
|---|---|---|
| SD-001 | Verify login page loads | Page title is Swag Labs |
| SD-002 | Verify valid login | User is redirected to the inventory page |

## 6. Test Implementation

### Playwright Website Test

```javascript
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  await expect(page).toHaveTitle(/Playwright/);
});
```

This test navigates to the Playwright website and checks that the page title contains the expected text.

### SauceDemo Login Test

```javascript
const { test, expect } = require("@playwright/test");

test("valid login works", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");
  await expect(page).toHaveURL(/inventory/);
});
```

This test verifies that a user can enter valid credentials and reach the inventory page.

## 7. Playwright Configuration

The project uses `playwright.config.js` to define:

- Test directory.
- Parallel test execution.
- CI-specific retry behaviour.
- HTML reporting.
- Trace collection on the first retry.
- Chromium browser project.
- Firefox browser project.
- WebKit browser project.

The configuration establishes the intended browser test environments.

The presence of these browser projects does not by itself establish that all three browsers have been tested successfully.

## 8. Continuous Integration

The project includes a GitHub Actions workflow:

`.github/workflows/playwright.yml`

The workflow is configured to:

1. Run on pushes and pull requests targeting `main` or `master`.
2. Use an Ubuntu runner.
3. Set up Node.js.
4. Install project dependencies using `npm ci`.
5. Install Playwright browsers and system dependencies.
6. Execute the Playwright test suite.
7. Upload the HTML test report as an artifact.

This provides the foundation for automated test execution in a CI environment.

Actual workflow success should be confirmed from the GitHub Actions run history.

## 9. Test Execution and Results

The existing Session 1 notes record that both the example tests and SauceDemo tests passed.

The notes also record that the GitHub push was completed.

However, the Session 1 checklist still contains unchecked items. These records should be reconciled with the actual execution history before treating every setup and reporting activity as independently verified.

No additional browser-specific execution results are claimed in this document.

## 10. Current Project Limitations

The project is at an introductory stage.

The current tests cover basic page title verification, navigation, and successful login.

The following areas have not yet been documented as completed automation work:

- Detailed locator strategies.
- Additional positive and negative login scenarios.
- Reusable test data.
- Page Object Model.
- Checkout automation.
- Screenshot and trace analysis.
- Expanded test reporting.
- Verified cross-browser execution.

These areas can be developed progressively during the remaining automation learning sessions.

## 11. Future Improvements

Planned automation targets include:

- Login validation.
- Product inventory.
- Product sorting.
- Shopping cart operations.
- Checkout validation.
- Order completion.
- Logout functionality.

The existing manual SauceDemo test cases can provide a foundation for selecting further automation scenarios.

## 12. Project Status

**Day 78 — Initial Playwright setup and introductory automated test scripts documented.**

The project provides a starting point for developing practical browser automation skills.

Future sessions will expand the test coverage and improve the quality, maintainability and reporting of the automation suite.

**Testing integrity statement:** This document describes the existing project structure, configuration and test scripts. It does not claim that unimplemented scenarios or all configured browser projects have been successfully tested.
