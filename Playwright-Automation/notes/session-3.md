# Session 3: Playwright Assertions

**Date:** 03/12/2026  
**Week / Session:** Week 1 / Session 3 of 12  
**Time spent:** Not recorded  
**Goal:** Understand Playwright assertions and practise verifying expected webpage behaviour using automated checks.

---

## 1. Checklist

- [x] Reviewed the Playwright tests from Session 2.
- [x] Learned what assertions are.
- [x] Practised `toHaveTitle()`.
- [x] Practised `toHaveURL()`.
- [x] Practised `toBeVisible()`.
- [x] Practised `toHaveText()`.
- [x] Practised `toBeEnabled()`.
- [x] Practised negative assertions using `.not`.
- [x] Learned about Playwright's auto-retrying assertions.
- [x] Updated the SauceDemo login test with assertions.
- [x] Verified that the Products page appeared after successful login.
- [x] Verified that the Login button was no longer visible after login.
- [x] Ran the SauceDemo test suite successfully.

---

## 2. Key Ideas (Like I'm 8)

| Word                    | Meaning                                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| Assertion               | A check that confirms whether something happened as expected.                            |
| `expect()`              | Tells Playwright what result it should check for.                                        |
| `toBeVisible()`         | Checks whether an element is visible on the page.                                        |
| `toHaveTitle()`         | Checks the webpage title.                                                                |
| `toHaveURL()`           | Checks the current webpage address.                                                      |
| `toHaveText()`          | Checks whether an element contains the expected text.                                    |
| `toBeEnabled()`         | Checks whether an element can be interacted with.                                        |
| `.not`                  | Reverses an assertion to check that something is not true.                               |
| Auto-retrying assertion | Playwright keeps checking until the expected condition is met or the timeout is reached. |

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

## 4. Assertion Examples I Practised

### Check the page title

```javascript
await expect(page).toHaveTitle(/Swag Labs/);
```

### Check the URL

```javascript
await expect(page).toHaveURL(/inventory/);
```

### Check element visibility

```javascript
await expect(page.getByText("Products")).toBeVisible();
```

### Check expected text

```javascript
await expect(page.locator(".title")).toHaveText("Products");
```

### Check whether a button is enabled

```javascript
await expect(page.getByRole("button", { name: "Login" })).toBeEnabled();
```

### Check that an element is not visible

```javascript
await expect(page.getByRole("button", { name: "Login" })).not.toBeVisible();
```

---

## 5. Practical Work

I improved the SauceDemo login test by adding assertions to verify what should happen after a successful login.

The test checked:

1. Whether the URL changed to the inventory page.
2. Whether the Products heading became visible.
3. Whether the page displayed the expected Products text.
4. Whether the Login button was no longer visible.

The assertions helped verify the application behaviour instead of relying only on whether the login button could be clicked.

---

## 6. Test Execution Result

Command:

```powershell
npx playwright test tests/saucedemo.spec.js
```

Final result recorded during the session:

```text
6 passed
```

- Total tests passed: 6
- Total tests failed: 0
- Assertions added to the SauceDemo test: Yes
- Successful login behaviour verified: Yes

---

## 7. Result

- Assertion methods studied: 6
- Positive assertions practised: Yes
- Negative assertion practised: Yes
- SauceDemo test updated: Yes
- Test suite passed: Yes
- Confidence (1–5): Not recorded
- GitHub commit and push: Not recorded

---

## 8. Next Session

**Session 4: Playwright Test Execution and Debugging**

Topics covered:

- Running all Playwright tests.
- Running tests in headed mode.
- Listing discovered tests.
- Running tests using `--grep`.
- Running a specific test file.
- Selecting Chromium, Firefox and WebKit projects.
- Using Playwright Inspector.
- Using `page.pause()` for debugging.
- Understanding test execution results.
