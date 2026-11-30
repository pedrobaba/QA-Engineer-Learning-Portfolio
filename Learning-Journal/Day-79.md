# Day 79 — Learning Journal

## Today's Focus
**Playwright Locators**

Today, I focused on understanding how Playwright identifies webpage elements and interacts with them during automated testing.

My practical learning was based on the SauceDemo login page.

## What I Learned

Today, I learned five important Playwright locator methods:

1. `locator()` — identifies elements using CSS selectors.
2. `getByRole()` — identifies elements using accessible roles and names.
3. `getByPlaceholder()` — identifies input fields using placeholder text.
4. `getByText()` — identifies elements using visible text.
5. `getByTestId()` — identifies elements using the `data-testid` attribute.

I also practised using:

- `.fill()` to enter text into input fields.
- `.click()` to interact with buttons.
- `await` to wait for asynchronous actions to complete.

## Practical Work Completed

I worked on the existing SauceDemo login automation test.

I initially attempted to replace CSS selectors with placeholder-based locators:

```javascript
await page.getByPlaceholder("Username").fill("standard_user");
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.getByRole("button", { name: "Login" }).click();
```

The test failed because Playwright could not locate the username input using the specified placeholder.

I investigated the error and returned to the verified CSS ID selectors:

```javascript
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("secret_sauce");
await page.locator("#login-button").click();
```

The test suite subsequently passed.

## Challenges Encountered

**Challenge:** Playwright timed out while waiting for the username input.

**Error:**

```text
Test timeout of 30000ms exceeded.
waiting for getByPlaceholder('Username')
```

**What I Learned:**

A locator must match the actual webpage element. Knowing the syntax of a locator is not enough; I must verify that the locator correctly identifies the intended element.

I also learned to investigate error messages before changing test code.

## Test Execution Result

Command executed:

```powershell
npx playwright test tests/saucedemo.spec.js
```

Final result:

```text
Running 6 tests using 2 workers

6 passed (27.3s)
```

I also opened the Playwright HTML report successfully.

## Key Lessons

- Different locator methods serve different purposes.
- CSS ID selectors use the `#` symbol.
- Accessible roles and names help make tests readable.
- Placeholder-based locators depend on the actual placeholder text.
- Locator failures should be investigated systematically.
- Test execution results should be supported by evidence.

## Personal Reflection

Today helped me understand that automation testing is not simply about writing JavaScript commands. It requires understanding the webpage, identifying the correct elements, and investigating failures when the test does not behave as expected.

I am becoming more comfortable reading Playwright errors and correcting my tests based on actual evidence.

## Next Step

**Day 80 — Playwright Assertions**

I will learn how to use assertions to verify that application behaviour matches expected results, including page titles, URLs, element visibility, and button states.
