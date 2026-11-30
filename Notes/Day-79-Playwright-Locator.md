# Day 79 — Playwright Locators

## Overview

Day 79 focused on understanding and practising Playwright locators.

The main objective was to learn how Playwright identifies webpage elements and how to interact with them during automated testing.

Practical exercises were performed using the SauceDemo login page.

---

## Learning Objectives

By the end of Day 79, I learned how to:

- Understand the purpose of Playwright locators.
- Locate elements using CSS selectors.
- Use `getByRole()`.
- Use `getByPlaceholder()`.
- Use `getByText()`.
- Use `getByTestId()`.
- Interact with input fields using `.fill()`.
- Interact with buttons using `.click()`.
- Understand why a locator can fail.
- Investigate and correct locator failures.

---

## 1. What Are Playwright Locators?

Locators are methods Playwright uses to identify elements on a webpage.

They allow automated tests to find and interact with elements such as:

- Input fields
- Buttons
- Links
- Text
- Checkboxes
- Other webpage elements

For example:

```javascript
await page.locator("#user-name").fill("standard_user");
```

This tells Playwright to locate the element with the ID `user-name` and enter the username.

---

## 2. CSS ID Locator — `locator()`

The `locator()` method can identify elements using CSS selectors.

Example HTML:

```html
<input id="user-name" type="text">
<button id="login-button">Login</button>
```

Playwright:

```javascript
await page.locator("#user-name").fill("standard_user");
await page.locator("#login-button").click();
```

### Understanding the `#` symbol

In CSS selectors, `#` identifies an element by its ID.

Examples:

| CSS selector | Meaning |
|---|---|
| `#user-name` | Element with ID `user-name` |
| `#password` | Element with ID `password` |
| `#login-button` | Element with ID `login-button` |

---

## 3. Role-Based Locator — `getByRole()`

`getByRole()` identifies elements using their accessible role and accessible name.

Example:

```javascript
await page.getByRole("button", { name: "Login" }).click();
```

Explanation:

- `button` identifies the element's accessible role.
- `name: "Login"` identifies its accessible name.
- `.click()` performs the click action.

Common roles include:

| Element | Accessible role |
|---|---|
| Button | button |
| Link | link |
| Text input | textbox |
| Checkbox | checkbox |

Example:

```javascript
await page.getByRole("link", { name: "Products" }).click();
```

---

## 4. Placeholder Locator — `getByPlaceholder()`

`getByPlaceholder()` identifies input fields using their placeholder text.

Example HTML:

```html
<input type="text" placeholder="Enter your email">
```

Playwright:

```javascript
await page.getByPlaceholder("Enter your email").fill("test@gmail.com");
```

The placeholder text supplied to the locator must match the actual placeholder on the webpage.

---

## 5. Text Locator — `getByText()`

`getByText()` identifies elements using their visible text.

Example HTML:

```html
<p>Payment successful</p>
```

Playwright:

```javascript
page.getByText("Payment successful");
```

It can also be used to verify that a message is visible:

```javascript
await expect(
  page.getByText("Payment successful")
).toBeVisible();
```

---

## 6. Test ID Locator — `getByTestId()`

`getByTestId()` identifies elements using a dedicated testing attribute, commonly `data-testid`.

Example HTML:

```html
<button data-testid="add-to-cart">Add to Cart</button>
```

Playwright:

```javascript
await page.getByTestId("add-to-cart").click();
```

This approach is useful when developers provide dedicated test attributes for automated testing.

---

## 7. Common Playwright Locator Actions

Locators can be used with different interaction methods.

### Fill an input

```javascript
await page.locator("#user-name").fill("standard_user");
```

### Click a button

```javascript
await page.locator("#login-button").click();
```

### Verify visible text

```javascript
await expect(
  page.getByText("Payment successful")
).toBeVisible();
```

Note: `expect()` is an assertion function. Assertions are covered in more detail in Day 80.

---

## 8. Practical Exercise — SauceDemo Login Automation

During the practical exercise, I reviewed the existing SauceDemo login test.

The original test used CSS ID selectors:

```javascript
await page.fill("#user-name", "standard_user");
await page.fill("#password", "secret_sauce");
await page.click("#login-button");
```

I explored replacing these selectors with other locator methods.

### Locator failure encountered

The following code was attempted:

```javascript
await page.getByPlaceholder("Username").fill("standard_user");
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.getByRole("button", { name: "Login" }).click();
```

The test failed because Playwright could not find an input matching:

```javascript
page.getByPlaceholder("Username")
```

The error was:

```text
Test timeout of 30000ms exceeded.

Error: locator.fill: Test timeout of 30000ms exceeded.

Call log:
- waiting for getByPlaceholder('Username')
```

### Resolution

I returned to the existing CSS ID selectors:

```javascript
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("secret_sauce");
await page.locator("#login-button").click();
```

This corrected the locator issue.

### Final Test Execution

The test suite was executed again:

```powershell
npx playwright test tests/saucedemo.spec.js
```

Final result:

```text
Running 6 tests using 2 workers

6 passed (27.3s)
```

The HTML report was also opened successfully using:

```powershell
npx playwright show-report
```

---

## 9. Important QA Lessons

1. A locator must match an element that actually exists on the webpage.
2. A locator can be syntactically correct but still fail during execution.
3. Placeholder text must be verified against the actual HTML.
4. CSS ID selectors use the `#` symbol.
5. `getByRole()` identifies elements by accessible role and name.
6. `getByText()` identifies elements using visible text.
7. `getByTestId()` uses the `data-testid` attribute.
8. A timeout can indicate that Playwright is waiting for an element it cannot locate.
9. QA engineers should investigate the actual error before changing test code.
10. A passing test result should be supported by execution evidence.

---

## Key Takeaways

Day 79 improved my understanding of how Playwright identifies and interacts with webpage elements.

I practised five locator methods and learned how to investigate a locator failure instead of guessing at the cause.

I also successfully executed the SauceDemo test suite with all six tests passing.

## Next Learning Target

**Day 80 — Playwright Assertions**

Topics to cover:

- Understanding assertions
- `toBeVisible()`
- `toHaveTitle()`
- `toHaveURL()`
- `toBeEnabled()`
- `toBeDisabled()`
- Validating expected versus actual application behaviour
