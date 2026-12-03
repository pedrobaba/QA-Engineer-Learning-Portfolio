# Day 81 — Playwright Test Execution Resources

## Overview

This document contains the official documentation and learning resources used to support Day 81's practical exercises on Playwright test execution, browser selection, filtering, and debugging.

## 1. Running Tests

**Official documentation:**  
https://playwright.dev/docs/running-tests

Topics covered:

- Running all tests.
- Running a specific test file.
- Running tests by title.
- Running tests in headed mode.
- Selecting browser projects.

## 2. Test Configuration and Projects

**Official documentation:**  
https://playwright.dev/docs/test-projects

Topics covered:

- Browser projects.
- Chromium, Firefox, and WebKit.
- Running tests against configured projects.
- Selecting a specific project.

## 3. Test Filtering

**Official documentation:**  
https://playwright.dev/docs/test-cli

Topics covered:

- `--grep`
- `--project`
- `--list`
- Running selected test files.
- Other Playwright CLI options.

## 4. Playwright Debugging

**Official documentation:**  
https://playwright.dev/docs/debug

Topics covered:

- Playwright Inspector.
- Debug mode.
- `PWDEBUG`.
- Stepping through test execution.
- Inspecting locators.
- Using `page.pause()`.

## 5. Playwright Locators

**Official documentation:**  
https://playwright.dev/docs/locators

Topics covered:

- CSS selectors.
- Attribute selectors.
- Role-based locators.
- Text-based locators.
- Test ID locators.

## 6. Practice Application

**SauceDemo:**  
https://www.saucedemo.com/

Used for practising:

- Login page testing.
- Valid login scenarios.
- Products page verification.
- Browser-specific test execution.

---

## Commands Practised

| Command                                                          | Purpose                         |
| ---------------------------------------------------------------- | ------------------------------- |
| `npx playwright test`                                            | Run all tests                   |
| `npx playwright test --headed`                                   | Run tests with visible browsers |
| `npx playwright test --list`                                     | List discovered tests           |
| `npx playwright test --grep "valid login works"`                 | Filter by test title            |
| `npx playwright test tests/saucedemo.spec.js`                    | Run a specific test file        |
| `npx playwright test tests/saucedemo.spec.js --project=chromium` | Run in Chromium                 |
| `npx playwright test tests/saucedemo.spec.js --project=firefox`  | Run in Firefox                  |
| `npx playwright test tests/saucedemo.spec.js --project=webkit`   | Run in WebKit                   |
| `npx playwright test --debug`                                    | Open debugging tools            |

## Learning Outcome

These resources support the practical knowledge gained during Day 81, including test execution, browser selection, test filtering, and debugging with Playwright Inspector.
