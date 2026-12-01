# Day 80 — Playwright Assertions Practice

## Project Overview

This project documents my practical experience using Playwright assertions to verify the behaviour of the SauceDemo application.

The exercise focused on validating successful login behaviour and checking that the inventory page displays the expected information.

## 1. Application Under Test

**Website:** https://www.saucedemo.com/

**Testing Tool:** Playwright

**Programming Language:** JavaScript

**Testing Type:** UI Automation Testing

## 2. Test Scenario

**Scenario:** Verify that a user can successfully log in and access the inventory page.

### Test Steps

1. Navigate to the SauceDemo website.
2. Enter a valid username.
3. Enter a valid password.
4. Click the Login button.
5. Verify that the URL contains `inventory`.
6. Verify that the Products heading is visible.
7. Verify that the heading displays the expected text.
8. Verify that the Login button is no longer visible.

## 3. Assertions Implemented

```javascript
await expect(page).toHaveURL(/inventory/);

await expect(page.getByText("Products")).toBeVisible();

await expect(page.locator(".title")).toHaveText("Products");

await expect(page.getByRole("button", { name: "Login" })).not.toBeVisible();
```

## 4. Expected Results

| Verification          | Expected Result      |
| --------------------- | -------------------- |
| Login navigation      | Inventory page opens |
| Products heading      | Visible              |
| Products heading text | Products             |
| Login button          | Not visible          |

## 5. Actual Test Result

**Final recorded execution:**

```text
Running 6 tests using 2 workers
6 passed
```

<badge color="success">6 tests passed</badge>

## 6. Skills Demonstrated

- Playwright locator usage
- Page URL verification
- Element visibility verification
- Text verification
- Negative assertions
- Automated test execution
- Interpreting Playwright test results

## 7. Project Learning Outcome

This exercise improved my understanding of how assertions verify application behaviour.

I learned that successful interaction with an application is not enough. Automated tests must also confirm that the expected results are displayed.

## 8. Evidence

Screenshot of the successful test execution is maintained in the Playwright automation evidence folder.

## 9. Next Step

Continue with Day 81: Playwright Test Execution, focusing on running tests and understanding test execution results.
