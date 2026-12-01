# Day 80 — Learning Journal

**Topic:** Playwright Assertions  
**Week:** 1  
**Session:** 3 of 12  
**Date:** 1 December 2026

## 1. Today's Learning Goal

Understand how Playwright assertions verify that an application behaves according to expected results.

## 2. What I Learned

Today, I learned that assertions are used to compare actual application behaviour with expected behaviour.

I practised:

- Checking page URLs using `toHaveURL()`.
- Checking element visibility using `toBeVisible()`.
- Checking expected text using `toHaveText()`.
- Checking whether an element is enabled using `toBeEnabled()`.
- Using `.not` for negative assertions.
- Understanding Playwright's automatic waiting behaviour.

## 3. Practical Work Completed

I updated my SauceDemo login test to verify:

1. Successful login redirects to the inventory page.
2. The Products heading is visible.
3. The heading displays the expected text, "Products".
4. The Login button is no longer visible after login.

## 4. Test Results

| Test execution   | Result   |
| ---------------- | -------- |
| First execution  | 2 passed |
| Second execution | 6 passed |
| Final execution  | 6 passed |

**Final recorded result:** 6 tests passed using 2 workers.

## 5. Challenges and Lessons

I learned that checking whether an element is visible is different from checking whether it contains the expected text.

For example, an element can be visible while displaying incorrect text. This is why different assertions are needed to verify different requirements.

## 6. Personal Reflection

I now understand that automated testing is not just about clicking buttons and entering information.

A good automated test must also verify that the application produces the expected outcome.

I am becoming more comfortable writing assertions and interpreting test results.

## 7. Next Learning Session

**Day 81 — Playwright Test Execution**

Focus: Running tests, understanding test output, using headed and headless modes, and interpreting failures.
