# Day 80 — Playwright Assertions Resources

## 1. Official Documentation

| Resource              | Purpose                                    | Link                                        |
| --------------------- | ------------------------------------------ | ------------------------------------------- |
| Playwright Assertions | Learn available assertions and their usage | https://playwright.dev/docs/test-assertions |
| Playwright Locators   | Understand how to locate elements          | https://playwright.dev/docs/locators        |
| Playwright Test       | Understand the Playwright test runner      | https://playwright.dev/docs/writing-tests   |

## 2. Assertions Practised

### Page Assertions

```javascript
await expect(page).toHaveTitle("Swag Labs");
await expect(page).toHaveURL(/inventory/);
```

### Locator Assertions

```javascript
await expect(page.getByText("Products")).toBeVisible();

await expect(page.locator(".title")).toHaveText("Products");

await expect(page.getByRole("button", { name: "Login" })).not.toBeVisible();
```

### Additional Assertion to Remember

```javascript
await expect(page.getByRole("button", { name: "Login" })).toBeEnabled();
```

## 3. Important Concepts

- **Assertion:** A verification that compares actual behaviour with expected behaviour.
- **Positive assertion:** Expects a condition to be true.
- **Negative assertion:** Expects a condition not to be true.
- **Auto-waiting:** Playwright retries supported assertions until the expected condition is met or the timeout expires.

## 4. Practice Website

**SauceDemo:** https://www.saucedemo.com/

Used for practising login automation and verifying inventory-page behaviour.

## 5. Learning Reminder

Do not rely on a successful click alone. Always verify the outcome with appropriate assertions.

A test should pass only when its expected conditions are satisfied.
