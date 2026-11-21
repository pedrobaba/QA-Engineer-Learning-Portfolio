# Day 78 — Playwright Setup

## Today's Focus
Setting up Playwright and understanding the structure of a browser automation project.

## What I Learned
- What Playwright is and how it supports browser automation.
- How to install Playwright Test using npm.
- The purpose of `package.json` and `package-lock.json`.
- How `playwright.config.js` controls test execution.
- How Playwright organises test files inside the `tests` directory.
- The roles of `test`, `page`, and `expect`.
- How asynchronous JavaScript works with `async` and `await`.
- How GitHub Actions can be configured to run automated tests.

## Practical Work
I worked with my existing Playwright project and reviewed its structure and configuration.

I examined the introductory Playwright website tests and SauceDemo automation tests.

The SauceDemo tests cover:
- Login page loading and title verification.
- Successful login using valid credentials.
- Verification that the browser navigates to the inventory page after login.

I also reviewed the existing GitHub Actions workflow configured for Playwright test execution.

## Challenges and Observations
- Playwright setup required attention to the local Windows environment.
- Browser configuration and dependency installation are important parts of automation setup.
- The test configuration determines which browsers and settings are used during execution.
- Having a GitHub Actions workflow file does not automatically mean that the workflow has executed successfully.

## Key Takeaway
I now have a better understanding of how a Playwright automation project is organised, how its configuration works, and how automated browser tests are structured.

I also understand that browser automation requires more than writing test scripts: dependencies, configuration, execution and reporting are all important.

## Next Step
**Day 79 — Playwright Locators**

I will learn how to identify webpage elements using Playwright locators and how to interact with those elements during automated testing.
