# Day 78 — Playwright Setup

## Overview

Day 78 focused on setting up Playwright for browser automation and creating the first automated browser tests.

The objective was to move from understanding automation testing concepts to working with an actual automation project using JavaScript and Playwright Test.

Playwright was selected as the browser automation framework for the practical automation phase of my QA Engineering learning journey.

---

## 1. What Is Playwright?

Playwright is an open-source browser automation framework used to test web applications.

It supports browser automation across:

- Chromium
- Firefox
- WebKit

Playwright allows QA Engineers to automate browser interactions, verify application behaviour, and execute repeatable tests.

Official documentation: https://playwright.dev/

---

## 2. Development Environment

The following tools and technologies were used during the setup:

| Tool | Version / Details |
|---|---|
| Operating System | Windows 10 Pro, 64-bit |
| Code Editor | Visual Studio Code |
| Runtime | Node.js v24.14.0 |
| Package Manager | npm 11.9.0 |
| Version Control | Git |
| Automation Framework | Playwright Test |
| Playwright Version | 1.65.1 |
| Programming Language | JavaScript |

### Important Environment Consideration

The setup was performed on Windows 10 using the existing Google Chrome installation.

The current Playwright documentation lists newer Windows versions among its supported native Windows environments. Therefore, this practical setup should not be interpreted as confirmation that Windows 10 is officially supported for every Playwright configuration.

---

## 3. Creating the Playwright Project

The project was organised into a dedicated folder named:

`Playwright-Automation`

The project uses npm to manage dependencies.

The Playwright Test package is included as a development dependency.

### Package Installation

```bash
npm install -D @playwright/test
```

### Verify Installation

```bash
npx playwright --version
```

The installed version was:

```text
Version 1.65.1
```

---

## 4. Understanding package.json

The `package.json` file contains project information, scripts, and dependencies.

The Playwright project includes:

```json
{
  "name": "playwright-learning",
  "version": "1.0.0",
  "type": "commonjs",
  "devDependencies": {
    "@playwright/test": "^1.65.1",
    "@types/node": "^26.6.6"
  }
}
```

### Important Fields

- `name`: Identifies the project.
- `version`: Specifies the project version.
- `type`: Defines the JavaScript module system.
- `devDependencies`: Contains packages required during development and testing.

---

## 5. Playwright Project Structure

The project contains the following important files and folders:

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

### Purpose of Important Files

| File / Folder | Purpose |
|---|---|
| `tests/` | Stores automated test files. |
| `example.spec.js` | Contains introductory Playwright example tests. |
| `saucedemo.spec.js` | Contains automated SauceDemo tests. |
| `playwright.config.js` | Defines Playwright test configuration. |
| `package.json` | Stores project metadata and dependencies. |
| `package-lock.json` | Records the dependency installation tree. |
| `.gitignore` | Excludes generated and unnecessary files from Git. |
| `.github/workflows/` | Contains the GitHub Actions workflow. |
| `notes/` | Stores practical learning-session notes. |

---

## 6. Understanding the Playwright Configuration

The `playwright.config.js` file controls how Playwright executes tests.

The existing configuration includes:

- Test directory: `./tests`
- Parallel test execution
- HTML reporting
- Retry configuration for CI
- Chromium project
- Firefox project
- WebKit project
- Trace collection on the first retry

The configuration uses Playwright's device presets for desktop browser projects.

These projects define the intended browser configurations. Their presence alone does not prove that tests have successfully executed in all three browsers.

---

## 7. Understanding the First Playwright Tests

The project contains two introductory test files.

### A. Playwright Website Tests

File:

`tests/example.spec.js`

The tests cover:

1. Verifying that the Playwright website title contains the word `Playwright`.
2. Clicking the Get Started link.
3. Verifying that the Installation heading is visible.

Example:

```javascript
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

### B. SauceDemo Tests

File:

`tests/saucedemo.spec.js`

The tests cover:

1. Verifying that the SauceDemo login page loads.
2. Verifying that a valid user can log in successfully.

Example:

```javascript
const { test, expect } = require("@playwright/test");

test("login page loads", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await expect(page).toHaveTitle("Swag Labs");
});

test("valid login works", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");
  await expect(page).toHaveURL(/inventory/);
});
```

---

## 8. Understanding the Main Playwright Test Components

### test

The `test` function defines an individual automated test.

```javascript
test("login page loads", async ({ page }) => {
  // Test steps
});
```

### page

The `page` fixture represents a browser page or tab.

It allows the test to navigate to websites and interact with webpage elements.

### expect

The `expect` function is used to verify whether the actual application behaviour matches the expected result.

Example:

```javascript
await expect(page).toHaveTitle("Swag Labs");
```

### async and await

Playwright uses asynchronous JavaScript operations.

- `async` allows a function to use asynchronous operations.
- `await` waits for an asynchronous operation to complete before continuing.

---

## 9. GitHub Actions Integration

The project contains a GitHub Actions workflow:

`.github/workflows/playwright.yml`

The workflow is configured to run when changes are pushed or pull requests are made against the `main` or `master` branches.

Its steps include:

1. Checking out the repository.
2. Setting up Node.js.
3. Installing project dependencies.
4. Installing Playwright browsers.
5. Running Playwright tests.
6. Uploading the HTML report as an artifact.

This provides the foundation for running automated tests through a CI workflow.

The presence of the workflow file confirms that the configuration exists; a successful GitHub Actions run must be verified separately.

---

## 10. Test Execution and Reporting

Playwright Test provides commands for running automated tests and viewing reports.

### Run Tests

```bash
npx playwright test
```

### Run SauceDemo Tests

```bash
npx playwright test saucedemo.spec.js
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Open the HTML Report

```bash
npx playwright show-report
```

The Session 1 notes record successful example and SauceDemo test execution. However, the checklist in that file still contains unchecked items, so the execution details should be confirmed and the checklist reconciled before treating every listed activity as completed.

---

## Key Takeaways

1. Playwright is a browser automation framework.
2. Playwright Test provides the test runner and assertion capabilities.
3. `package.json` manages project dependencies and metadata.
4. `playwright.config.js` controls test execution settings.
5. Test files are organised inside the `tests` directory.
6. The `page` fixture provides browser interaction capabilities.
7. The `expect` function validates expected application behaviour.
8. Asynchronous JavaScript is important when writing browser automation tests.
9. Playwright supports Chromium, Firefox and WebKit.
10. GitHub Actions can be configured to execute automated tests in a CI workflow.

---

## Next Learning Target

**Day 79 — Playwright Locators**

The next session will focus on identifying webpage elements and understanding how to interact with them using Playwright locators.
