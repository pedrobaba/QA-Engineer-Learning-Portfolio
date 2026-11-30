# Session 2: Playwright Locators

**Date:** 30/11/2026  
**Week / Session:** Week 1 / Session 2 of 12  
**Time spent:** 3 hours  
**Goal:** Understand Playwright locators and practise identifying webpage elements using different locator methods.

---

## 1. Checklist

- [x] Reviewed the first Playwright tests from Session 1.
- [x] Learned what Playwright locators are.
- [x] Practised CSS ID selectors using `locator()`.
- [x] Practised `getByRole()`.
- [x] Practised `getByPlaceholder()`.
- [x] Practised `getByText()`.
- [x] Practised `getByTestId()`.
- [x] Practised `.fill()` and `.click()`.
- [x] Attempted to improve the SauceDemo login test using alternative locators.
- [x] Investigated a locator timeout failure.
- [x] Restored the verified CSS ID selectors.
- [x] Reran the test suite successfully.
- [x] Opened the Playwright HTML report.
- [x] Saved Session 2 evidence.
- [x] Committed and pushed Session 2 work to GitHub.

---

## 2. Key Ideas (Like I'm 8)

| Word | Meaning |
|---|---|
| Locator | How the testing robot finds something on a webpage. |
| `locator()` | Finds an element using CSS selectors. |
| `getByRole()` | Finds an element by what it does and its accessible name. |
| `getByPlaceholder()` | Finds an input using its placeholder text. |
| `getByText()` | Finds an element using visible text. |
| `getByTestId()` | Finds an element using its testing ID. |
| `.fill()` | Types information into an input field. |
| `.click()` | Clicks an element. |
| Timeout | The robot waited too long for something it could not find or interact with. |

---

## 3. Commands I Used

Run the SauceDemo tests:

```powershell
npx playwright test tests/saucedemo.spec.js
```

Open the HTML report:

```powershell
npx playwright show-report
```

---

## 4. Locator Examples I Practised

### CSS ID Locator

```javascript
await page.locator("#user-name").fill("standard_user");
```

### Role-Based Locator

```javascript
await page.getByRole("button", { name: "Login" }).click();
```

### Placeholder Locator

```javascript
await page.getByPlaceholder("Enter your email").fill("test@gmail.com");
```

### Text Locator

```javascript
page.getByText("Payment successful");
```

### Test ID Locator

```javascript
await page.getByTestId("add-to-cart").click();
```

---

## 5. Practical Work and Challenge

I attempted to replace the existing CSS selectors in my SauceDemo login test with placeholder-based and role-based locators.

The attempted code was:

```javascript
await page.getByPlaceholder("Username").fill("standard_user");
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.getByRole("button", { name: "Login" }).click();
```

However, the test failed.

### Error encountered

```text
Test timeout of 30000ms exceeded.

Error: locator.fill: Test timeout of 30000ms exceeded.

Call log:
- waiting for getByPlaceholder('Username')
```

### What I learned

The locator syntax can be valid JavaScript but still fail if it does not match the actual webpage element.

I investigated the error and restored the existing CSS ID selectors:

```javascript
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("secret_sauce");
await page.locator("#login-button").click();
```

This resolved the locator failure.

---

## 6. Test Execution Result

Command:

```powershell
npx playwright test tests/saucedemo.spec.js
```

Final result:

```text
Running 6 tests using 2 workers

6 passed (27.3s)
```

- Total tests passed: 6
- Total tests failed: 0
- HTML report opened successfully: Yes
- Evidence captured: Yes

---

## 7. Result

- Locator methods studied: 5
- Practical locator exercises completed: Yes
- Locator failure investigated: Yes
- SauceDemo test suite passed: Yes
- HTML report reviewed: Yes
- Evidence saved: Yes
- GitHub commit and push: Yes
- Confidence (1–5): 4

---

## 8. Next Session

**Session 3: Playwright Assertions**

Topics to cover:

- Understanding assertions.
- `toBeVisible()`.
- `toHaveTitle()`.
- `toHaveURL()`.
- `toBeEnabled()`.
- `toBeDisabled()`.
- Verifying expected versus actual application behaviour.
