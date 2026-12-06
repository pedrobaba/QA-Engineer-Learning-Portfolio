# Day 82 — Learning Journal

**Date:** 06/12/2026  
**Learning Area:** Playwright Automation  
**Topic:** Screenshots, HTML Reports and Trace Viewer

## What I Learned Today

Today, I learned how Playwright captures screenshots and provides execution evidence through HTML reports and Trace Viewer.

I practised taking a full-page screenshot after a successful login, configuring automatic screenshots for failed tests, and inspecting test execution through Trace Viewer.

## Practical Activities

1. Added `page.screenshot()` to the SauceDemo login test.
2. Saved the Products page screenshot in the Evidence folder.
3. Configured `screenshot: 'only-on-failure'`.
4. Observed automatic screenshots after two navigation timeouts.
5. Re-ran the tests using one worker; both passed.
6. Opened and inspected the Playwright HTML report.
7. Opened the Trace Viewer and examined navigation, login, and Products page snapshots.
8. Investigated a browser console Permissions Policy message.

## Commands Practised

```powershell
npx playwright test tests/saucedemo.spec.js --project=chromium
npx playwright test tests/saucedemo.spec.js --project=chromium --workers=1
npx playwright show-report
```

## Key Learning

- Screenshots provide visual evidence of webpage behaviour.
- Automatic failure screenshots help investigate failed tests.
- HTML reports provide an overview of test execution.
- Trace Viewer helps reconstruct the sequence of browser actions.
- Console messages need investigation before being classified as defects.

## Challenge and Observation

During one test execution, both SauceDemo tests timed out while navigating to the website.

Playwright captured failure screenshots automatically.

When I reran the tests using one worker, both passed. I also observed a console message:

`Permissions policy violation: unload is not allowed in this document.`

The Navigate action showed no error in its details panel, and the Login action completed successfully. The Products heading was visible in the page snapshot.

I treated the console message as an observation rather than a confirmed application defect.

## Final Result

**Final execution:** 2 passed, 0 failed.

**Browser:** Chromium

**Workers:** 1

**Duration:** 18.9 seconds

## Personal Reflection

Today helped me understand that automation testing is not just about whether a test passes or fails. A QA engineer must also understand the evidence behind the result.

Screenshots, reports, and traces make it easier to investigate test behaviour and explain findings.

## Next Learning Day

**Day 83 — Automating Login**

I will continue improving my Playwright skills by building and practising a structured automated login test.
